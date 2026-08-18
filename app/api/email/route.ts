import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// In-memory rate limit: max submissions per IP per window (per serverless
// instance — resets on cold start, still blocks burst spam).
const SUBMISSIONS = new Map<string, number[]>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  // Same-origin or no Origin (curl/native) — block foreign origins
  if (!origin) return true;
  return (
    origin === "https://www.gleamclean.bg" ||
    origin === "https://gleamclean.bg"
  );
}

export async function POST(request: Request) {
  try {
    // Spam guard 1: reject cross-origin POSTs
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      );
    }

    // Spam guard 2: simple per-IP rate limit
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    const recent = (SUBMISSIONS.get(ip) || []).filter(
      (t) => now - t < RATE_WINDOW_MS
    );
    if (recent.length >= RATE_LIMIT) {
      return NextResponse.json(
        { success: false, error: "Too many requests" },
        { status: 429 }
      );
    }
    recent.push(now);
    SUBMISSIONS.set(ip, recent);

    const body = await request.json();
    const { name, phone, email, sqm, type, level, extra, total, formType } = body;

    // Spam guard 3: basic validation — phone is always required by the forms
    if (!phone || typeof phone !== "string" || phone.replace(/\D/g, "").length < 8) {
      return NextResponse.json(
        { success: false, error: "Invalid phone" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER || "office@gleamclean.bg",
        pass: process.env.SMTP_PASS,
      },
    });

    // Build email content
    let subject = "Ново запитване от GleamClean";
    let html = `<h2>Ново запитване</h2>`;

    if (name) html += `<p><strong>Име:</strong> ${name}</p>`;
    if (phone) html += `<p><strong>Телефон:</strong> ${phone}</p>`;
    if (email) html += `<p><strong>Email:</strong> ${email}</p>`;

    if (formType === "contact") {
      subject = "Запитване от контакти форма";
      if (type) html += `<p><strong>Услуга:</strong> ${type}</p>`;
      if (extra) html += `<p><strong>Допълнителна информация:</strong> ${extra}</p>`;
    } else if (formType === "calculator" || type) {
      subject = `Запитване от калкулатор — ${type || ""}`;
      if (type) html += `<p><strong>Услуга:</strong> ${type}</p>`;
      if (sqm) html += `<p><strong>Квадратура:</strong> ${sqm} кв.м</p>`;
      if (level) html += `<p><strong>Степен на замърсяване:</strong> ${level}</p>`;
      if (extra) html += `<p><strong>Допълнителни:</strong> ${extra}</p>`;
      if (total) html += `<p style="font-size:1.2em"><strong>Ориентировъчна цена: ${total}€</strong></p>`;
    }

    await transporter.sendMail({
      from: `"GleamClean" <${process.env.SMTP_USER || "office@gleamclean.bg"}>`,
      to: "office@gleamclean.bg",
      subject,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
