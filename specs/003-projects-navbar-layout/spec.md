# Feature Specification: Projects Top Navbar & Overview Flagship Cards

**Feature Branch**: `003-projects-navbar-layout`

**Created**: 2026-11-17

**Status**: Approved

**Input**: User request: "In here there should like an card, also the nav bar up top should change into projects (hero thingy one i send) software, hardware and gamedev, not in bottom of it is just 3 of those. ... Option b and no, it wont show spotlight only in hero in project tab. Make this"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Context-Aware Projects Top Navigation Bar (Priority: P1)

A visitor navigating into `/projects` or any `/projects/[slug]` detail page sees the sticky top Navigation Bar switch from the Home section links (`About`, `Projects`, `Tech Stack`, `Contact`, `All Projects →`) to Projects navigation links: `Projects`, `Software`, `Hardware`, and `Game Dev` (ordered per content configuration), alongside a clear path back to the Home page (`ICCañete` / `← Home`).

**Why this priority**: Moves category switching from a redundant strip below the Projects Hero into the persistent top Navigation Bar, reducing vertical clutter and making domain switching immediate from any Projects route.

**Independent Test**: Render `Navbar` on `/` vs `/projects` vs `/projects?category=Hardware` vs `/projects/[slug]?from=Software` across desktop and mobile viewports and verify the displayed link set, active state (`aria-current="page"`), Home return link, and mobile drawer collapse.

**Acceptance Scenarios**:

1. **Given** a visitor is on the Home page (`/`), **When** the Navigation Bar renders, **Then** it displays the Home links (`About`, `Projects`, `Tech Stack`, `Contact`, `All Projects →`).
2. **Given** a visitor navigates to `/projects` or `/projects/[slug]`, **When** the Navigation Bar renders, **Then** the Home section links are replaced by `Projects` (`/projects`) and the populated category links in order (`Software`, `Hardware`, `Game Dev`), plus a clear `← Home` / brand link back to `/`.
3. **Given** a visitor views `/projects?category=Hardware` (or `/projects/[slug]?from=Hardware`), **When** the Navigation Bar renders, **Then** the `Hardware` link is visually highlighted with `aria-current="page"`.
4. **Given** a visitor is on a mobile viewport (`< 768px`) on `/projects`, **When** they open the hamburger menu, **Then** the drawer displays `← Home`, `Projects`, `Software`, `Hardware`, and `Game Dev` without horizontal overflow and closes on selection or `Escape`.

---

### User Story 2 - Informative Projects Overview Hero + Highlighted Projects (Priority: P1)

A visitor opening `/projects` (the `Projects` tab) sees an informative `ProjectsHero` (eyebrow, build/domain counts, archive overview, and domain focus summaries—without a duplicate big spotlight project card) followed directly by the `Highlighted Projects` grid showing one flagship project card per populated category (with no category tab strip below).

**Why this priority**: Eliminates duplicating the same spotlight project right above the highlighted cards grid while giving visitors rich context on the portfolio archive and each engineering domain.

**Independent Test**: Render `ProjectsBrowser` without a `category` filter and verify `ProjectsHero` renders the archive metadata, explanation, and domain focus summaries without a spotlight project card, no `role="tablist"` renders, and one highlighted card per populated category renders below.

**Acceptance Scenarios**:

1. **Given** multiple populated categories exist, **When** a visitor visits `/projects` with no `category` query parameter, **Then** `ProjectsHero` renders the archive eyebrow, build/domain counts, `All Projects` heading, explanation, secondary details, and domain focus summary strip (with no big spotlight project card), followed directly by `Highlighted Projects` showing one flagship card per populated category.
2. **Given** a visitor clicks any highlighted card in the `Projects` overview grid, **When** the Project Detail page opens, **Then** the back link returns to `/projects`.
3. **Given** zero projects exist across all categories, **When** a visitor visits `/projects`, **Then** the `"Projects coming soon"` empty state renders cleanly.

---

### User Story 3 - Focused Category Views Without Hero Spotlight (Priority: P2)

A visitor clicking `Software`, `Hardware`, or `Game Dev` in the Projects top navbar sees a focused category page showing the category heading and that category's project cards grid, without repeating the big hero spotlight card.

**Why this priority**: Keeps category views direct and focused on browsing all builds within that domain while preserving category-specific back navigation from Project Detail pages.

**Independent Test**: Render `ProjectsBrowser` with `?category=Software` (or `initialCategory="Software"`) and verify the spotlight hero card (`Featured in Category`) is omitted while the category heading and all projects in that category render with `?from=<Category>` card links.

**Acceptance Scenarios**:

1. **Given** a visitor opens `/projects?category=Software` (or `Hardware` or `Game Dev`), **When** the page renders, **Then** the `ProjectsHero` spotlight card is NOT rendered; instead, the category title, project count, and project card grid for that category are shown.
2. **Given** a visitor opens a Project Detail page from `/projects?category=Hardware`, **When** they click the back link on `/projects/[slug]`, **Then** it reads `Back to Hardware Projects` and returns to `/projects?category=Hardware`.
3. **Given** a visitor opens `/projects?category=Unknown`, **When** no category matches, **Then** the page falls back gracefully to the `Projects` overview view.

---

### Edge Cases

- **Zero Projects Overall**: If no projects exist, the Projects top navbar shows `Projects` (and `← Home`) with no empty category links, and `/projects` renders `"Projects coming soon"`.
- **Single Populated Category**: If only one category has projects, empty categories remain omitted from the navbar, `/projects` still renders the overview without a bottom tab strip, and `/projects?category=<Cat>` renders that category's grid cleanly.
- **Static Build / `useSearchParams()` Boundary**: Because `Navbar` lives in `app/layout.tsx` and reads `useSearchParams()`, it MUST be wrapped in `<Suspense>` so static prerendering of `/`, `/_not-found`, and `/projects/[slug]` builds without errors.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `Navbar` MUST remain route-aware: showing Home section links on `/` (and non-project routes) and switching to `← Home` + `Projects` + populated category links (`Software`, `Hardware`, `Game Dev`) on `/projects` and `/projects/[slug]`.
- **FR-002**: `ProjectsBrowser` MUST NOT render the bottom `CategoryTabs` bar beneath `ProjectsHero`.
- **FR-003**: On `/projects` (overview mode, no matching `category` query), `ProjectsBrowser` MUST render an informative `ProjectsHero` (eyebrow, build/domain counts, headline, explanation, secondary details, and domain focus summaries—with no duplicate spotlight project card) followed immediately by `Highlighted Projects` displaying one flagship card (`bestProject`) per populated category.
- **FR-004**: On `/projects?category=<Category>` (category mode), `ProjectsBrowser` MUST hide both `ProjectsHero` and `Highlighted Projects`, and render only the category heading (`h1`), project count, and all project cards belonging to that category with `?from=<Category>` query preservation.
- **FR-005**: `content/projects-intro.json` MUST order `categoryOrder` as `["Software", "Hardware", "Game Dev"]` and store the hero intro metadata (`eyebrow`, `explanation`, `secondaryDetails`, `focusAreas`).

## Success Criteria *(mandatory)*

- **SC-001**: Navigating between `/`, `/projects`, `/projects?category=Software`, `/projects?category=Hardware`, `/projects?category=Game%20Dev`, and `/projects/[slug]` updates the top navbar links and active state accurately on both desktop and mobile viewports.
- **SC-002**: `npm run test`, `npm run lint`, and `npm run build` pass with zero errors or warnings introduced.
