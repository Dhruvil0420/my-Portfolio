import connectDB from "../config/db.js";
import LeetCodeCache from "../models/LeetCodeCache.js";
import { fetchLeetCodeData } from "../services/leetcode.js";

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export async function getLeetCodeStats(req, res, next) {
  const username = (process.env.LEETCODE_USERNAME || "Dhruvilparmar20").trim();

  let cachedDoc = null;

  try {
    await connectDB();
    cachedDoc = await LeetCodeCache.findOne({ username }).lean();
  } catch (dbErr) {
    console.error("Database error while reading LeetCode cache:", dbErr.message);
    return res.status(503).json({
      error: "Database is temporarily unavailable. Cannot load LeetCode stats.",
    });
  }

  // Return fresh cache if within 6-hour TTL.
  if (cachedDoc) {
    const ageMs = Date.now() - new Date(cachedDoc.updatedAt).getTime();
    if (ageMs < CACHE_TTL_MS) {
      return res.status(200).json({
        ...cachedDoc.data,
        updatedAt: new Date(cachedDoc.updatedAt).toISOString(),
        cached: true,
        stale: false,
      });
    }
  }

  // Cache missing or expired — fetch live data from LeetCode.
  try {
    const freshData = await fetchLeetCodeData(username);
    const now = new Date();

    await LeetCodeCache.findOneAndUpdate(
      { username },
      { username, data: freshData, updatedAt: now },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.status(200).json({
      ...freshData,
      updatedAt: now.toISOString(),
      cached: false,
      stale: false,
    });
  } catch (fetchErr) {
    console.error("Failed to fetch live LeetCode stats:", fetchErr.message);

    // Fallback to old cache if available — never return fabricated numbers.
    if (cachedDoc) {
      return res.status(200).json({
        ...cachedDoc.data,
        updatedAt: new Date(cachedDoc.updatedAt).toISOString(),
        cached: true,
        stale: true,
      });
    }

    return res.status(503).json({
      error: "LeetCode data is temporarily unavailable. Please try again later.",
    });
  }
}
