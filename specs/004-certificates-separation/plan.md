# Implementation Plan: Separate Certificates Showcase & IRL-Only Journey Timeline

**Branch**: `004-certificates-separation` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Separate official certificates from the `About Me & Journey` timeline by introducing a dedicated `content/certificates.json` data source and UI showcase, removing certificate scans and virtual-only entries (AWS Cloud Club) from `content/timeline.json`, and adding Ivan's IRL Innodata OJT office team photo to the Innodata internship timeline entry.

## Technical Context

- **Framework**: Next.js 16.4.6 (App Router), React 19.3.0, TypeScript 5
- **Styling**: Tailwind CSS v4 semantic tokens (`app/globals.css`)
- **Validation & Loading**: Zod schemas in `lib/validations/content.ts`, fs loaders in `lib/content.ts`
- **Testing**: Vitest + React Testing Library (`npm run test`), `npm run lint`, `npx tsc --noEmit`, `npm run build`

## Proposed Architecture & File Scope

```text
public/images/achievements/
└── innodata-ojt-team.jpg                 # New optimized IRL Innodata OJT squad photo

content/
├── timeline.json                         # IRL-only milestones + IRL photos (remove cert scans & AWS entry)
└── certificates.json                     # Dedicated repo-driven list of all 4 certificates

lib/
├── types.ts                              # Add Certificate interface
├── validations/content.ts                # Add certificateSchema (Zod)
└── content.ts                            # Add getCertificates() sorted by order

components/home/
├── about-timeline.tsx                    # Keep Timeline clean; integrate or pair with Certificates block (per chosen option)
├── certificates-showcase.tsx             # Clean, compact Certificates grid/list with accessible click-to-enlarge lightbox
└── timeline-media-gallery.tsx            # Existing IRL photo strip + lightbox (unchanged or shared modal logic)

app/
└── page.tsx                              # Load getCertificates() and pass to Home layout

tests/
├── content.test.ts                       # Validate getCertificates(), disk asset checks, and IRL-only timeline assertions
└── components.test.tsx                   # Render & lightbox tests for CertificatesShowcase + empty-state test
```

## Implementation Steps

1. **Asset Optimization**: Optimize `C:\Users\Ivan\Downloads\a33434fa-e10d-4109-b254-196c8037a0f6.jpeg` into `public/images/achievements/innodata-ojt-team.jpg` (max 1400px, ~180 KB).
2. **Data Model & Validation**: Add `Certificate` type (`lib/types.ts`), `certificateSchema` (`lib/validations/content.ts`), and `getCertificates()` (`lib/content.ts`).
3. **Content Separation**:
   - Create `content/certificates.json` containing all 4 certificates (GCash ImaGnation 2026, Innodata InnoStart 240h, AWS Cloud Club CIT-U, ICpEP.SE CIT-U).
   - Clean up `content/timeline.json`:
     - GCash ImaGnation 2026 → 5 IRL event photos only (no certificate scan)
     - Innodata InnoStart Internship → new `innodata-ojt-team.jpg` IRL office photo (no certificate scan)
     - ICpEP.SE CIT-U → `icpep-citu-team.jpg` IRL team photo (no certificate scan)
     - CIT-U B.S. Computer Engineering → text-only ongoing school entry
     - Remove AWS Cloud Club from `timeline.json` (lives exclusively in `certificates.json`)
4. **Certificates UI Component**: Build `components/home/certificates-showcase.tsx` using existing design tokens (compact cards showing certificate thumbnail, title, issuer, date, category pill, and accessible click-to-enlarge modal) and wire it into `app/page.tsx` / `components/home/about-timeline.tsx` according to the approved placement option.
5. **Tests & Verification**: Update `tests/content.test.ts` and `tests/components.test.tsx`, then run `npm run test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

## Risks & Mitigations

- **Constitution Drift**: Adding a new top-level Home section conflicts with `.specify/memory/constitution.md` (`Site Structure`) unless explicitly amended. *Mitigation*: Present Option A (subsection/tab inside `About Me & Journey`) vs. Option B (standalone section + constitution amendment `v1.1.0`) for explicit user approval before editing code.
- **Image Orientation Mix**: The new Innodata photo is vertical (`3:4`) while GCash/ICpEP photos are landscape (`3:2`). *Mitigation*: Use `object-cover object-top` on thumbnail cards (so faces aren't cropped) and `object-contain` inside the lightbox so full photos display cleanly.
- **Lightbox Duplication**: Avoid duplicating heavy modal logic between `TimelineMediaGallery` and `CertificatesShowcase`—keep the lightbox lean or extract a tiny shared `MediaLightbox` component if warranted.
