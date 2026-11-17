import React from "react";
import type { ProjectsIntro } from "@/lib/types";
import { CategoryBadge } from "@/components/ui/category-badge";

export interface ProjectsHeroProps {
  intro: ProjectsIntro;
  totalProjects?: number;
  domainCount?: number;
  className?: string;
}

export function ProjectsHero({
  intro,
  totalProjects = 0,
  domainCount = 0,
  className = "",
}: ProjectsHeroProps) {
  const eyebrow = intro.eyebrow?.trim() || "Project Archive";
  const headline = intro.headline?.trim() || "All Projects";
  const hasExplanation =
    typeof intro.explanation === "string" && intro.explanation.trim().length > 0;
  const hasSecondaryDetails =
    typeof intro.secondaryDetails === "string" &&
    intro.secondaryDetails.trim().length > 0;
  const focusAreas = Array.isArray(intro.focusAreas) ? intro.focusAreas : [];

  return (
    <section aria-labelledby="projects-hero-heading" className={`space-y-6 ${className}`}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent-primary">
            {eyebrow}
          </span>
          {totalProjects > 0 && (
            <span className="inline-flex items-center rounded-full bg-muted border border-border-subtle px-2.5 py-0.5 font-mono text-xs text-text-muted tabular-nums">
              {totalProjects} {totalProjects === 1 ? "build" : "builds"} · {domainCount}{" "}
              {domainCount === 1 ? "domain" : "domains"}
            </span>
          )}
        </div>

        <h1
          id="projects-hero-heading"
          className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-balance text-text-primary"
        >
          {headline}
        </h1>

        {hasExplanation && (
          <p className="font-sans text-base md:text-lg leading-relaxed text-pretty text-text-secondary max-w-[68ch]">
            {intro.explanation}
          </p>
        )}

        {hasSecondaryDetails && (
          <p className="font-sans text-sm md:text-base leading-relaxed text-pretty text-text-muted max-w-[68ch]">
            {intro.secondaryDetails}
          </p>
        )}
      </div>

      {focusAreas.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl bg-surface border border-border-subtle p-5 shadow-card">
          {focusAreas.map((area) => (
            <div key={area.label} className="space-y-2">
              <CategoryBadge category={area.label} />
              <p className="font-sans text-sm leading-normal text-pretty text-text-secondary">
                {area.summary}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
