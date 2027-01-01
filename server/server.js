import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

// Load server/.env reliably regardless of the working directory used to start Node.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, ".env") });

const { default: app } = await import("./app.js");
const { default: connectDB } = await import("./config/db.js");

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await connectDB();
    console.log("MongoDB connected successfully.");
  } catch (err) {
    console.warn(
      "Warning: MongoDB connection failed on startup:",
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
