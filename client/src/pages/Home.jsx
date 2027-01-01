import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Database,
  Globe,
  CheckCircle2,
  Download,
  FolderKanban,
  Award,
  Code,
  Snowflake,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import SnowfallCanvas from "../components/SnowfallCanvas";
import { useTheme } from "../context/ThemeContext";
import {
  personalInfo,
  education,
  homeContent,
  projectsData,
  skillsData,
} from "../data/portfolioData";
import { fetchLeetCodeStats } from "../api/client";

const PILLAR_ICONS = {
  Code2,
  Database,
  Globe,
  CheckCircle2,
};

export default function Home() {
  const { theme } = useTheme();
  const [lcSolved, setLcSolved] = useState(null);
  const [lcLoading, setLcLoading] = useState(true);
  const [snowEnabled, setSnowEnabled] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchLeetCodeStats({ signal: controller.signal })
      .then((data) => {
        if (typeof data?.solved?.all === "number") {
          setLcSolved(data.solved.all);
        }
      })
      .catch((err) => {
        if (err?.name !== "AbortError") {
          setLcSolved(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLcLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const previewSkills = skillsData.flatMap((group) => group.items).slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const statCards = [
    {
      label: "Full-Stack Projects",
      value: String(projectsData.length),
      hint: "Deployed MERN applications",
      icon: FolderKanban,
      to: "/projects",
    },
    {
      label: "LeetCode Solved",
      value: lcLoading ? null : lcSolved !== null ? String(lcSolved) : "—",
      hint: lcSolved !== null ? "Live from LeetCode API" : "View live DSA stats",
      icon: Code,
      to: "/achievements",
    },
    {
      label: "Academic CGPA",
      value: education.cgpa,
      hint: `Out of ${education.cgpaScale} • GEC Bharuch`,
      icon: Award,
      to: "/about",
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full min-h-screen text-ice-text transition-colors duration-300"
    >
      {/* HERO SECTION WITH SCOPED SNOWFALL CANVAS */}
      <section className="relative overflow-hidden border-b border-ice-border/60">
        <SnowfallCanvas enabled={snowEnabled} isDark={theme === "dark"} />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-16 sm:pb-22">
          {/* Snowfall toggle */}
          <div className="flex justify-center lg:justify-end mb-6 lg:mb-2">
            <button
              type="button"
              onClick={() => setSnowEnabled((prev) => !prev)}
              aria-pressed={snowEnabled}
              aria-label={snowEnabled ? "Turn off snowfall effect" : "Turn on snowfall effect"}
              className="btn-ice-secondary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
            >
              <Snowflake
                size={13}
                className={snowEnabled ? "text-ice-accent" : "text-ice-text-muted"}
                aria-hidden="true"
              />
              <span>Snow {snowEnabled ? "On" : "Off"}</span>
            </button>
          </div>

          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">
            <motion.div
              variants={itemVariants}
              className="flex-1 text-center lg:text-left space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ice-accent-soft text-ice-accent text-xs sm:text-sm font-semibold tracking-wide border border-ice-border">
                <span
                  className="flex h-2 w-2 rounded-full bg-ice-accent"
                  aria-hidden="true"
                />
                <span>{personalInfo.availabilityText}</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-ice-text">
                Hi, I&apos;m{" "}
                <span className="text-ice-accent">{personalInfo.name}</span>
              </h1>

              <h2 className="font-display font-bold text-xl sm:text-2xl text-ice-text-muted">
                {personalInfo.title}
              </h2>

              <p className="text-base sm:text-lg text-ice-text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                {personalInfo.summary}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  to="/projects"
                  className="btn-ice-primary w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 group"
                >
                  <span>View My Work</span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="btn-ice-secondary w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-ice-accent flex items-center justify-center gap-2"
                >
                  <Download size={18} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <Link
                  to="/contact"
                  className="btn-ice-secondary w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center"
                >
                  Contact Me
                </Link>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex-shrink-0 flex justify-center items-center relative"
            >
              <div
                className="absolute -inset-3 rounded-full bg-ice-accent/15 blur-2xl"
                aria-hidden="true"
              />
              <div className="ice-card relative p-2 rounded-full w-56 h-56 sm:w-72 sm:h-72 flex justify-center items-center overflow-hidden">
                <img
                  src={personalInfo.avatar}
                  alt={`Portrait of ${personalInfo.name}`}
                  className="w-full h-full object-cover object-center rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* 3 STAT CARDS */}
        <section aria-label="Key highlights" className="mb-20 sm:mb-24">
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5"
          >
            {statCards.map((stat) => {
              const Icon = stat.icon;
              return (
                <Link
                  key={stat.label}
                  to={stat.to}
                  className="ice-card group p-6 rounded-2xl hover:border-ice-accent transition-all duration-200 flex items-center gap-4"
                >
                  <div className="p-3 rounded-xl bg-ice-accent-soft text-ice-accent group-hover:scale-105 transition-transform">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    {stat.value === null ? (
                      <div
                        className="h-8 w-16 rounded-lg bg-ice-surface-muted border border-ice-border animate-pulse mb-1"
                        aria-label="Loading LeetCode solved count"
                      />
                    ) : (
                      <p className="font-display font-black text-3xl text-ice-text leading-none">
                        {stat.value}
                      </p>
                    )}
                    <p className="text-sm font-semibold text-ice-text mt-1">
                      {stat.label}
                    </p>
                    <p className="text-xs text-ice-text-muted truncate">
                      {stat.hint}
                    </p>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </section>

        {/* BRIEF ABOUT SECTION */}
        <section className="mb-20 sm:mb-24">
          <motion.div variants={itemVariants} className="text-center space-y-4 mb-12">
            <h2 className="font-display font-extrabold text-3xl tracking-tight text-ice-text">
              {homeContent.journeyHeading}
            </h2>
            <div className="h-1.5 w-16 bg-ice-accent mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              variants={itemVariants}
              className="space-y-4 text-ice-text-muted leading-relaxed font-light"
            >
              <p className="text-base sm:text-lg">{homeContent.journeyLine}</p>
              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center text-ice-accent hover:underline font-semibold gap-1 group"
                >
                  <span>Read full developer bio</span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {homeContent.pillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon] || CheckCircle2;
                return (
                  <div
                    key={pillar.title}
                    className="ice-card p-5 rounded-2xl space-y-2"
                  >
                    <Icon
                      className="text-ice-accent"
                      size={24}
                      aria-hidden="true"
                    />
                    <h3 className="font-display font-semibold text-ice-text">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-ice-text-muted">{pillar.desc}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* SKILLS PREVIEW SECTION */}
        <section className="mb-20 sm:mb-24">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <motion.div variants={itemVariants} className="text-center sm:text-left space-y-2">
              <h2 className="font-display font-extrabold text-3xl tracking-tight text-ice-text">
                Core Competencies
              </h2>
              <div className="h-1.5 w-16 bg-ice-accent rounded-full mx-auto sm:mx-0" />
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link
                to="/skills"
                className="btn-ice-secondary px-5 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-1"
              >
                <span>View Full Skillset</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {previewSkills.map((skill) => (
              <div
                key={skill}
                className="ice-card flex items-center gap-3 p-4 rounded-xl hover:border-ice-accent transition-colors"
              >
                <div className="h-8 w-8 shrink-0 rounded-lg bg-ice-accent-soft flex items-center justify-center text-ice-accent">
                  <CheckCircle2 size={16} aria-hidden="true" />
                </div>
                <span className="font-medium text-ice-text text-sm">{skill}</span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* FEATURED PROJECTS SECTION */}
        <section className="mb-20 sm:mb-24">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <motion.div variants={itemVariants} className="text-center sm:text-left space-y-2">
              <h2 className="font-display font-extrabold text-3xl tracking-tight text-ice-text">
                Featured Projects
              </h2>
              <div className="h-1.5 w-16 bg-ice-accent rounded-full mx-auto sm:mx-0" />
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link
                to="/projects"
                className="btn-ice-secondary px-5 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-1"
              >
                <span>View All Projects</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {projectsData.map((project) => (
              <motion.div key={project.id} variants={itemVariants} className="h-full">
                <ProjectCard project={project} ctaLabel="Explore Details" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION SECTION */}
        <section>
          <motion.div
            variants={itemVariants}
            className="ice-card w-full rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden"
          >
            <div
              className="absolute -top-24 -right-24 w-64 h-64 bg-ice-accent/10 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-24 w-64 h-64 bg-ice-accent/10 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-ice-text z-10 relative">
              {homeContent.ctaHeading}
            </h2>
            <p className="text-base sm:text-lg text-ice-text-muted font-light max-w-xl mx-auto z-10 relative">
              {homeContent.ctaDescription}
            </p>
            <div className="pt-2 z-10 relative">
              <Link
                to="/contact"
                className="btn-ice-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold"
              >
                <span>Get in Touch</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </section>
      </div>
    </motion.div>
  );
}
