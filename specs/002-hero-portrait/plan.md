# Implementation Plan: Hero Portrait & Placeholder

**Branch**: `002-hero-portrait` | **Date**: 2026-11-17 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-hero-portrait/spec.md`

## Summary

Add a responsive, theme-aware profile frame (`components/home/hero-portrait.tsx`) on the right side of the Home Hero section (`components/home/hero-section.tsx`), aligned with the `1120px` container's right edge below the navbar. Using a 12-column responsive grid (`md:col-span-7 lg:col-span-8` for text/CTAs on the left, `md:col-span-5 lg:col-span-4` for the framed portrait on the right), the outer concentric `rounded-[20px]` surface card (`bg-surface border border-border-subtle p-3 shadow-card`) frames an `aspect-[4/5]` `rounded-lg` portrait window. By default (when no personal photo is configured yet), it renders an intentional "Precision Engineering Studio" placeholder using semantic design tokens from `app/globals.css`. Extending `Profile` / `ProfileData` (`lib/types.ts`, `lib/validations/content.ts`, `lib/content.ts`, `content/profile.json`) with optional `portraitUrl`, `portraitAlt`, and server-verified `hasPortraitFile` lets the owner drop in a real photo later with a one-line JSON edit and zero component changes.

## Technical Context

**Language/Version**: TypeScript 5 (`strict: true`), React 19.3.0, Next.js 16.4.6 (App Router)

**Primary Dependencies**: Existing repo dependencies (`next`, `react`, `zod`, `lucide-react`, `tailwindcss` v4) — zero new packages required

**Storage**: Repository-committed `content/profile.json` + static image assets under `public/images/`

**Testing**: `vitest` + `@testing-library/react` (`npm run test`), `npm run lint`, `npm run build`

**Target Platform**: Desktop & mobile web browsers (`320px–2560px+`)

**Project Type**: Next.js 16 Web Application (App Router)

**Performance Goals**: Zero Cumulative Layout Shift (`CLS = 0`), zero extra image 404 requests while in placeholder mode, immediate SSR text & frame visibility

**Constraints**: System theme only (`prefers-color-scheme`), semantic design tokens only (no hardcoded hex values), WCAG 2.1 AA contrast, `prefers-reduced-motion` support, solo-build simplicity

**Scale/Scope**: 1 new focused UI component (`components/home/hero-portrait.tsx`), small targeted updates to `HeroSection`, `lib/types.ts`, `lib/validations/content.ts`, `lib/content.ts`, `content/profile.json`, `specs/design/DESIGN.md`, and unit/component tests

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Constitution Principle | Status | Verification Evidence |
| :--- | :--- | :--- |
| **I. Fixed Stack & Repo-Driven Content** | **PASS** | Uses existing Next.js + `content/profile.json` + `public/images/`. No database, external CMS, or runtime services added. |
| **II. Content-Styling Separation via Design Tokens** | **PASS** | Image path & alt live in `content/profile.json`; presentation uses `app/globals.css` semantic tokens (`bg-surface`, `bg-muted`, `border-border-subtle`, `text-text-muted`, `outline-image-outline`). |
| **III. System Theme Only** | **PASS** | Inline placeholder adapts automatically to `:root` light defaults and `@media (prefers-color-scheme: dark)` overrides without any manual toggle. |
| **IV. Accessibility & Reduced Motion** | **PASS** | Accessible alt/role labeling, WCAG 2.1 AA contrast on placeholder text/icons, fixed aspect container preventing layout shift, and reduced-motion compliance. |
| **V. Solo-Build Simplicity** | **PASS** | Mirrors the existing `resumeUrl` / `hasResumeFile` pattern; zero new dependencies; graceful in-place fallback if file is missing or fails to load. |

## Project Structure

### Documentation (this feature)

```text
specs/002-hero-portrait/
├── spec.md                    # Feature specification (US1–US2, FR-001–FR-005)
├── plan.md                    # This implementation plan
├── research.md                # Phase 0 decisions (inline placeholder vs SVG, layout, loader)
├── data-model.md              # Phase 1 Profile/ProfileData schema extensions
├── quickstart.md              # Phase 1 validation & manual verification checklist
├── checklists/
│   └── requirements.md        # Spec quality checklist
└── contracts/
    └── hero-portrait.md       # Server loader & HeroPortrait component contract
```

### Source Code (repository root)

```text
lib/
├── types.ts                   # Add optional portraitUrl, portraitAlt to Profile; hasPortraitFile to ProfileData
├── validations/content.ts     # Add optional portraitUrl, portraitAlt to profileSchema
└── content.ts                 # Compute hasPortraitFile safely via fs.existsSync under public/

content/
└── profile.json               # Add portraitUrl: "" and portraitAlt for future swap

components/home/
├── hero-portrait.tsx          # NEW: Framed portrait with image onError fallback + themed placeholder
└── hero-section.tsx           # Update Hero layout to 12-col responsive grid pairing text & HeroPortrait

tests/
├── content.test.ts            # Add getProfile() hasPortraitFile checks
└── components.test.tsx        # Add HeroSection / HeroPortrait placeholder, image, and onError tests

specs/design/
└── DESIGN.md                  # Update §3.1 Hero wireframes and §4.2 HeroSection spec upon approval
```

**Structure Decision**: Reuse the existing flat App Router structure (`lib/`, `content/`, `components/home/`, `tests/`), adding only `components/home/hero-portrait.tsx` to keep `HeroSection` focused and readable.

## Complexity Tracking

No constitution violations; no complexity justifications required.
