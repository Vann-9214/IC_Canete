"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Award, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import type { Certificate } from "@/lib/types";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export interface CertificatesBrowserProps {
  certificates: Certificate[];
  initialCategory?: string;
  className?: string;
}

export function CertificatesBrowser({
  certificates,
  initialCategory,
  className = "",
}: CertificatesBrowserProps) {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categoryParam =
    searchParams?.get("category") ?? initialCategory ?? "";

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        certificates
          .map((c) => c.category?.trim())
          .filter((c): c is string => Boolean(c && c.length > 0))
      )
    );
  }, [certificates]);

  const selectedCategory = useMemo(() => {
    const trimmed = categoryParam.trim().toLowerCase();
    if (!trimmed) return null;
    return categories.find((cat) => cat.toLowerCase() === trimmed) ?? null;
  }, [categoryParam, categories]);

  const filteredCertificates = useMemo(() => {
    const byCategory = selectedCategory
      ? certificates.filter((c) => c.category === selectedCategory)
      : certificates;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCategory;

    return byCategory.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        (c.summary?.toLowerCase().includes(q) ?? false)
    );
  }, [certificates, selectedCategory, searchQuery]);

  const count = filteredCertificates.length;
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

  if (certificates.length === 0) {
    return (
      <div className={`space-y-8 ${className}`}>
        <div>
          <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-balance text-text-primary mb-3">
            All Certificates
          </h1>
          <p className="font-sans text-base md:text-lg leading-relaxed text-pretty text-text-secondary max-w-[68ch]">
            Verified certificates, competition distinctions, internships, and technical training credentials.
          </p>
        </div>
        <div className="bg-surface border border-border-subtle rounded-2xl p-12 text-center shadow-card">
          <p className="font-sans text-lg font-medium text-text-primary mb-2">
            Certificates coming soon
          </p>
          <p className="font-sans text-sm text-text-secondary max-w-md mx-auto">
            Check back later as new credentials and recognitions are added.
          </p>
        </div>
      </div>
    );
  }

  const activeCert =
    isOpen && activeIndex !== null ? filteredCertificates[activeIndex] : null;

  return (
    <div className={`space-y-10 ${className}`}>
      {selectedCategory ? (
        <div className="space-y-3 border-b border-border-subtle pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted border border-border-subtle px-3 py-1 text-xs font-mono font-medium text-text-secondary">
              <Award size={13} aria-hidden="true" />
              <span>{selectedCategory}</span>
            </span>
            <span className="font-mono text-xs text-text-muted tabular-nums">
              {count} {count === 1 ? "certificate" : "certificates"}
            </span>
          </div>
          <h1 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-balance text-text-primary">
            {selectedCategory} Certificates
          </h1>
        </div>
      ) : (
        <section aria-labelledby="certificates-hero-heading" className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent-primary">
              Credentials &amp; Recognition
            </span>
            <span className="inline-flex items-center rounded-full bg-muted border border-border-subtle px-2.5 py-0.5 font-mono text-xs text-text-muted tabular-nums">
              {certificates.length}{" "}
              {certificates.length === 1 ? "certificate" : "certificates"} ·{" "}
              {categories.length}{" "}
              {categories.length === 1 ? "category" : "categories"}
            </span>
          </div>
          <h1
            id="certificates-hero-heading"
            className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-balance text-text-primary"
          >
            All Certificates
          </h1>
          <p className="font-sans text-base md:text-lg leading-relaxed text-pretty text-text-secondary max-w-[68ch]">
            A complete archive of my competition distinctions, internship completions, cloud workshops, and student leadership recognitions. Click any certificate to inspect it in full resolution.
          </p>
          <p className="font-sans text-sm md:text-base leading-relaxed text-pretty text-text-muted max-w-[68ch]">
            Use the category tabs in the navigation bar above or search below to filter by issuer, topic, or credential.
          </p>
        </section>
      )}

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setActiveIndex(null);
          }}
          placeholder="Search by title, issuer, or topic..."
          aria-label="Search certificates"
          className="w-full rounded-[10px] bg-surface border border-border-subtle pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-focus-ring transition-[border-color,box-shadow]"
        />
      </div>

      {/* Certificates Grid */}
      {filteredCertificates.length === 0 ? (
        <div className="rounded-2xl bg-surface border border-border-subtle p-10 text-center shadow-card">
          <p className="font-sans text-base font-medium text-text-primary mb-1">
            No matching certificates
          </p>
          <p className="font-sans text-sm text-text-secondary">
            Try clearing your search or switching categories above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCertificates.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View certificate: ${cert.title}`}
              className="group flex flex-col overflow-hidden text-left rounded-2xl bg-surface border border-border-subtle shadow-card hover:border-border-strong hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring cursor-pointer motion-reduce:transition-none motion-reduce:transform-none"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted border-b border-border-subtle relative">
                <ImageWithFallback
                  src={cert.imageSrc}
                  alt={cert.imageAlt}
                  className="w-full h-full object-contain bg-muted/60 p-2 transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted border border-border-subtle px-2.5 py-0.5 text-[11px] font-mono font-medium text-text-secondary">
                      <Award size={12} aria-hidden="true" />
                      <span>{cert.category}</span>
                    </span>
                    <span className="font-mono text-xs text-text-muted tabular-nums">
                      {cert.date}
                    </span>
                  </div>

                  <h2 className="font-sans text-lg font-semibold text-text-primary text-balance group-hover:text-accent-primary transition-colors motion-reduce:transition-none">
                    {cert.title}
                  </h2>
                  <p className="font-sans text-sm font-medium text-text-secondary">
                    {cert.issuer}
                  </p>
                  {cert.summary && (
                    <p className="font-sans text-sm leading-relaxed text-text-muted">
                      {cert.summary}
                    </p>
                  )}
                </div>

                <span className="font-mono text-xs text-accent-primary pt-1">
                  Click to inspect full certificate →
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Accessible Lightbox */}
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
                className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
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
    </div>
  );
}
