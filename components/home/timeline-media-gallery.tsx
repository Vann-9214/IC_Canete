"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { TimelineMedia } from "@/lib/types";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

interface TimelineMediaGalleryProps {
  media: TimelineMedia[];
  entryTitle: string;
}

export function TimelineMediaGallery({
  media,
  entryTitle,
}: TimelineMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isOpen = activeIndex !== null;
  const count = media.length;

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + count) % count
    );
  }, [count]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % count));
  }, [count]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
      } else if (e.key === "ArrowLeft" && count > 1) {
        showPrev();
      } else if (e.key === "ArrowRight" && count > 1) {
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, count, close, showPrev, showNext]);

  if (count === 0) {
    return null;
  }

  const gridClass =
    count === 1
      ? "grid-cols-1 max-w-xs"
      : count === 2
        ? "grid-cols-2 max-w-md"
        : "grid-cols-2 sm:grid-cols-3";

  const activeItem = activeIndex !== null ? media[activeIndex] : null;

  return (
    <div className="mt-3.5">
      <div className={`grid ${gridClass} gap-2.5`}>
        {media.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${item.caption || item.alt || `${entryTitle} photo ${idx + 1}`}`}
            className="group/thumb relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border-subtle bg-muted text-left transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
          >
            <ImageWithFallback
              src={item.src}
              alt={item.alt}
              className="h-full w-full object-cover object-top transition-transform duration-200 ease-out group-hover/thumb:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
            />
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption || activeItem.alt || entryTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-sans text-sm font-medium text-text-primary">
                  {entryTitle}
                </p>
                {count > 1 && (
                  <p className="font-mono text-xs text-text-muted tabular-nums">
                    {activeIndex + 1} / {count}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close image preview"
                className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-muted/60 p-3 sm:p-5 overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
              />

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex min-h-10 min-w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-text-primary shadow-sm transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex min-h-10 min-w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-text-primary shadow-sm transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {activeItem.caption && (
              <div className="border-t border-border-subtle px-4 py-3">
                <p className="font-mono text-xs text-text-secondary">
                  {activeItem.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
