import { NextResponse } from "next/server";
import { dbConnect } from "@/libs/mongoose/dbCon";
import { Lead } from "@/models/Lead";

export async function GET() {
  try {
    await dbConnect();
    const leads = await Lead.find().sort({ createdAt: -1 }).limit(100).select("name email opt_in source utm_source utm_campaign createdAt").lean();
    return NextResponse.json({ ok: true, leads });
  } catch (err) {
    console.error("leads list error", err);
    return NextResponse.json({ ok: false, error: "Internal error" }, { status: 500 });
  }
}
