import connectDB from "../config/db.js";
import LeetCodeCache from "../models/LeetCodeCache.js";
import { fetchLeetCodeData } from "../services/leetcode.js";

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const RETRY_COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes after an upstream failure

// Process-level fallback cache, failure cooldown, and request coalescing.
const memoryCache = new Map();
const failureCooldown = new Map();
const inFlightFetches = new Map();

export function resetLeetCodeControllerState() {
  memoryCache.clear();
  failureCooldown.clear();
  inFlightFetches.clear();
}

function sendCachedResponse(res, entry, stale) {
  return res.status(200).json({
    ...entry.data,
    updatedAt: new Date(entry.updatedAt).toISOString(),
    cached: true,
    stale,
  });
}

function isInCooldown(username, cachedDoc) {
  const now = Date.now();
  const memFailAt = failureCooldown.get(username) || 0;
  const dbFailAt = cachedDoc?.lastFailureAt
    ? new Date(cachedDoc.lastFailureAt).getTime()
    : 0;
  const lastFailAt = Math.max(memFailAt, dbFailAt);
  return lastFailAt > 0 && now - lastFailAt < RETRY_COOLDOWN_MS;
}

async function fetchAndStore(username, dbAvailable) {
  if (inFlightFetches.has(username)) {
    return inFlightFetches.get(username);
  }

  const task = (async () => {
    const freshData = await fetchLeetCodeData(username);
    const now = new Date();
    const entry = { username, data: freshData, updatedAt: now };

    memoryCache.set(username, entry);
    failureCooldown.delete(username);

    if (dbAvailable) {
      try {
        await LeetCodeCache.findOneAndUpdate(
          { username },
          { username, data: freshData, updatedAt: now, lastFailureAt: null },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );
      } catch (writeErr) {
        console.warn("Could not persist LeetCode cache to MongoDB:", writeErr.message);
      }
    }

    return entry;
  })();

  inFlightFetches.set(username, task);
  try {
    return await task;
  } finally {
    inFlightFetches.delete(username);
  }
}

export async function getLeetCodeStats(req, res) {
  const username = (process.env.LEETCODE_USERNAME || "Dhruvilparmar20").trim();

  let dbAvailable = false;
  let cachedDoc = null;

  try {
    await connectDB();
    dbAvailable = true;
    cachedDoc = await LeetCodeCache.findOne({ username }).lean();
    if (cachedDoc?.data) {
      memoryCache.set(username, {
        username,
        data: cachedDoc.data,
        updatedAt: cachedDoc.updatedAt,
      });
    }
  } catch (dbErr) {
    console.warn("MongoDB unavailable while reading LeetCode cache:", dbErr.message);
  }

  const cacheEntry = cachedDoc?.data ? cachedDoc : memoryCache.get(username) || null;

  // 1. Return fresh cache if within 6-hour TTL.
  if (cacheEntry) {
    const ageMs = Date.now() - new Date(cacheEntry.updatedAt).getTime();
    if (ageMs < CACHE_TTL_MS) {
      return sendCachedResponse(res, cacheEntry, false);
    }
  }

  // 2. If LeetCode recently failed, wait 10 minutes before retrying upstream.
  if (isInCooldown(username, cachedDoc)) {
    if (cacheEntry) {
      return sendCachedResponse(res, cacheEntry, true);
    }
    return res.status(503).json({
      error: "LeetCode data is temporarily unavailable. Retrying shortly.",
    });
  }

  // 3. Cache missing or expired — fetch live (coalescing concurrent calls).
  try {
    const freshEntry = await fetchAndStore(username, dbAvailable);
    return res.status(200).json({
      ...freshEntry.data,
      updatedAt: new Date(freshEntry.updatedAt).toISOString(),
      cached: false,
      stale: false,
    });
  } catch (fetchErr) {
    console.error("Failed to fetch live LeetCode stats:", fetchErr.message);

    const failTime = new Date();
    failureCooldown.set(username, failTime.getTime());

    if (dbAvailable && cachedDoc) {
      try {
        await LeetCodeCache.findOneAndUpdate(
          { username },
          { lastFailureAt: failTime }
        );
      } catch {
        // Non-fatal: in-memory cooldown still prevents hammering LeetCode.
      }
    }

    if (cacheEntry) {
      return sendCachedResponse(res, cacheEntry, true);
    }

    return res.status(503).json({
      error: "LeetCode data is temporarily unavailable. Please try again later.",
    });
  }
}
