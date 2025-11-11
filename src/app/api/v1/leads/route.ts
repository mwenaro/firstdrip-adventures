import { NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/libs/mongoose/dbCon";
import { Lead } from "@/models/Lead";

// Validation schema for incoming leads
export const leadSchema = z.object({
  name: z.string().max(100).optional(),
  email: z.string().email(),
  source: z.string().max(100).optional(),
  utm_source: z.string().max(200).optional(),
  utm_campaign: z.string().max(200).optional(),
  meta: z.record(z.any()).optional(),
});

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

    const newLead = await Lead.create({ name: name || "", email, source, utm_source, utm_campaign, meta });

    return NextResponse.json({ ok: true, id: newLead._id }, { status: 201 });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error handling lead:", err);
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
