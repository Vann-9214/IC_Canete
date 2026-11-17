"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { CategoryWithProjects, ProjectsIntro } from "@/lib/types";
import { CategoryBadge } from "@/components/ui/category-badge";
import { ProjectsHero } from "./projects-hero";
import { ProjectCard } from "./project-card";

export interface ProjectsBrowserProps {
  intro: ProjectsIntro;
  categories: CategoryWithProjects[];
  initialCategory?: string;
  className?: string;
}

export function ProjectsBrowser({
  intro,
  categories,
  initialCategory,
  className = "",
}: ProjectsBrowserProps) {
  const searchParams = useSearchParams();

  const categoryParam = searchParams?.get("category") ?? initialCategory ?? "";

  const selectedCategoryData = useMemo(() => {
    const trimmed = categoryParam.trim().toLowerCase();
    if (!trimmed || categories.length === 0) {
      return null;
    }
    return (
      categories.find((c) => c.category.toLowerCase() === trimmed) ?? null
    );
  }, [categoryParam, categories]);

  // Zero projects overall empty state
  if (categories.length === 0) {
    return (
      <div className={`space-y-8 ${className}`}>
        <div>
          <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-balance text-text-primary mb-3">
            {intro.headline || "All Projects"}
          </h1>
          {intro.explanation && (
            <p className="font-sans text-base md:text-lg leading-relaxed text-pretty text-text-secondary max-w-[68ch]">
              {intro.explanation}
            </p>
          )}
        </div>
        <div className="bg-surface border border-border-subtle rounded-2xl p-12 text-center shadow-card">
          <p className="font-sans text-lg font-medium text-text-primary mb-2">
            Projects coming soon
          </p>
          <p className="font-sans text-sm text-text-secondary max-w-md mx-auto">
            Check back later as new projects across Software, Hardware, and Game Dev are added.
          </p>
        </div>
      </div>
    );
  }

  // Focused category view (no hero spotlight card)
  if (selectedCategoryData) {
    const projectCount = selectedCategoryData.projects.length;
    return (
      <div className={`space-y-10 ${className}`}>
        <div className="space-y-3 border-b border-border-subtle pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryBadge category={selectedCategoryData.category} />
            <span className="font-mono text-xs text-text-muted tabular-nums">
              {projectCount} {projectCount === 1 ? "project" : "projects"}
            </span>
          </div>
          <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-balance text-text-primary">
            {selectedCategoryData.category} Projects
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedCategoryData.projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              fromCategory={selectedCategoryData.category}
            />
          ))}
        </div>
      </div>
    );
  }

  // Projects overview tab: Editorial Hero + one highlighted flagship card per populated category
  const totalProjects = categories.reduce(
    (sum, group) => sum + group.projects.length,
    0
  );
  const flagshipCards = categories.map((c) => c.bestProject);

  return (
    <div className={`space-y-12 ${className}`}>
      <ProjectsHero
        intro={intro}
        totalProjects={totalProjects}
        domainCount={categories.length}
      />

      <section aria-labelledby="highlighted-projects-heading" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
          <h2
            id="highlighted-projects-heading"
            className="font-sans text-xl md:text-2xl font-semibold tracking-tight text-text-primary"
          >
            Highlighted Projects
          </h2>
          <span className="font-mono text-xs text-text-muted tabular-nums">
            {flagshipCards.length}{" "}
            {flagshipCards.length === 1 ? "domain" : "domains"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flagshipCards.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
