import { NextResponse } from "next/server";
import { leadSchema } from "@/schemas/leadSchema";
import { dbConnect } from "@/libs/mongoose/dbCon";
import { Lead } from "@/models/Lead";
import { sendAdminEmail } from "@/libs/nodemailer/sendAdminEmail";
import { isRateLimited, rateLimitInfo } from "@/libs/rateLimit";

export async function POST(req: Request) {
  try {
    // Basic rate limiting by IP (best-effort). For production use Redis or a shared store.
    const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown") as string;
    if (isRateLimited(ip)) {
      const info = rateLimitInfo(ip);
      return NextResponse.json({ ok: false, error: "Too many requests, try later", retryAfterMs: info.windowMs }, { status: 429 });
    }

    const body = await req.json();

    const parseResult = leadSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json({ ok: false, error: "Invalid payload", details: parseResult.error.flatten() }, { status: 422 });
    }

    const { name, email, source, utm_source, utm_campaign, meta } = parseResult.data;

    // connect to DB
    await dbConnect();

    // Prevent duplicate leads by email
    const existing = await Lead.findOne({ email });
    if (existing) {
      return NextResponse.json({ ok: false, error: "Lead already exists" }, { status: 409 });
    }

    const newLead = await Lead.create({ name: name || "", email, source, utm_source, utm_campaign, meta });

    // If user opted-in and SMTP is configured, try to notify admin via email (best-effort).
    try {
      const optIn = (parseResult.data as any).opt_in;
      if (optIn) {
        const mailRes = await sendAdminEmail({ name, email, source, utm_source, utm_campaign, meta });
        try {
          await Lead.findByIdAndUpdate(newLead._id, { $set: { "meta.emailProvider": mailRes } });
        } catch (e) {
          console.warn("Failed to attach email provider meta:", e);
        }
      }
    } catch (e) {
      console.error("Email forwarding failed:", e);
    }

    return NextResponse.json({ ok: true, id: newLead._id }, { status: 201 });
  } catch (err) {
    console.error("Error handling lead:", err);
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
