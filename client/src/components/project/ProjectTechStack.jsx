import React from "react";
import { techBadgeStyles } from "../../data/portfolioData";

export default function ProjectTechStack({ techCategories = {} }) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-ice-text">
          Architecture &amp; Tech Stack
        </h2>
        <div className="h-1 bg-ice-accent w-12 rounded-full" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {Object.entries(techCategories).map(([category, items]) => (
          <div key={category} className="ice-card p-5 rounded-2xl">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ice-text-muted mb-3.5 pb-2 border-b border-ice-border">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold border ${techBadgeStyles(tech)}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
