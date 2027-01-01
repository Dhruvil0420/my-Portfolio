const LEETCODE_QUERY = `
query getUserData($username: String!) {
  allQuestionsCount {
    difficulty
    count
  }
  matchedUser(username: $username) {
    username
    profile {
      ranking
    }
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
    tagProblemCounts {
      advanced {
        tagName
        tagSlug
        problemsSolved
      }
      intermediate {
        tagName
        tagSlug
        problemsSolved
      }
      fundamental {
        tagName
        tagSlug
        problemsSolved
      }
    }
    userCalendar {
      streak
      totalActiveDays
      submissionCalendar
    }
  }
  userContestRanking(username: $username) {
    rating
    globalRanking
    totalParticipants
    topPercentage
    attendedContestsCount
  }
  recentAcSubmissionList(username: $username, limit: 20) {
    title
    titleSlug
    timestamp
  }
}
`;

const REQUEST_TIMEOUT_MS = 12_000;
const RETRY_DELAY_MS = 600;

function extractDifficultyCounts(list = []) {
  const result = { all: 0, easy: 0, medium: 0, hard: 0 };
  for (const item of list) {
    const key = String(item?.difficulty || "").toLowerCase();
    if (key in result) {
      result[key] = Number(item.count) || 0;
    }
  }
  return result;
}

function normalizeTopics(tagProblemCounts = {}) {
  const bySlug = new Map();
  const levels = ["fundamental", "intermediate", "advanced"];

  for (const level of levels) {
    const tags = Array.isArray(tagProblemCounts?.[level])
      ? tagProblemCounts[level]
      : [];
    for (const tag of tags) {
      if (!tag?.tagSlug || !tag?.tagName) continue;
      const existing = bySlug.get(tag.tagSlug);
      const solved = Number(tag.problemsSolved) || 0;
      if (!existing || solved > existing.solved) {
        bySlug.set(tag.tagSlug, {
          name: tag.tagName,
          slug: tag.tagSlug,
          solved,
          level,
        });
      }
    }
  }

  return Array.from(bySlug.values()).sort((a, b) => b.solved - a.solved);
}

function parseSubmissionCalendar(rawCalendar) {
  if (!rawCalendar || typeof rawCalendar !== "string") {
    return {};
  }
  try {
    const parsed = JSON.parse(rawCalendar);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function isRetryableStatus(status) {
  return status === 408 || status === 502 || status === 503 || status === 504;
}

async function performGraphQLRequest(endpoint, username) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://leetcode.com",
        Referer: `https://leetcode.com/u/${username}/`,
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const err = new Error(`LeetCode API responded with status ${response.status}`);
      err.status = response.status;
      throw err;
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error(
        `LeetCode API returned non-JSON response (${contentType || "unknown content-type"})`
      );
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchLeetCodeData(username) {
  const cleanUsername = String(username || "").trim();
  if (!cleanUsername) {
    throw new Error("LeetCode username is required.");
  }

  const endpoint =
    process.env.LEETCODE_GRAPHQL_URL || "https://leetcode.com/graphql";

  let payload;
  try {
    payload = await performGraphQLRequest(endpoint, cleanUsername);
  } catch (firstErr) {
    const shouldRetry =
      firstErr?.name === "AbortError" ||
      !firstErr?.status ||
      isRetryableStatus(firstErr.status);

    if (!shouldRetry) throw firstErr;

    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    payload = await performGraphQLRequest(endpoint, cleanUsername);
  }

  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const msg = payload.errors.map((e) => e.message).join("; ");
    throw new Error(`LeetCode GraphQL error: ${msg}`);
  }

  const data = payload.data;
  if (!data?.matchedUser) {
    throw new Error(`LeetCode user "${cleanUsername}" not found.`);
  }

  const {
    matchedUser,
    allQuestionsCount,
    userContestRanking,
    recentAcSubmissionList,
  } = data;

  const solved = extractDifficultyCounts(
    matchedUser.submitStatsGlobal?.acSubmissionNum
  );
  const totalQuestions = extractDifficultyCounts(allQuestionsCount);
  const topics = normalizeTopics(matchedUser.tagProblemCounts);

  const calendar = {
    streak: Number(matchedUser.userCalendar?.streak) || 0,
    totalActiveDays: Number(matchedUser.userCalendar?.totalActiveDays) || 0,
    submissionCalendar: parseSubmissionCalendar(
      matchedUser.userCalendar?.submissionCalendar
    ),
  };

  const contestRanking = userContestRanking
    ? {
        rating: userContestRanking.rating ?? null,
        globalRanking: userContestRanking.globalRanking ?? null,
        totalParticipants: userContestRanking.totalParticipants ?? null,
        topPercentage: userContestRanking.topPercentage ?? null,
        attendedContestsCount: userContestRanking.attendedContestsCount ?? 0,
      }
    : null;

  const recentSubmissions = Array.isArray(recentAcSubmissionList)
    ? recentAcSubmissionList.map((item) => ({
        title: item.title,
        titleSlug: item.titleSlug,
        timestamp: Number(item.timestamp) || null,
        url: item.titleSlug
          ? `https://leetcode.com/problems/${item.titleSlug}/`
          : null,
      }))
    : [];

  return {
    username: matchedUser.username,
    profileUrl: `https://leetcode.com/u/${matchedUser.username}/`,
    ranking: matchedUser.profile?.ranking ?? null,
    solved,
    totalQuestions,
    topics,
    calendar,
    contestRanking,
    recentSubmissions,
  };
}
