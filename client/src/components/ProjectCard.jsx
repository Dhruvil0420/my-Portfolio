import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Github } from "./Icons";
import ScreenshotImage from "./ScreenshotImage";
import { techBadgeStyles } from "../data/portfolioData";

export default function ProjectCard({ project, ctaLabel = "Explore Details" }) {
  const flatTech = Object.values(project.techCategories).flat();
  const keyFeatures = (project.keyFeatures || []).slice(0, 5);

  return (
    <article className="ice-card group flex flex-col h-full rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300">
      {/* Uncropped preview frame so wide screenshots remain fully visible */}
      <div className="aspect-[16/9] w-full overflow-hidden relative bg-ice-surface-muted border-b border-ice-border flex items-center justify-center p-2">
        <ScreenshotImage
          src={project.screenshots[0]?.url}
          alt={`${project.title} — ${project.subtitle} preview`}
          title={project.title}
          subtitle={project.subtitle}
          initials={project.initials}
          gradient={project.gradient}
          className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02] select-none"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-xl text-ice-text group-hover:text-ice-accent transition-colors">
            {project.title}
          </h3>
          <span className="shrink-0 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider bg-ice-accent-soft text-ice-accent border border-ice-border">
            {project.category}
          </span>
        </div>

        <p className="text-sm text-ice-text-muted leading-relaxed mb-4">
          {project.tagline}
        </p>

        {keyFeatures.length > 0 && (
          <ul className="space-y-1.5 mb-5 flex-grow" aria-label={`${project.title} key features`}>
            {keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-ice-text-muted"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ice-accent-soft text-ice-accent">
                  <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 mb-5">
          {flatTech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className={`px-2.5 py-0.5 rounded-lg text-[10px] font-semibold border ${techBadgeStyles(tech)}`}
            >
              {tech}
            </span>
          ))}
          {flatTech.length > 4 && (
            <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-medium bg-ice-surface-muted text-ice-text-muted border border-ice-border">
              +{flatTech.length - 4} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-ice-border mt-auto">
          <Link
            to={`/projects/${project.id}`}
            className="text-sm font-semibold text-ice-accent hover:underline flex items-center gap-1 group/btn"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="group-hover/btn:translate-x-0.5 transition-transform"
            />
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ice-text-muted hover:text-ice-accent transition-colors"
              aria-label={`${project.title} source code on GitHub`}
              title="GitHub Source"
            >
              <Github size={17} />
            </a>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ice-text-muted hover:text-ice-accent transition-colors"
              aria-label={`${project.title} live demo`}
              title="Live Demo"
            >
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
