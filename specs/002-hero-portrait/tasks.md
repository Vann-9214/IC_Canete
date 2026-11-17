---

description: "Actionable, dependency-ordered task list for Hero Portrait & Placeholder"
---

# Tasks: Hero Portrait & Placeholder

**Input**: Design documents from `/specs/002-hero-portrait/` (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/hero-portrait.md`, `quickstart.md`)

**Organization**: Tasks are grouped by user story (`US1` = Display Portrait / Placeholder in Hero, `US2` = Repo-Driven Photo Swap & Fallbacks) followed by Polish & Verification.

## Phase 1: Foundational (Profile Schema & Server Content Loader)

**Purpose**: Extend `Profile` / `ProfileData` types, Zod schema, and `getProfile()` disk check so both US1 and US2 work cleanly from repository content.

- [x] T001 Add optional `portraitUrl` and `portraitAlt` to `Profile` and `hasPortraitFile: boolean` to `ProfileData` in `lib/types.ts`
- [x] T002 [P] Add optional `portraitUrl` and `portraitAlt` fields to `profileSchema` in `lib/validations/content.ts`
- [x] T003 Compute `hasPortraitFile` safely under `public/` (with path traversal guard) in `getProfile()` in `lib/content.ts` (depends on T001, T002)
- [x] T004 [P] Add default `portraitUrl: ""` and `portraitAlt` to `content/profile.json`

**Checkpoint**: `getProfile()` returns `hasPortraitFile` cleanly without breaking existing profile consumers or tests.

---

## Phase 2: User Story 1 - Display Owner Portrait (or Clean Placeholder) in Hero (Priority: P1)

**Goal**: Render a balanced, concentric `rounded-[20px]` profile frame (`4:5` portrait window) on the right side of the Hero on desktop (`md+`) and stacked cleanly above the Hero heading on mobile (`< 768px`), displaying an on-brand theme-aware placeholder until a photo is configured.

**Independent Test**: Render `HeroSection` with `hasPortraitFile: false` and verify the placeholder profile frame renders alongside the Hero heading, role, tagline, socials, and `Download CV` button using semantic design tokens.

- [x] T005 [US1] Create `HeroPortrait` client component in `components/home/hero-portrait.tsx` implementing the concentric `rounded-[20px]` / `rounded-lg` `aspect-[4/5]` profile frame and clean, text-free theme-aware placeholder (gridlines + centered `User` silhouette) using semantic CSS tokens
- [x] T006 [US1] Update `HeroSection` in `components/home/hero-section.tsx` to a 12-column responsive grid (`md:col-span-7 lg:col-span-8` text/CTAs, `md:col-span-5 lg:col-span-4` portrait frame aligned to right edge, compact frame above name on mobile)

**Checkpoint**: Home Hero displays the framed placeholder cleanly in both light and dark system themes with zero layout shift.

---

## Phase 3: User Story 2 - Swap Placeholder for Real Photo & Runtime Fallbacks (Priority: P2)

**Goal**: Allow replacing the placeholder with a real photo via `content/profile.json` + `public/images/` and ensure missing disk files or image load failures degrade gracefully to the placeholder.

**Independent Test**: Unit and component tests verify `getProfile()` `hasPortraitFile` detection (missing vs present file) and `HeroPortrait` image rendering + `onError` fallback to the placeholder.

- [x] T007 [P] [US2] Add `getProfile()` `hasPortraitFile` unit tests (empty/missing path, missing file on disk, existing file in `public/`) in `tests/content.test.ts`
- [x] T008 [P] [US2] Add `HeroSection` / `HeroPortrait` tests (placeholder when `hasPortraitFile: false`, `<img>` when `hasPortraitFile: true`, fallback to placeholder on `error` event) in `tests/components.test.tsx`

---

## Phase 4: Polish & Verification

**Purpose**: Sync design documentation and run full automated & visual verification.

- [x] T009 [P] Update Hero wireframes and `HeroSection` / `HeroPortrait` component spec in `specs/design/DESIGN.md`
- [x] T010 Run `npm run test`, `npm run lint`, and `npm run build` and verify zero errors and clean output
