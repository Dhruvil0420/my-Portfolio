import { z } from "zod";
import connectDB from "../config/db.js";
import Message from "../models/Message.js";
import { sendContactEmail } from "../services/mail.js";

const contactSchema = z.object({
  name: z
    .string({ required_error: "Name is required." })
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be at most 100 characters."),
  email: z
    .string({ required_error: "Email is required." })
    .trim()
    .email("Please provide a valid email address.")
    .max(254, "Email must be at most 254 characters."),
  subject: z
    .string({ required_error: "Subject is required." })
    .trim()
    .min(2, "Subject must be at least 2 characters.")
    .max(150, "Subject must be at most 150 characters."),
  message: z
    .string({ required_error: "Message is required." })
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message must be at most 5000 characters."),
  // Honeypot field — real visitors leave this empty.
  website: z.string().trim().max(200).optional(),
});

export async function submitContactMessage(req, res, next) {
  const parsed = contactSchema.safeParse(req.body ?? {});

  if (!parsed.success) {
    return res.status(400).json({
      error: "Please fix the validation errors.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, subject, message, website } = parsed.data;

  // Silently accept honeypot submissions without saving or emailing.
  if (website) {
    return res.status(201).json({
      message: "Message sent successfully!",
    });
  }

  let savedMessage;
  try {
    await connectDB();
    savedMessage = await Message.create({ name, email, subject, message });
  } catch (dbErr) {
    return next(dbErr);
  }

  // Save succeeded — attempt email notification before responding.
  let emailSent = true;
  try {
    await sendContactEmail(savedMessage);
  } catch (mailErr) {
    emailSent = false;
    console.error("Contact message saved, but email notification failed:", mailErr.message);
  }

  return res.status(201).json({
    message: emailSent
      ? "Message sent successfully!"
      : "Your message has been received and saved. I will get back to you soon.",
    id: savedMessage._id,
    emailSent,
  });
}
