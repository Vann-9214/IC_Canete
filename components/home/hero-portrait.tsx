"use client";

import React, { useState } from "react";
import { User } from "lucide-react";

export interface HeroPortraitProps {
  src?: string;
  alt: string;
  hasPortraitFile: boolean;
  className?: string;
}

/**
 * Framed Hero portrait with automatic fallback to a clean, text-free
 * placeholder when no photo is configured or when image loading fails.
 */
export function HeroPortrait({
  src,
  alt,
  hasPortraitFile,
  className = "",
}: HeroPortraitProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const trimmedSrc = src?.trim() || "";
  const showImage =
    hasPortraitFile && trimmedSrc.length > 0 && failedSrc !== trimmedSrc;

  return (
    <div
      className={`w-full max-w-[200px] sm:max-w-[220px] md:max-w-[280px] lg:max-w-[300px] rounded-[20px] bg-surface border border-border-subtle p-3 shadow-card ${className}`}
    >
      <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-muted relative outline-1 -outline-offset-1 outline-image-outline">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={trimmedSrc}
            alt={alt}
            onError={() => setFailedSrc(trimmedSrc)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full flex items-center justify-center bg-muted [background-image:linear-gradient(to_right,var(--border-subtle)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-subtle)_1px,transparent_1px)] [background-size:24px_24px]"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-surface border border-border-strong shadow-card flex items-center justify-center text-text-muted">
              <User
                size={40}
                strokeWidth={1.5}
                aria-hidden="true"
                className="md:w-12 md:h-12"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
