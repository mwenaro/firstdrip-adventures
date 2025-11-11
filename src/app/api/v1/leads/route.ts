import { NextResponse } from "next/server";
import { leadSchema } from "@/schemas/leadSchema";
import { dbConnect } from "@/libs/mongoose/dbCon";
import { Lead } from "@/models/Lead";

export async function POST(req: Request) {
  try {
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

    return NextResponse.json({ ok: true, id: newLead._id }, { status: 201 });
  } catch (err) {
    console.error("Error handling lead:", err);
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
