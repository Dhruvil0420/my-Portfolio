import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import mongoose from "mongoose";
import app from "../app.js";
import LeetCodeCache from "../models/LeetCodeCache.js";
import Message from "../models/Message.js";
import { resetLeetCodeControllerState } from "../controllers/leetcodeController.js";

describe("Portfolio API", () => {
  let server;
  let baseUrl;
  let leetCodeCalls = 0;
  let leetCodeShouldFail = false;

  const cacheStore = new Map();
  const savedMessages = [];
  const originalEnv = { ...process.env };
  const originalFetch = globalThis.fetch;
  const originalConnect = mongoose.connect;
  const originalFindOne = LeetCodeCache.findOne;
  const originalFindOneAndUpdate = LeetCodeCache.findOneAndUpdate;
  const originalMessageCreate = Message.create;
  const originalReadyState = Object.getOwnPropertyDescriptor(
    mongoose.connection,
    "readyState"
  );

  const sampleUpstreamPayload = {
    data: {
      allQuestionsCount: [
        { difficulty: "All", count: 3500 },
        { difficulty: "Easy", count: 900 },
        { difficulty: "Medium", count: 1800 },
        { difficulty: "Hard", count: 800 },
      ],
      matchedUser: {
        username: "testuser",
        profile: { ranking: 12345 },
        submitStatsGlobal: {
          acSubmissionNum: [
            { difficulty: "All", count: 10 },
            { difficulty: "Easy", count: 5 },
            { difficulty: "Medium", count: 4 },
            { difficulty: "Hard", count: 1 },
          ],
        },
        tagProblemCounts: {
          fundamental: [{ tagName: "Array", tagSlug: "array", problemsSolved: 6 }],
          intermediate: [],
          advanced: [],
        },
        userCalendar: {
          streak: 3,
          totalActiveDays: 12,
          submissionCalendar: JSON.stringify({ "1700000000": 2 }),
        },
      },
      userContestRanking: null,
      recentAcSubmissionList: [
        { title: "Two Sum", titleSlug: "two-sum", timestamp: "1700000000" },
      ],
    },
  };

  before(async () => {
    process.env.CLIENT_URL = "http://localhost:5173";
    process.env.LEETCODE_USERNAME = "testuser";
    process.env.MONGODB_URI = "mongodb://test-in-memory";
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;

    // Mock only outgoing LeetCode GraphQL calls so production code has no test URL override.
    globalThis.fetch = async (input, init) => {
      const url = typeof input === "string" ? input : input?.url || "";
      if (url === "https://leetcode.com/graphql") {
        leetCodeCalls += 1;
        if (leetCodeShouldFail) {
          return new Response(JSON.stringify({ error: "Upstream unavailable" }), {
            status: 502,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response(JSON.stringify(sampleUpstreamPayload), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return originalFetch(input, init);
    };

    // Stub Mongoose persistence in-memory.
    mongoose.connect = async () => mongoose;
    globalThis._mongooseCache = { conn: mongoose, promise: Promise.resolve(mongoose) };
    Object.defineProperty(mongoose.connection, "readyState", {
      get: () => 1,
      configurable: true,
    });

    LeetCodeCache.findOne = ({ username }) => ({
      lean: async () => cacheStore.get(username) || null,
    });
    LeetCodeCache.findOneAndUpdate = async ({ username }, doc) => {
      const entry = {
        username: doc.username,
        data: doc.data,
        updatedAt: doc.updatedAt,
      };
      cacheStore.set(username, entry);
      return entry;
    };
    Message.create = async (doc) => {
      const created = {
        _id: `msg_${savedMessages.length + 1}`,
        ...doc,
        createdAt: new Date(),
      };
      savedMessages.push(created);
      return created;
    };

    resetLeetCodeControllerState();
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    globalThis.fetch = originalFetch;
    mongoose.connect = originalConnect;
    LeetCodeCache.findOne = originalFindOne;
    LeetCodeCache.findOneAndUpdate = originalFindOneAndUpdate;
    Message.create = originalMessageCreate;
    if (originalReadyState) {
      Object.defineProperty(mongoose.connection, "readyState", originalReadyState);
    }
    process.env = originalEnv;
  });

  test("GET /api/health returns ok and database status", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.status, "ok");
    assert.equal(body.database, "connected");
    assert.ok(body.timestamp);
  });

  test("CORS allows CLIENT_URL and omits header for other origins", async () => {
    const okRes = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "http://localhost:5173" },
    });
    assert.equal(
      okRes.headers.get("access-control-allow-origin"),
      "http://localhost:5173"
    );

    const blockedRes = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "https://evil.example.com" },
    });
    assert.equal(blockedRes.headers.get("access-control-allow-origin"), null);
  });

  test("GET /api/leetcode fetches live data, caches it, serves stale on failure with cooldown, and returns 503 with no cache", async () => {
    // 1. First call hits upstream
    const res1 = await fetch(`${baseUrl}/api/leetcode`);
    const body1 = await res1.json();
    assert.equal(res1.status, 200);
    assert.equal(body1.cached, false);
    assert.equal(body1.stale, false);
    assert.equal(body1.solved.all, 10);
    assert.equal(leetCodeCalls, 1);

    // 2. Second call comes from cache without hitting upstream again
    const res2 = await fetch(`${baseUrl}/api/leetcode`);
    const body2 = await res2.json();
    assert.equal(res2.status, 200);
    assert.equal(body2.cached, true);
    assert.equal(body2.stale, false);
    assert.equal(leetCodeCalls, 1);

    // 3. Expired cache + failing upstream returns stale cached data and starts 10-min cooldown
    const callsBeforeFail = leetCodeCalls;
    cacheStore.get("testuser").updatedAt = new Date(
      Date.now() - 7 * 60 * 60 * 1000
    );
    leetCodeShouldFail = true;
    const res3 = await fetch(`${baseUrl}/api/leetcode`);
    const body3 = await res3.json();
    assert.equal(res3.status, 200);
    assert.equal(body3.cached, true);
    assert.equal(body3.stale, true);
    assert.equal(body3.solved.all, 10);
    const callsAfterFail = leetCodeCalls;
    assert.ok(callsAfterFail > callsBeforeFail);

    // 4. Subsequent request during 10-min cooldown serves stale cache WITHOUT hitting LeetCode again
    const resCooldown = await fetch(`${baseUrl}/api/leetcode`);
    const bodyCooldown = await resCooldown.json();
    assert.equal(resCooldown.status, 200);
    assert.equal(bodyCooldown.stale, true);
    assert.equal(leetCodeCalls, callsAfterFail);

    // 5. Empty cache + failing upstream returns 503
    cacheStore.clear();
    resetLeetCodeControllerState();
    const res4 = await fetch(`${baseUrl}/api/leetcode`);
    assert.equal(res4.status, 503);
    leetCodeShouldFail = false;
  });

  test("POST /api/contact validates input, respects honeypot, saves gracefully without SMTP, and rate limits the 6th request", async () => {
    // Req 1: Invalid body -> 400
    const r1 = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "A",
        email: "bad-email",
        subject: "",
        message: "too short",
      }),
    });
    const b1 = await r1.json();
    assert.equal(r1.status, 400);
    assert.ok(b1.fieldErrors?.name);
    assert.ok(b1.fieldErrors?.email);
    assert.ok(b1.fieldErrors?.subject);
    assert.ok(b1.fieldErrors?.message);

    // Req 2: Honeypot filled -> 201 silently without saving
    const r2 = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Spam Bot",
        email: "bot@example.com",
        subject: "Promo",
        message: "This is automated spam content.",
        website: "https://spam.example.com",
      }),
    });
    assert.equal(r2.status, 201);
    assert.equal(savedMessages.length, 0);

    // Req 3: Valid submission (SMTP unset) -> 201 saved, emailSent: false
    const r3 = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "  Recruiter Name  ",
        email: "recruiter@example.com",
        subject: "Interview",
        message: "Hello, we would like to discuss a MERN developer role.",
      }),
    });
    const b3 = await r3.json();
    assert.equal(r3.status, 201);
    assert.equal(b3.emailSent, false);
    assert.equal(savedMessages.length, 1);
    assert.equal(savedMessages[0].name, "Recruiter Name");

    // Req 4 & 5: Fill remaining window quota
    const r4 = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    const r5 = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    assert.equal(r4.status, 400);
    assert.equal(r5.status, 400);

    // Req 6: Rate limited -> 429
    const r6 = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    assert.equal(r6.status, 429);
  });

  test("Unknown routes return 404 JSON", async () => {
    const res = await fetch(`${baseUrl}/api/nonexistent`);
    assert.equal(res.status, 404);
  });
});
