import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // CORS Headers matching original handler.js
  res.setHeader("Access-Control-Allow-Methods", "*");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  // Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { to, from, subject, message } = req.body || {};

  // Validation matching original handler.js
  if (!to || !from || !subject || !message) {
    return res.status(400).json({ message: " to or from... are not set properly!" });
  }

  try {
    const { error } = await resend.emails.send({
      from: from,
      to: [to],
      subject: subject,
      text: message,
    });

    if (error) {
      throw error;
    }

    return res.status(200).json({
      message: "email sent successfully!",
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(400).json({
      message: "The email failed to send",
      error: error.message || String(error),
      success: false,
    });
  }
}
