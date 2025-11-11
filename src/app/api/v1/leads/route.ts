import { NextResponse } from "next/server";
import { dbConnect } from "@/libs/mongoose/dbCon";
import { Lead } from "@/models/Lead";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email } = body || {};

    if (!email) {
      return NextResponse.json({ ok: false, error: "Email is required" }, { status: 400 });
    }

    // connect to DB
    await dbConnect();

    const newLead = await Lead.create({ name: name || "", email });

    return NextResponse.json({ ok: true, id: newLead._id }, { status: 201 });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error handling lead:", err);
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
