import React from "react";
import type { TimelineEntry } from "@/lib/types";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { TimelineBadge } from "@/components/ui/timeline-badge";
import { TimelineMediaGallery } from "@/components/home/timeline-media-gallery";

interface AboutTimelineProps {
  aboutMe: string[];
  timeline: TimelineEntry[];
}

function formatTimelineDate(startDate: string, endDate?: string | null): string {
  const trimmedEnd = endDate?.trim();
  if (!trimmedEnd) {
    return `${startDate} — Ongoing`;
  }
  if (trimmedEnd === startDate.trim()) {
    return startDate;
  }
  return `${startDate} — ${trimmedEnd}`;
}

export function AboutTimeline({ aboutMe, timeline }: AboutTimelineProps) {
  const hasAbout = aboutMe.length > 0;
  const hasTimeline = timeline.length > 0;

  // If both are empty, section is completely hidden (FR-007)
  if (!hasAbout && !hasTimeline) {
    return null;
  }

  const renderTimelineRail = () => (
    <div className="border-l-2 border-border-subtle pl-6 space-y-8 relative">
      {timeline.map((entry) => {
        const dateLabel = formatTimelineDate(entry.startDate, entry.endDate);
        const isFeatured = Boolean(entry.featured);

        return (
          <div key={entry.id} className="relative group">
            {/* Timeline Rail Bullet Node */}
            <div
              className={`w-3 h-3 rounded-full border-2 border-accent-primary absolute -left-[31px] top-1.5 transition-transform group-hover:scale-125 motion-reduce:transition-none motion-reduce:transform-none ${
                isFeatured ? "bg-accent-primary" : "bg-surface"
              }`}
              aria-hidden="true"
            />
            <div
              className={
                isFeatured
                  ? "rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs"
                  : ""
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <TimelineBadge type={entry.type} />
                  {isFeatured && (
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-mono font-medium bg-muted text-text-secondary border border-border-subtle">
                      Highlight
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  {dateLabel}
                </span>
              </div>
              <h3 className="font-sans text-lg font-semibold text-text-primary text-balance">
                {entry.title}
              </h3>
              <p className="font-sans text-sm font-medium text-text-secondary">
                {entry.place}
              </p>
              {entry.description && (
                <p className="font-sans text-sm leading-normal text-pretty text-text-secondary mt-1.5">
                  {entry.description}
                </p>
              )}
              {entry.media && entry.media.length > 0 && (
                <TimelineMediaGallery
                  media={entry.media}
                  entryTitle={entry.title}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderAboutNarrative = (className = "") => (
    <div className={`space-y-4 max-w-[68ch] ${className}`}>
      {aboutMe.map((paragraph, idx) => (
        <p
          key={idx}
          className="font-sans text-base leading-relaxed text-pretty text-text-secondary"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );

  return (
    <SectionWrapper id="about" index="01" title="About Me & Journey">
      {hasAbout && hasTimeline && (
        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5">{renderAboutNarrative()}</div>
          <div className="lg:col-span-7">{renderTimelineRail()}</div>
        </div>
      )}

      {hasAbout && !hasTimeline && <div>{renderAboutNarrative()}</div>}

      {!hasAbout && hasTimeline && (
        <div className="max-w-3xl">{renderTimelineRail()}</div>
      )}
    </SectionWrapper>
  );
}
