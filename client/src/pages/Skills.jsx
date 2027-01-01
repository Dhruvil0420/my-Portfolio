import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Server, Settings, Cpu, Layers } from "lucide-react";
import { skillsData } from "../data/portfolioData";

const CATEGORY_ICONS = {
  Code,
  Layers,
  Server,
  Database,
  Settings,
  Cpu,
};

export default function Skills() {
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

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full min-h-screen text-ice-text transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* HEADER */}
        <motion.div variants={itemVariants} className="text-center space-y-4 mb-14">
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-ice-text">
            Skills &amp; <span className="text-ice-accent">Expertise</span>
          </h1>
          <p className="text-ice-text-muted text-base sm:text-lg max-w-xl mx-auto">
            Languages, frameworks, databases, tools, and core CS concepts I work with.
          </p>
          <div className="h-1.5 w-16 bg-ice-accent mx-auto rounded-full" />
        </motion.div>

        {/* SKILL CHIPS GROUPED BY CATEGORY */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillsData.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code;
            return (
              <motion.section
                key={category.title}
                variants={itemVariants}
                className="ice-card p-6 rounded-2xl hover:border-ice-accent transition-colors"
              >
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-ice-border">
                  <div className="p-2.5 rounded-xl bg-ice-accent-soft text-ice-accent">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-ice-text">
                    {category.title}
                  </h2>
                </div>

                <ul className="flex flex-wrap gap-2.5" aria-label={category.title}>
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="px-3.5 py-2 rounded-xl text-sm font-medium bg-ice-surface-muted text-ice-text border border-ice-border hover:border-ice-accent hover:text-ice-accent transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.section>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
