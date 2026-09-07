import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/contactData";
import { siteName, legalName } from "@/lib/site";

// Sandbox default until a custom domain is verified in the Resend dashboard —
// see README's "Environment variables" section.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "Better Okay <onboarding@resend.dev>";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function notificationEmailHtml({ name, email, company, phone, messageBody, requestNda }) {
  return `
    <div style="font-family: sans-serif; font-size: 14px; color: #18181b; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">${requestNda ? "NDA Request" : "New Project Inquiry"}</h2>
      <p style="white-space: pre-wrap; margin: 0 0 20px;">${escapeHtml(messageBody)}</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 480px;">
        <tr><td style="padding: 4px 0; color: #71717a;">Name</td><td style="padding: 4px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 4px 0; color: #71717a;">Email</td><td style="padding: 4px 0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 4px 0; color: #71717a;">Company</td><td style="padding: 4px 0;">${escapeHtml(company || "—")}</td></tr>
        <tr><td style="padding: 4px 0; color: #71717a;">Phone</td><td style="padding: 4px 0;">${escapeHtml(phone || "—")}</td></tr>
      </table>
    </div>
  `;
}

// Plain acknowledgment only — no promotional content, no CTAs, no links to
// services/offers. Just confirms the message was received.
function thankYouEmailHtml({ name, requestNda }) {
  const firstName = escapeHtml(String(name).trim().split(/\s+/)[0]);
  const ndaLine = requestNda
    ? `<p style="margin: 0 0 16px;">As requested, we'll send over a signed NDA first.</p>`
    : "";
  return `
    <div style="font-family: sans-serif; font-size: 14px; color: #18181b; line-height: 1.6;">
      <p style="margin: 0 0 16px;">Hi ${firstName},</p>
      <p style="margin: 0 0 16px;">
        Thank you for reaching out to ${siteName}. We've received your message and will
        get back to you within 24 hours (Monday–Friday).
      </p>
      ${ndaLine}
      <p style="margin: 24px 0 0;">
        ${siteName}<br />
        <span style="color: #71717a;">${legalName}</span>
      </p>
    </div>
  `;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, company, phone, message, requestNda } = body || {};

  if (!name || typeof name !== "string" || !name.trim()) {
    return Response.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (!requestNda && (!message || !String(message).trim())) {
    return Response.json({ error: "Tell us a bit about your project." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set — cannot send email.");
    return Response.json(
      { error: "Email sending isn't configured yet. Please email us directly." },
      { status: 500 }
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const subject = requestNda ? `NDA request from ${name}` : `New project inquiry from ${name}`;
  const messageBody = requestNda
    ? "Please send a signed NDA before I share full project details."
    : message;

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject,
      html: notificationEmailHtml({ name, email, company, phone, messageBody, requestNda }),
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: "Couldn't send your message. Please try emailing us directly." }, { status: 502 });
    }

    // Best-effort: the lead already reached us above, so a failure here
    // shouldn't turn the submission into an error for the visitor.
    try {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: `We've received your message — ${siteName}`,
        html: thankYouEmailHtml({ name, requestNda }),
      });
    } catch (thankYouError) {
      console.error("Thank-you email failed to send:", thankYouError);
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return Response.json({ error: "Couldn't send your message. Please try emailing us directly." }, { status: 500 });
  }
}
