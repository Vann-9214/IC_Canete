---
description: "Task list for Projects Top Navbar & Overview Flagship Cards"
---

# Tasks: Projects Top Navbar & Overview Flagship Cards

- [x] T001 Update `content/projects-intro.json` `categoryOrder` to `["Software", "Hardware", "Game Dev"]` and update `explanation` copy
- [x] T002 Pass `projectCategories` from `getCategoriesWithProjects()` into `<Navbar />` in `app/layout.tsx`
- [x] T003 Update `components/layout/navbar.tsx` to switch to `← Home`, `Projects`, and category links (`Software`, `Hardware`, `Game Dev`) on `/projects` and `/projects/[slug]`, wrapped safely in `<Suspense>`
- [x] T004 Update `components/projects/projects-browser.tsx` to remove `CategoryTabs`, render `ProjectsHero` + one flagship card per category on `/projects`, and render category header + category cards (without spotlight) on `/projects?category=...`
- [x] T005 Update `tests/components.test.tsx` for `ProjectsBrowser` overview/category modes and `Navbar` route-switching behavior
- [x] T006 Sync `specs/design/DESIGN.md` (§3.2, §4.1, §4.7) and run `npm run test`, `npm run lint`, and `npm run build`
