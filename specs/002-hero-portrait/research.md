# Research: Hero Portrait & Placeholder

**Feature**: `002-hero-portrait` | **Date**: 2026-11-17

## Decision 1: Inline Theme-Aware Placeholder Component vs. Static SVG `<img>`

- **Decision**: Render the placeholder portrait directly in React (`components/home/hero-portrait.tsx`) using Tailwind semantic design tokens (`bg-surface`, `bg-muted`, `border-border-subtle`, `text-text-muted`, `text-accent-primary`, `outline-image-outline`) and inline SVG/Lucide iconography, rather than serving a static `.svg` file via `<img>`.
- **Rationale**:
  1. An external `.svg` loaded inside `<img>` is isolated from `app/globals.css` CSS custom properties, so it cannot react automatically to `@media (prefers-color-scheme: dark)` via the site's semantic tokens.
  2. Inline markup guarantees `CLS = 0` with zero extra network request on initial render, works offline/on slow connections immediately (`FR-020` / Constitution Principle IV), and stays 100% compliant with Constitution Principle II (Design Tokens).
  3. Reuses the same `onError` fallback pattern already established in `components/ui/image-with-fallback.tsx`.
- **Alternatives Considered**:
  - Static SVG in `public/images/portrait-placeholder.svg` with embedded `@media (prefers-color-scheme: dark)` CSS: rejected because colors would duplicate and drift from `app/globals.css` tokens.
  - Using `ImageWithFallback` directly: `ImageWithFallback` displays a generic `FolderCode` + `"Preview unavailable"` state tailored for missing project screenshots, which reads like an error state rather than an intentional personal portrait placeholder in the Hero.

## Decision 2: Content & Disk-Verification Contract (`getProfile()`)

- **Decision**: Extend `Profile` in `lib/types.ts` and `profileSchema` in `lib/validations/content.ts` with optional `portraitUrl` and `portraitAlt` fields, and extend `ProfileData` with server-computed `hasPortraitFile: boolean` in `lib/content.ts`.
- **Rationale**:
  1. Mirrors the existing `resumeUrl` + `hasResumeFile` pattern already used and tested in `lib/content.ts` and `tests/content.test.ts`.
  2. When `portraitUrl` is omitted/empty OR points to a local path not yet present under `public/`, `hasPortraitFile` resolves to `false` and the Hero renders the intentional placeholder without emitting a 404 image request in the browser console.
  3. When the owner later adds a photo (e.g. `public/images/portrait.webp` or `.jpg`) and sets `"portraitUrl": "/images/portrait.webp"` in `content/profile.json`, `hasPortraitFile` flips to `true` automatically with zero code edits.
- **Alternatives Considered**:
  - Hardcoding `/images/portrait.jpg` in `HeroSection`: rejected because it violates Constitution Principle I & II (Repo-Driven Content & Content-Styling Separation) and triggers 404 requests while using a placeholder.

## Decision 3: Hero Layout & Concentric Profile Frame Alignment

- **Decision**: Evolve `HeroSection` (`components/home/hero-section.tsx`) from a single-column flex stack into a responsive 12-column grid (`grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center`) inside the existing `max-w-[1120px]` container, pairing the text/action column (`md:col-span-7 lg:col-span-8`) with a framed profile card (`md:col-span-5 lg:col-span-4 flex justify-start md:justify-end`) aligned with the right edge of the navbar (`All Projects ->`).
- **Frame Design**:
  - Outer profile frame: `w-full max-w-[280px] md:max-w-[320px] rounded-[20px] bg-surface border border-border-subtle p-3 shadow-card` (matching `specs/design/DESIGN.md` §1.4 concentric radii).
  - Inner portrait window: `aspect-[4/5]` (classic portrait frame proportions, or `aspect-square`) with `rounded-lg overflow-hidden bg-muted outline-1 -outline-offset-1 outline-image-outline`.
  - Placeholder inside the frame: clean Precision Engineering Studio portrait placeholder featuring a subtle blueprint/grid backdrop, centered silhouette / `User` figure + `"IC"` monogram or subtle frame label (`font-mono text-xs text-text-muted`), using 100% semantic design tokens so it looks like a polished profile frame on `#0B0F17` (dark) and `#F8FAFC` (light).
- **Rationale**:
  1. Fills the open right-hand Hero space visible in the current layout (`md:` and `lg:` viewports) while aligning cleanly with the navbar's right margin.
  2. Matches the 12-column grid and concentric radius language already defined in `specs/design/DESIGN.md` §1.4 and §2.1, as well as the `AboutTimeline` 12-column split below it.
  3. Fixed aspect container reserves dimensions before load (`CLS = 0`).
- **Alternatives Considered**:
  - Small inline avatar beside the `h1`: leaves the right side of the Hero empty and lacks the presence of a framed profile card.
