import React from "react";
import { Target, UserCheck, Wrench, Database } from "lucide-react";

const SECTIONS = [
  { key: "problem", label: "Problem", icon: Target },
  { key: "role", label: "My Role", icon: UserCheck },
  { key: "challengeAndSolution", label: "Challenge & Solution", icon: Wrench },
  { key: "databaseDesign", label: "Database Design", icon: Database },
];

export default function ProjectCaseStudy({ caseStudy = {} }) {
  const populated = SECTIONS.filter(({ key }) => {
    const value = caseStudy[key];
    return typeof value === "string" && value.trim().length > 0;
  });

  if (populated.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-ice-text">
          Case Study
        </h2>
        <div className="h-1 bg-ice-accent w-12 rounded-full" />
      </div>

      <div className="grid gap-5">
        {populated.map(({ key, label, icon: Icon }) => (
          <div key={key} className="ice-card p-5 rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Icon
                size={17}
                className="text-ice-accent"
                aria-hidden="true"
              />
              <h3 className="font-display font-bold text-sm sm:text-base text-ice-text">
                {label}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-ice-text-muted leading-relaxed">
              {caseStudy[key]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
