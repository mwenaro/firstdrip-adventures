import { NextResponse } from "next/server";

export async function POST() {
  // Admin routes removed — use the dashboard to view leads.
  return NextResponse.json({ ok: false, error: "admin_removed" }, { status: 404 });
}
