import { NextResponse } from "next/server";

export async function GET() {
  // Admin export removed — view leads in the dashboard instead.
  return NextResponse.json({ ok: false, error: "admin_removed" }, { status: 404 });
}
