import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { getDBStatus } from "./config/db.js";
import leetcodeRoutes from "./routes/leetcodeRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/error.js";

const app = express();

// Trust first proxy (e.g. Vercel) so req.ip reflects the real client IP.
app.set("trust proxy", 1);

app.use(helmet());

function normalizeOrigin(url) {
  return String(url || "").trim().replace(/\/+$/, "");
}

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser requests (curl, server-to-server, health checks)
      if (!origin) return callback(null, true);

      const allowedOrigin = normalizeOrigin(process.env.CLIENT_URL);
      if (allowedOrigin && normalizeOrigin(origin) === allowedOrigin) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "20kb" }));

// General API rate limit (per-instance memory store on serverless).
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Friendly root response for health checks / opening the API URL in a browser.
app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Portfolio API is running.",
    endpoints: ["/api/health", "/api/leetcode", "/api/contact"],
  });
});

// Silence browser favicon 404 noise on the API domain.
app.get(["/favicon.ico", "/favicon.png"], (req, res) => {
  res.status(204).end();
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    database: getDBStatus(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/leetcode", leetcodeRoutes);
app.use("/api/contact", contactRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
