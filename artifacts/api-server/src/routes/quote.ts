import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";

const router: IRouter = Router();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/** Escape user input before interpolating into the email HTML. */
const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Strip CR/LF so user input can't inject extra mail headers. */
const safeHeader = (value: unknown): string =>
  String(value ?? "").replace(/[\r\n]+/g, " ").trim();

const serviceLabels: Record<string, string> = {
  drilling: "Borehole Drilling",
  installation: "Pump Installation",
  repairs: "Repairs & Maintenance",
  testing: "Borehole Testing",
  solar: "Solar Pump System",
  tanks: "Water Tank Supply",
};

router.post("/quote", async (req, res) => {
  // Accepts both the legacy flat payload and the commissioning-wizard payload
  // (province, area, primaryUse, existingBorehole, notes, ...).
  const body = req.body ?? {};
  const { name, phone, email, serviceType, location, message, province, area } = body;

  if (!name || !phone) {
    res.status(400).json({ error: "Missing required fields: name and phone" });
    return;
  }

  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeEmail = escapeHtml(email);
  const safeLocation = escapeHtml(
    location ?? [area, province].filter(Boolean).join(", ") ?? "Not specified",
  );
  const safeMessage = escapeHtml(message);
  const serviceLabel = escapeHtml(
    serviceLabels[serviceType as string] ?? serviceType ?? "Borehole commissioning request",
  );

  const row = (label: string, value: string) => `
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666; width: 40%; font-weight: bold;">${label}</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #111;">${value}</td>
          </tr>`;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #0d2b4e; padding: 24px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 22px;">New Quote Request</h1>
        <p style="color: #7ecff5; margin: 8px 0 0;">JJ Holmes Borehole Pumps</p>
      </div>
      <div style="padding: 32px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse;">
          ${row("Full Name", safeName)}
          ${row("Phone Number", safePhone)}
          ${safeEmail ? row("Email Address", safeEmail) : ""}
          ${row("Service Required", serviceLabel)}
          ${row("Location / Area", safeLocation)}
          ${safeMessage ? row("Additional Details", safeMessage) : ""}
        </table>
      </div>
      <div style="background: #f7f9fc; padding: 16px 32px; text-align: center; color: #999; font-size: 12px;">
        Sent automatically from the JJ Holmes Borehole Pumps website quote form.
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"JJ Holmes Borehole Pumps" <${process.env.SMTP_USER}>`,
      to: ["holmesjj@mweb.co.za", "poes5503@gmail.com"],
      ...(email ? { replyTo: safeHeader(email) } : {}),
      subject: `New Quote Request from ${safeHeader(name)} — ${safeHeader(serviceLabel)}`,
      html: htmlBody,
    });

    req.log.info({ name, serviceType, location: safeLocation }, "Quote email sent");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to send quote email");
    res.status(500).json({ error: "Failed to send email. Please try again." });
  }
});

export default router;
