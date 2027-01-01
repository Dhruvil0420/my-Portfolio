import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Flame,
  CalendarDays,
  Trophy,
  RefreshCw,
  AlertTriangle,
  ExternalLink,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { fetchLeetCodeStats } from "../api/client";
import { achievementsContent, personalInfo } from "../data/portfolioData";

function formatUpdatedAt(isoString) {
  if (!isoString) return "Unknown";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatSubmissionDate(unixSeconds) {
  if (!unixSeconds) return "";
  const date = new Date(unixSeconds * 1000);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getHeatmapColor(count) {
  if (!count || count <= 0) return "bg-ice-surface-muted border border-ice-border/60";
  if (count === 1) return "bg-sky-200 dark:bg-sky-900/90";
  if (count <= 3) return "bg-sky-400 dark:bg-sky-700";
  if (count <= 6) return "bg-sky-600 dark:bg-sky-500";
  return "bg-sky-800 dark:bg-sky-300";
}

function buildHeatmapWeeks(submissionCalendar = {}, numWeeks = 26) {
  const countsByDay = new Map();
  for (const [ts, rawCount] of Object.entries(submissionCalendar || {})) {
    const ms = Number(ts) * 1000;
    if (!Number.isFinite(ms)) continue;
    const d = new Date(ms);
    const key = d.toISOString().slice(0, 10);
    countsByDay.set(key, (countsByDay.get(key) || 0) + (Number(rawCount) || 0));
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const endDayOfWeek = today.getUTCDay();
  const totalDays = numWeeks * 7 - (6 - endDayOfWeek);
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() - (totalDays - 1));

  const startOffset = start.getUTCDay();
  start.setUTCDate(start.getUTCDate() - startOffset);

  const weeks = [];
  let cursor = new Date(start);
  while (cursor <= today) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const key = cursor.toISOString().slice(0, 10);
      const isFuture = cursor > today;
      week.push({
        date: key,
        count: isFuture ? 0 : countsByDay.get(key) || 0,
        isFuture,
      });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    weeks.push(week);
  }

  return weeks;
}

function DifficultyRing({ solved, total }) {
  const safeTotal = total > 0 ? total : 1;
  const r = 42;
  const c = 2 * Math.PI * r;
  const easyLen = (solved.easy / safeTotal) * c;
  const medLen = (solved.medium / safeTotal) * c;
  const hardLen = (solved.hard / safeTotal) * c;

  return (
    <div className="relative h-36 w-36 shrink-0 flex items-center justify-center">
      <svg
        className="absolute inset-0 w-full h-full -rotate-90"
        viewBox="0 0 100 100"
        role="img"
        aria-label={`${solved.all} total solved: ${solved.easy} easy, ${solved.medium} medium, ${solved.hard} hard`}
      >
        <circle
          cx="50"
          cy="50"
          r={r}
          strokeWidth="8"
          fill="transparent"
          stroke="var(--ice-border)"
        />
        {easyLen > 0 && (
          <circle
            cx="50"
            cy="50"
            r={r}
            stroke="#10b981"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={`${easyLen} ${c}`}
            strokeDashoffset={0}
          />
        )}
        {medLen > 0 && (
          <circle
            cx="50"
            cy="50"
            r={r}
            stroke="#f59e0b"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={`${medLen} ${c}`}
            strokeDashoffset={-easyLen}
          />
        )}
        {hardLen > 0 && (
          <circle
            cx="50"
            cy="50"
            r={r}
            stroke="#ef4444"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={`${hardLen} ${c}`}
            strokeDashoffset={-(easyLen + medLen)}
          />
        )}
      </svg>
      <div className="text-center z-10">
        <div className="text-3xl font-black font-display text-ice-text leading-none">
          {solved.all}
        </div>
        <div className="text-[10px] uppercase tracking-wider text-ice-text-muted font-semibold mt-1">
          Solved
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Loading LeetCode statistics">
      <div className="ice-card p-8 rounded-3xl">
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          <div className="space-y-3 flex-1 w-full">
            <div className="h-5 w-32 bg-ice-border/60 rounded-full" />
            <div className="h-9 w-64 bg-ice-border/60 rounded-xl" />
            <div className="h-4 w-full max-w-md bg-ice-border/60 rounded" />
          </div>
          <div className="h-36 w-36 rounded-full bg-ice-border/60 shrink-0" />
          <div className="space-y-4 w-full lg:w-64">
            <div className="h-6 bg-ice-border/60 rounded" />
            <div className="h-6 bg-ice-border/60 rounded" />
            <div className="h-6 bg-ice-border/60 rounded" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="ice-card h-24 rounded-2xl" />
        ))}
      </div>
      <div className="ice-card h-44 rounded-3xl" />
    </div>
  );
}

