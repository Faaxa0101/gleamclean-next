import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, sqm, type, level, extra, total, formType } = body;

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
