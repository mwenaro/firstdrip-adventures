import nodemailer from "nodemailer";

function getEnv(key: string) {
  return process.env[key];
}

export async function sendAdminEmail(lead: { name?: string; email: string; source?: string; utm_source?: string; utm_campaign?: string; meta?: any; }) {
  const host = getEnv("SMTP_HOST");
  const port = parseInt(getEnv("SMTP_PORT") || "587", 10);
  const user = getEnv("SMTP_USER");
  const pass = getEnv("SMTP_PASS");
  const from = getEnv("MAIL_FROM") || user;
  const to = getEnv("MAIL_TO");

  if (!host || !user || !pass || !to) {
    return { ok: false, reason: "missing_config" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: { user, pass },
  });

  const subject = `New lead: ${lead.email} (${lead.source || "website"})`;
  const text = `Name: ${lead.name || "(none)"}\nEmail: ${lead.email}\nSource: ${lead.source || "-"}\nUTM Source: ${lead.utm_source || "-"}\nUTM Campaign: ${lead.utm_campaign || "-"}\nMeta: ${JSON.stringify(lead.meta || {})}`;

  try {
    const info = await transporter.sendMail({ from, to, subject, text });
    return { ok: true, info };
  } catch (err: any) {
    console.error("sendAdminEmail error", err);
    return { ok: false, reason: err?.message || "send_error" };
  }
}