export default function Achievements() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAllTopics, setShowAllTopics] = useState(false);
  const abortRef = useRef(null);

  const loadStats = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const stats = await fetchLeetCodeStats({ signal: controller.signal });
      setData(stats);
    } catch (err) {
      if (err?.name !== "AbortError") {
        setError(
          err?.message || "Could not load live LeetCode statistics. Please try again."
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadStats();
    return () => abortRef.current?.abort();
  }, [loadStats]);

  const heatmapWeeks = useMemo(
    () => buildHeatmapWeeks(data?.calendar?.submissionCalendar, 26),
    [data?.calendar?.submissionCalendar]
  );

  const visibleTopics = useMemo(() => {
    const list = data?.topics || [];
    return showAllTopics ? list : list.slice(0, 15);
  }, [data?.topics, showAllTopics]);

  const difficultyRows = useMemo(() => {
    if (!data?.solved) return [];
    const total = data.totalQuestions || {};
    return [
      {
        label: "Easy",
        solved: data.solved.easy ?? 0,
        total: total.easy ?? 0,
        text: "text-emerald-600 dark:text-emerald-400",
        bar: "bg-emerald-500",
      },
      {
        label: "Medium",
        solved: data.solved.medium ?? 0,
        total: total.medium ?? 0,
        text: "text-amber-600 dark:text-amber-400",
        bar: "bg-amber-500",
      },
      {
        label: "Hard",
        solved: data.solved.hard ?? 0,
        total: total.hard ?? 0,
        text: "text-rose-600 dark:text-rose-400",
        bar: "bg-rose-500",
      },
    ];
  }, [data]);

  const hasContestRating =
    data?.contestRanking &&
    typeof data.contestRanking.rating === "number" &&
    data.contestRanking.rating > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full min-h-screen text-ice-text transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* HEADER */}
        <header className="text-center space-y-4 mb-12">
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-ice-text">
            DSA &amp; <span className="text-ice-accent">Achievements</span>
          </h1>
          <p className="text-ice-text-muted text-base sm:text-lg max-w-xl mx-auto">
            {achievementsContent.subtitle}
          </p>
          <div className="h-1.5 w-16 bg-ice-accent mx-auto rounded-full" />
        </header>

        {loading && <LoadingSkeleton />}

        {!loading && error && (
          <div
            role="alert"
            className="ice-card p-8 rounded-3xl text-center space-y-4 border-rose-300 dark:border-rose-800/70"
          >
            <div className="mx-auto w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <AlertTriangle size={24} aria-hidden="true" />
            </div>
            <h2 className="font-display font-bold text-xl text-ice-text">
              Unable to Load LeetCode Stats
            </h2>
            <p className="text-sm text-ice-text-muted max-w-md mx-auto">
              {error}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={loadStats}
                className="btn-ice-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <RefreshCw size={15} aria-hidden="true" />
                <span>Retry</span>
              </button>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ice-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                <span>Open LeetCode Profile</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {!loading && !error && data && (
          <div className="space-y-12">
            {/* STALE NOTICE */}
            {data.stale && (
              <div
                role="status"
                className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-200 text-sm"
              >
                <AlertTriangle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Showing cached data because LeetCode&apos;s API did not respond just now. Last updated:{" "}
                  <strong>{formatUpdatedAt(data.updatedAt)}</strong>.
                </p>
              </div>
            )}

            {/* OVERVIEW CARD */}
            <section className="ice-card p-6 sm:p-8 rounded-3xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="space-y-4 text-center lg:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-ice-accent-soft text-ice-accent text-xs font-semibold rounded-full border border-ice-border">
                    <Zap size={12} aria-hidden="true" />
                    <span>{achievementsContent.badgeLabel}</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ice-text leading-tight">
                    {data.solved.all} Solved Problems
                  </h2>
                  <p className="text-sm text-ice-text-muted max-w-md">
                    Public profile data for{" "}
                    <span className="font-semibold text-ice-text">
                      {data.username}
                    </span>
                    {data.ranking ? ` • Global Rank #${data.ranking.toLocaleString()}` : ""}.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                    <a
                      href={data.profileUrl || personalInfo.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ice-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl"
                    >
                      <span>View LeetCode Profile</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-xs text-ice-text-muted">
                      <Clock size={13} aria-hidden="true" />
                      <span>Last updated: {formatUpdatedAt(data.updatedAt)}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-8 w-full lg:w-auto">
                  <DifficultyRing solved={data.solved} total={data.solved.all} />

                  <div className="flex-1 w-full sm:w-56 space-y-4">
                    {difficultyRows.map((row) => {
                      const pct =
                        row.total > 0
                          ? Math.min(100, (row.solved / row.total) * 100)
                          : 0;
                      return (
                        <div key={row.label} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className={row.text}>{row.label}</span>
                            <span className="text-ice-text">
                              {row.solved}
                              {row.total > 0 ? (
                                <span className="text-ice-text-muted font-normal">
                                  {" "}
                                  / {row.total}
                                </span>
                              ) : null}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-ice-surface-muted border border-ice-border/60 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${row.bar} rounded-full`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* STREAK / ACTIVE DAYS / CONTEST RATING */}
            <section
              aria-label="Activity summary"
              className={`grid gap-4 sm:gap-6 ${
                hasContestRating ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              <div className="ice-card p-6 rounded-2xl flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
                  <Flame size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-ice-text">
                    {data.calendar?.streak ?? 0} days
                  </p>
                  <p className="text-xs text-ice-text-muted font-medium">
                    Current / Max Streak
                  </p>
                </div>
              </div>

              <div className="ice-card p-6 rounded-2xl flex items-center gap-4">
                <div className="p-3 rounded-xl bg-ice-accent-soft text-ice-accent">
                  <CalendarDays size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-black text-2xl text-ice-text">
                    {data.calendar?.totalActiveDays ?? 0} days
                  </p>
                  <p className="text-xs text-ice-text-muted font-medium">
                    Total Active Days
                  </p>
                </div>
              </div>

              {hasContestRating && (
                <div className="ice-card p-6 rounded-2xl flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-ice-accent-soft text-ice-accent">
                    <Trophy size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-black text-2xl text-ice-text">
                      {Math.round(data.contestRanking.rating)}
                    </p>
                    <p className="text-xs text-ice-text-muted font-medium">
                      Contest Rating
                      {typeof data.contestRanking.topPercentage === "number"
                        ? ` • Top ${data.contestRanking.topPercentage.toFixed(1)}%`
                        : ""}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* ACTIVITY HEATMAP (WINTER ICE SCALE) */}
            <section className="ice-card p-6 sm:p-8 rounded-3xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display font-bold text-xl text-ice-text">
                    Activity Heatmap
                  </h2>
                  <p className="text-xs text-ice-text-muted mt-0.5">
                    Submissions over the last 26 weeks
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-ice-text-muted">
                  <span>Less</span>
                  <span className="h-3 w-3 rounded-sm bg-ice-surface-muted border border-ice-border/60" />
                  <span className="h-3 w-3 rounded-sm bg-sky-200 dark:bg-sky-900/90" />
                  <span className="h-3 w-3 rounded-sm bg-sky-400 dark:bg-sky-700" />
                  <span className="h-3 w-3 rounded-sm bg-sky-600 dark:bg-sky-500" />
                  <span className="h-3 w-3 rounded-sm bg-sky-800 dark:bg-sky-300" />
                  <span>More</span>
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <div
                  className="inline-flex gap-1"
                  role="img"
                  aria-label="LeetCode submission activity heatmap for the past 26 weeks"
                >
                  {heatmapWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1">
                      {week.map((day) => (
                        <span
                          key={day.date}
                          title={
                            day.isFuture
                              ? ""
                              : `${day.date}: ${day.count} submission${day.count === 1 ? "" : "s"}`
                          }
                          className={`h-3.5 w-3.5 rounded-[3px] ${
                            day.isFuture ? "opacity-0" : getHeatmapColor(day.count)
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* TOPICS BREAKDOWN */}
            {data.topics && data.topics.length > 0 && (
              <section className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="space-y-2">
                    <h2 className="font-display font-bold text-2xl text-ice-text">
                      Topic Breakdown
                    </h2>
                    <div className="h-1 bg-ice-accent w-12 rounded-full" />
                  </div>
                  {data.topics.length > 15 && (
                    <button
                      type="button"
                      onClick={() => setShowAllTopics((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-ice-accent hover:underline cursor-pointer"
                    >
                      <span>
                        {showAllTopics
                          ? "Show top 15"
                          : `Show all ${data.topics.length} topics`}
                      </span>
                      {showAllTopics ? (
                        <ChevronUp size={16} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={16} aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>

                <ul className="flex flex-wrap gap-2.5" aria-label="LeetCode topics solved">
                  {visibleTopics.map((topic) => (
                    <li
                      key={topic.slug}
                      className="ice-card inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm"
                    >
                      <span className="font-medium text-ice-text">{topic.name}</span>
                      <span className="px-2 py-0.5 rounded-lg bg-ice-accent-soft text-ice-accent text-xs font-bold">
                        {topic.solved}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* RECENT SOLVED QUESTIONS */}
            {data.recentSubmissions && data.recentSubmissions.length > 0 && (
              <section className="space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display font-bold text-2xl text-ice-text">
                    Recent Accepted Submissions
                  </h2>
                  <div className="h-1 bg-ice-accent w-12 rounded-full" />
                </div>

                <ul className="ice-card rounded-3xl divide-y divide-ice-border overflow-hidden">
                  {data.recentSubmissions.map((item, idx) => (
                    <li key={`${item.titleSlug}-${item.timestamp || idx}`}>
                      <a
                        href={`https://leetcode.com/problems/${item.titleSlug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-ice-accent-soft transition-colors group"
                      >
                        <span className="font-medium text-sm text-ice-text group-hover:text-ice-accent truncate">
                          {item.title}
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs text-ice-text-muted shrink-0">
                          {item.timestamp ? (
                            <span className="hidden sm:inline">
                              {formatSubmissionDate(item.timestamp)}
                            </span>
                          ) : null}
                          <ExternalLink size={14} aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
