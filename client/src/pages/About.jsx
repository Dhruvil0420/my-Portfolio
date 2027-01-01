import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, Database, Terminal, MapPin } from "lucide-react";
import { aboutContent, education } from "../data/portfolioData";

const FACT_ICONS = {
  Terminal,
  MapPin,
  Database,
};

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full min-h-screen text-ice-text transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* HEADER */}
        <motion.div variants={itemVariants} className="text-center space-y-4 mb-14">
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-ice-text">
            About <span className="text-ice-accent">Me</span>
          </h1>
          <p className="text-ice-text-muted text-base sm:text-lg max-w-xl mx-auto">
            {aboutContent.subtitle}
          </p>
          <div className="h-1.5 w-16 bg-ice-accent mx-auto rounded-full" />
        </motion.div>

        {/* BIO */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <motion.div variants={itemVariants} className="md:col-span-2 space-y-5">
              <h2 className="font-display font-bold text-2xl text-ice-text">
                Who I Am
              </h2>
              <div className="space-y-4 text-ice-text-muted leading-relaxed font-light">
                {aboutContent.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Quick Facts */}
            <motion.aside
              variants={itemVariants}
              className="ice-card space-y-4 p-6 rounded-2xl"
            >
              <h3 className="font-display font-bold text-lg text-ice-text pb-3 border-b border-ice-border">
                Quick Facts
              </h3>
              <div className="space-y-4 pt-1">
                {aboutContent.quickFacts.map((fact) => {
                  const Icon = FACT_ICONS[fact.icon] || Terminal;
                  return (
                    <div key={fact.label} className="flex items-start gap-3 text-sm">
                      <Icon
                        size={18}
                        className="text-ice-accent mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block font-semibold text-ice-text">
                          {fact.label}
                        </span>
                        <span className="text-ice-text-muted">{fact.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.aside>
          </div>
        </section>

        {/* EDUCATION */}
        <section>
          <motion.div variants={itemVariants} className="space-y-3 mb-8">
            <h2 className="font-display font-bold text-2xl text-ice-text">
              Education
            </h2>
            <div className="h-1 bg-ice-accent w-12 rounded-full" />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="relative pl-6 border-l-2 border-ice-border space-y-6"
          >
            <div className="relative">
              <div className="absolute -left-[33px] top-1 bg-ice-accent text-ice-accent-fg rounded-full p-1.5 shadow-md border-4 border-ice-bg">
                <GraduationCap size={16} aria-hidden="true" />
              </div>

              <div className="ice-card p-6 rounded-2xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-ice-text">
                    {education.degree}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-ice-text-muted bg-ice-surface-muted border border-ice-border px-2.5 py-1 rounded-full w-fit">
                    <Calendar size={12} aria-hidden="true" />
                    <span>{education.timeline}</span>
                  </div>
                </div>

                <h4 className="font-display font-semibold text-ice-accent text-sm sm:text-base">
                  {education.institution}
                </h4>

                <div className="flex items-center gap-2 pt-1 text-sm text-ice-text-muted">
                  <Award
                    size={16}
                    className="text-ice-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-medium">CGPA:</span>
                  <span className="font-bold text-ice-text">
                    {education.cgpa} / {education.cgpaScale}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </motion.div>
  );
}
