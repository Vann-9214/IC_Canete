"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Certificate } from "@/lib/types";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

interface CertificatesShowcaseProps {
  certificates: Certificate[];
}

export function CertificatesShowcase({
  certificates,
}: CertificatesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleCertificates = certificates.slice(0, 4);
  const count = visibleCertificates.length;
  const isOpen = activeIndex !== null && activeIndex < count;

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || count === 0 ? null : (prev - 1 + count) % count
    );
  }, [count]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || count === 0 ? null : (prev + 1) % count
    );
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

  // Hide entire section gracefully if no certificates exist
  if (certificates.length === 0) {
    return null;
  }

  const activeCert =
    isOpen && activeIndex !== null ? visibleCertificates[activeIndex] : null;

  const headerAction = (
    <Link
      href="/certificates"
      className="inline-flex items-center gap-1.5 text-sm font-mono font-medium text-accent-primary hover:text-accent-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded"
    >
      <span>See all certificates</span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );

  return (
    <SectionWrapper
      id="certificates"
      index="04"
      title="Certificates & Credentials"
      action={headerAction}
    >
      {/* Compact 2-column certificate preview cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleCertificates.map((cert, idx) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View certificate: ${cert.title}`}
            className="group flex flex-col sm:flex-row gap-4 text-left rounded-2xl bg-surface border border-border-subtle p-4 shadow-card hover:border-border-strong hover:bg-surface-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring cursor-pointer motion-reduce:transition-none"
          >
            <div className="w-full sm:w-36 md:w-40 shrink-0 aspect-[4/3] rounded-xl overflow-hidden bg-muted border border-border-subtle relative">
              <ImageWithFallback
                src={cert.imageSrc}
                alt={cert.imageAlt}
                className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
              />
            </div>

            <div className="flex flex-col flex-1 min-w-0 justify-between gap-2">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted border border-border-subtle px-2.5 py-0.5 text-[11px] font-mono font-medium text-text-secondary">
                    <Award size={12} aria-hidden="true" />
                    <span>{cert.category}</span>
                  </span>
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-sans text-base font-semibold text-text-primary text-balance group-hover:text-accent-primary transition-colors motion-reduce:transition-none">
                  {cert.title}
                </h3>
                <p className="font-sans text-xs font-medium text-text-secondary">
                  {cert.issuer}
                </p>
                {cert.summary && (
                  <p className="font-sans text-xs leading-relaxed text-text-muted line-clamp-2">
                    {cert.summary}
                  </p>
                )}
              </div>

              <span className="font-mono text-[11px] text-accent-primary">
                View certificate →
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Click-to-Enlarge Lightbox */}
      {activeCert && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-sans text-sm font-semibold text-text-primary">
                  {activeCert.title}
                </p>
                <p className="font-mono text-xs text-text-muted tabular-nums">
                  {activeCert.issuer} · {activeCert.date}
                  {count > 1 ? ` · ${activeIndex + 1} / ${count}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close certificate preview"
                className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring cursor-pointer motion-reduce:transition-none"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-muted/60 p-3 sm:p-5 overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeCert.imageSrc}
                alt={activeCert.imageAlt}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
              />

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous certificate"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex min-h-10 min-w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-text-primary shadow-sm transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring cursor-pointer motion-reduce:transition-none"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next certificate"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex min-h-10 min-w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-text-primary shadow-sm transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring cursor-pointer motion-reduce:transition-none"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {activeCert.summary && (
              <div className="border-t border-border-subtle px-4 py-3">
                <p className="font-sans text-xs text-text-secondary leading-relaxed">
                  {activeCert.summary}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
