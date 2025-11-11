import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // TODO: validate and persist lead to DB or third-party service
    // For now: log and return success — server-side logs will capture leads.
    // eslint-disable-next-line no-console
    console.log("Lead received:", body);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error handling lead:", err);
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}
