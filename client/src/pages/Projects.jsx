import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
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
            My <span className="text-ice-accent">Projects</span>
          </h1>
          <p className="text-ice-text-muted text-base sm:text-lg max-w-xl mx-auto">
            Full-stack MERN applications featuring authentication, payments, file uploads, and admin dashboards.
          </p>
          <div className="h-1.5 w-16 bg-ice-accent mx-auto rounded-full" />
        </motion.div>

        {/* PROJECTS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project) => (
            <motion.div key={project.id} variants={itemVariants} className="h-full">
              <ProjectCard project={project} ctaLabel="Explore Case Study" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
