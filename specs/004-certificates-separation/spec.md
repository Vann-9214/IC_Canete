# Feature Specification: Separate Certificates Showcase & IRL-Only Journey Timeline

**Feature Branch**: `004-certificates-separation`  
**Created**: 2026-12-30  
**Status**: Approved — Option B (Standalone `04 / Certificates` Section)  

## Problem & Motivation

Currently, `content/timeline.json` mixes real-life career/event milestones (with IRL photos) together with scanned certificates and virtual-only participation certificates (such as the AWS Cloud Club meetup). This makes the Journey timeline visually repetitive and cluttered with document scans instead of storytelling moments.

## Goals

1. **Keep the Journey Timeline strictly IRL & story-driven**:
   - Remove all certificate image scans from `timeline.json` entries.
   - Remove certificate-only virtual entries with no IRL photos (e.g., AWS Cloud Club virtual meetup) from `timeline.json`.
   - Attach only authentic IRL event/workplace photos to timeline entries (including the new Innodata OJT intern team office photo).
2. **Create a dedicated, repo-driven Certificates showcase (`content/certificates.json`)**:
   - Store all certificates (GCash ImaGnation 2026, Innodata InnoStart 240h, AWS Cloud Club CIT-U, ICpEP.SE CIT-U) in a clean structured JSON file decoupled from UI styling (Constitution Principle II).
   - Present certificates in a compact, scannable grid/list separate from the Journey timeline, with click-to-view full-resolution lightbox preview and keyboard/screen-reader accessibility (Constitution Principle IV).
   - Degrade gracefully if `content/certificates.json` is empty or an image is missing (Constitution Principle V).

## Functional Requirements

- **FR-001 (IRL-Only Timeline):** `content/timeline.json` MUST contain only milestone entries representing real experiences (GCash ImaGnation 2026, Innodata InnoStart Internship, ICpEP.SE CIT-U Committee, CIT-U B.S. Computer Engineering). Attached `media` MUST only include IRL event/workplace photos—never certificate scans.
- **FR-002 (Innodata IRL Photo):** Optimize and add the Innodata OJT team office photo (`public/images/achievements/innodata-ojt-team.jpg`) to the Innodata timeline entry.
- **FR-003 (Structured Certificates Data):** Introduce `content/certificates.json` validated via Zod (`certificateSchema`) and loaded via `getCertificates()` in `lib/content.ts`, with fields: `id`, `title`, `issuer`, `date`, `category` (e.g. `Competition`, `Internship`, `Cloud`, `Leadership`), `summary`, `imageSrc`, `imageAlt`, `order`.
- **FR-004 (Dedicated Certificates UI):** Render certificates separately from the timeline rail as compact, scannable cards/rows with issuer, date, category badge, and click-to-enlarge preview modal (reusing or sharing accessible lightbox controls).
- **FR-005 (Graceful Empty State):** If `content/certificates.json` is missing or empty, hide the certificates block cleanly without errors or empty headings.
- **FR-006 (Theme & Accessibility):** All new UI MUST use semantic Tailwind design tokens (`bg-surface`, `border-border-subtle`, `text-text-primary`, etc.), pass WCAG 2.1 AA in both light and dark OS themes, and honor `prefers-reduced-motion`.

## Approved Decision

- **Placement on Home Page (Option B):** Dedicated standalone `04 / Certificates` Home section right after `03 / Tech Stack` (shifting `Contact Me` to `05`), with category filter chips (`All` + dynamic categories) so it scales cleanly as more certificates are added, plus a `Certificates` link in the Home navbar and a MINOR constitution amendment (`v1.1.0`).
