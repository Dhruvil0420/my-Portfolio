import { Router } from "express";
import rateLimit from "express-rate-limit";
import { submitContactMessage } from "../controllers/contactController.js";

const router = Router();

// NOTE: express-rate-limit's default MemoryStore is per process/instance.
// On serverless platforms (like Vercel), rate limits are enforced per warm instance.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per IP per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many messages sent from this IP. Please try again in 15 minutes.",
  },
});

router.post("/", contactLimiter, submitContactMessage);

export default router;
