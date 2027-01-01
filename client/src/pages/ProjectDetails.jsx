import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Github } from "../components/Icons";
import { projectsData } from "../data/portfolioData";
import ProjectHeroCarousel from "../components/project/ProjectHeroCarousel";
import ProjectCaseStudy from "../components/project/ProjectCaseStudy";
import ProjectFeatures from "../components/project/ProjectFeatures";
import ProjectTechStack from "../components/project/ProjectTechStack";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="w-full min-h-[calc(100vh-16rem)] flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="font-display font-bold text-2xl mb-3 text-rose-600 dark:text-rose-400">
          Project Not Found
        </h1>
        <p className="text-ice-text-muted mb-6 text-sm sm:text-base">
          The project you are looking for does not exist.
        </p>
        <Link
          to="/projects"
          className="btn-ice-primary px-5 py-2.5 rounded-xl text-sm font-semibold"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full min-h-screen text-ice-text transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ice-text-muted hover:text-ice-accent transition-colors group"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to All Projects</span>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <aside
            aria-label="Other projects"
            className="w-full lg:w-[260px] lg:shrink-0 lg:sticky lg:top-20 z-20"
          >
            <div className="ice-card p-4 rounded-2xl space-y-3">
              <h2 className="hidden lg:block font-display font-bold text-ice-text uppercase tracking-wider text-xs pb-2 border-b border-ice-border">
                Projects
              </h2>

              <div className="flex flex-row overflow-x-auto gap-3 py-1 scrollbar-none lg:flex-col lg:overflow-x-visible lg:py-0">
                {projectsData.map((proj) => {
                  const isActive = proj.id === id;
                  return (
                    <Link
                      key={proj.id}
                      to={`/projects/${proj.id}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 min-w-[200px] lg:min-w-0 shrink-0 ${
                        isActive
                          ? "border-ice-accent bg-ice-accent-soft text-ice-accent font-semibold"
                          : "border-ice-border bg-ice-surface-muted/70 hover:border-ice-accent text-ice-text"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${proj.gradient} text-sky-50 font-extrabold flex items-center justify-center text-xs shrink-0`}
                      >
                        {proj.initials}
                      </div>
                      <div className="text-left leading-tight truncate">
                        <span className="block text-sm font-semibold truncate">
                          {proj.title}
                        </span>
                        <span className="block text-[11px] text-ice-text-muted truncate font-normal">
                          {proj.subtitle}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 w-full min-w-0 space-y-12">
            {/* Hero Preview + Title + Direct Links */}
            <div className="space-y-6">
              <ProjectHeroCarousel project={project} />

              <div className="space-y-4">
                <h1 className="font-display font-black text-3xl sm:text-4xl text-ice-text leading-tight">
                  {project.title}{" "}
                  <span className="text-ice-text-muted font-medium text-xl sm:text-2xl">
                    — {project.subtitle}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-ice-text-muted leading-relaxed font-light">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ice-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ice-secondary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    <Github size={16} />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Overview */}
            <section className="space-y-3 pt-6 border-t border-ice-border">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ice-text">
                Project Overview
              </h2>
              <div className="h-1 bg-ice-accent w-12 rounded-full" />
              <p className="text-ice-text-muted leading-relaxed font-light pt-1">
                {project.description}
              </p>
            </section>

            <ProjectCaseStudy caseStudy={project.caseStudy} />
            <ProjectFeatures features={project.features} />
            <ProjectTechStack techCategories={project.techCategories} />

            <div className="pt-8 border-t border-ice-border flex justify-center">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ice-accent hover:underline group"
              >
                <ArrowLeft
                  size={16}
                  aria-hidden="true"
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
                <span>Return to all projects</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
