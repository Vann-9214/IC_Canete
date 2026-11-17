# Feature Specification: Hero Portrait & Placeholder

**Feature Branch**: `002-hero-portrait`

**Created**: 2026-11-17

**Status**: Draft

**Input**: User description: "I want where in hero, there is some kind of picture of me but for now its place holder, plan first how you gonna do it"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Display Owner Portrait (or Clean Placeholder) in the Hero Section (Priority: P1)

A visitor lands on the Home page and immediately sees a dedicated portrait area alongside the owner's name, role, tagline, social links, and "Download CV" action. Until a real personal photo is supplied, the Hero renders an intentional, on-brand placeholder portrait so the layout looks complete and balanced.

**Why this priority**: The Hero section is the visitor's first impression. Adding a balanced portrait slot establishes personal identity and visual hierarchy without leaving an empty gap or broken image before the owner uploads a real photo.

**Independent Test**: Can be fully tested by opening the Home page on desktop and mobile viewports with a placeholder portrait configured, verifying that the portrait container renders cleanly alongside the Hero text and actions without layout shift, clipping, or overflow, and respects both light and dark system themes.

**Acceptance Scenarios**:

1. **Given** a visitor opens the Home page on a desktop or tablet viewport (`>= 768px`), **When** the Hero section loads, **Then** they see the Hero identity text and action buttons beside a framed portrait area displaying either the configured portrait image or a clean placeholder visual.
2. **Given** a visitor opens the Home page on a mobile viewport (`< 768px`), **When** the Hero section loads, **Then** the portrait and Hero text stack cleanly without horizontal overflow, and primary text/actions remain immediately scannable.
3. **Given** the visitor's device is set to light mode or dark mode, **When** the Hero portrait or placeholder renders, **Then** its frame, surface, border, and placeholder graphics adapt automatically to the active system theme with readable contrast.

---

### User Story 2 - Swap Placeholder for a Real Photo via Repository Content (Priority: P2)

The portfolio owner wants to replace the placeholder with a real photo later simply by adding an image file to the repository and updating the profile content file, without editing any UI layout or component code.

**Why this priority**: Keeps content decoupled from styling and implementation (Constitution Principle II & V), making future updates a one-file data change.

**Independent Test**: Can be tested by configuring a valid image path in the profile content file (and placing the asset in static public storage) vs. omitting the path or pointing to a missing/broken file, verifying that the real photo displays when present and the placeholder displays cleanly when absent or broken.

**Acceptance Scenarios**:

1. **Given** the profile data specifies a valid portrait image path and alt text, **When** the Home page renders, **Then** the Hero displays the portrait image properly cropped (`object-cover`) inside the portrait frame with accessible alt text.
2. **Given** the profile data omits the portrait image path, leaves it empty, or points to a file that does not exist or fails to load, **When** the Home page renders, **Then** the Hero gracefully displays the intentional portrait placeholder instead of a broken image icon.

---

### Edge Cases

- **Missing or Empty Portrait Configuration**: If the portrait image path is omitted or empty in `content/profile.json`, the Hero MUST render the placeholder portrait cleanly with no broken image state.
- **Missing Portrait File on Disk or Load Error**: If a configured portrait image path does not exist on disk in `public/` or fails to load in the browser, the Hero MUST fall back to the placeholder portrait without throwing runtime errors or displaying a broken browser icon.
- **Slow Connection / Reduced Motion**: Text content and portrait frame sizing MUST be reserved immediately (zero cumulative layout shift), and any subtle entrance or hover polish MUST respect `prefers-reduced-motion: reduce`.
- **Non-Square Portrait Photos**: If the owner later supplies a portrait or landscape photo instead of a 1:1 image, the frame MUST maintain its fixed aspect ratio and crop cleanly without stretching or distorting the photo.
- **Small Viewports (`320px–639px`)**: The portrait MUST scale appropriately and never push the Hero heading or CTA buttons awkwardly off-screen or cause horizontal scrolling.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Home Hero section MUST include a dedicated portrait slot displayed alongside the Hero text/action block on wider screens and stacked cleanly on mobile screens.
- **FR-002**: When no real portrait image is configured—or until the owner supplies one—the Hero MUST display an intentional placeholder graphic/avatar that matches the portfolio's "Precision Engineering Studio" visual direction and adapts to light and dark system themes.
- **FR-003**: The portrait image path and accessible `alt` text MUST be configurable through `content/profile.json` (and validated via the profile schema) so swapping the placeholder for a real photo requires no component code changes.
- **FR-004**: The server content loader (`getProfile()`) MUST check whether a configured local portrait image exists on disk (mirroring the existing `hasResumeFile` check for the CV PDF), and the client Hero portrait component MUST also fall back to the placeholder if an image fails to load at runtime (`onError`).
- **FR-005**: The portrait container MUST reserve explicit dimensions/aspect ratio to prevent layout shift (`CLS = 0`), preserve natural image proportions via `object-cover`, and conform to WCAG 2.1 AA contrast, accessible labeling, and `prefers-reduced-motion` rules.

### Key Entities

- **Profile (`content/profile.json` / `ProfileData`)**: Extended with optional `avatarUrl` (or `portraitUrl`) and `avatarAlt` fields, plus a server-computed `hasAvatarFile` (or `hasPortraitFile`) boolean indicating whether the referenced local asset exists under `public/`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The Home Hero section renders a balanced portrait placeholder on both desktop (`>= 1024px`) and mobile (`375px`) viewports with zero horizontal overflow and zero Cumulative Layout Shift (`CLS = 0`).
- **SC-002**: Updating `content/profile.json` with a real image file in `public/images/` swaps the placeholder for the real portrait with zero component edits; removing or breaking the image path restores the placeholder with zero unhandled errors.
- **SC-003**: Both placeholder and image modes meet WCAG 2.1 AA contrast (`>= 4.5:1` for text/initials and `>= 3:1` for UI boundaries) in both light and dark system themes, and `npm run lint`, `npm run test`, and `npm run build` pass.

## Assumptions

- **Placeholder Strategy**: We can ship a crisp, theme-aware placeholder SVG asset (e.g., `/images/portrait-placeholder.svg`) and/or a dedicated styled placeholder state inside the portrait component featuring clean geometric engineering framing and the owner's initials/monogram (`IC`) or subtle silhouette—no external stock URLs or network dependencies.
- **Desktop Layout Balance**: On `md`/`lg` viewports, a two-column grid or flex row (`text/actions` on the left, `portrait frame` on the right) fits the existing `max-w-[1120px]` container cleanly without crowding the `h1` or action row.
- **Mobile Layout Order**: Showing a compact portrait above (or beside) the Hero header on mobile keeps the page welcoming while preserving immediate visibility of the owner's name, role, and "Download CV" CTA.
- **Shape & Framing**: A concentric rounded-square/portrait frame (`rounded-[20px]` outer frame with `12px` inner padding and `rounded-lg` inner media, or `rounded-2xl` card frame) matches the existing Design System (`specs/design/DESIGN.md` §1.4), though circular (`rounded-full`) is an easy option if preferred by the user.
