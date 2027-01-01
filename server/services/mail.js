import nodemailer from "nodemailer";

const DEFAULT_RECIPIENT = "dhruvilparmar1819@gmail.com";
const DEFAULT_BREVO_HOST = "smtp-relay.brevo.com";
const DEFAULT_BREVO_PORT = 587;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error("SMTP_USER and SMTP_PASS must be configured to send emails.");
  }

  const host = (process.env.SMTP_HOST || DEFAULT_BREVO_HOST).trim();
  const port = Number(process.env.SMTP_PORT) || DEFAULT_BREVO_PORT;
  const secure = port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendContactEmail({ name, email, subject, message, createdAt }) {
  const transporter = createTransporter();
  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;
  // Brevo requires the From address to be a verified sender email (not the SMTP login ID).
  const from =
    process.env.SMTP_FROM ||
    (process.env.SMTP_USER && !process.env.SMTP_USER.includes("smtp-brevo.com")
      ? process.env.SMTP_USER
      : to);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const timestamp = new Date(createdAt || Date.now()).toISOString();

  await transporter.sendMail({
    from: `"Portfolio Contact" <${from}>`,
    to,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: [
      `New contact form message`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Sent: ${timestamp}`,
      ``,
      `Message:`,
      message,
    ].join("\n"),
    html: `
      <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; color: #1e293b;">
        <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <p style="margin: 4px 0; color: #64748b; font-size: 12px;"><strong>Sent:</strong> ${timestamp}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${safeMessage}</p>
      </div>
    `,
  });
}
