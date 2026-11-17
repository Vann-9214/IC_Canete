# Implementation Plan: Projects Top Navbar & Overview Flagship Cards

**Branch**: `003-projects-navbar-layout` | **Date**: 2026-11-17 | **Spec**: [spec.md](./spec.md)

## Summary

Replace the bottom `CategoryTabs` strip on `/projects` with a route-aware top `Navbar` that switches to `Projects`, `Software`, `Hardware`, and `Game Dev` (plus `← Home`) whenever visiting `/projects` or `/projects/[slug]`. Update `ProjectsBrowser` so `/projects` (the `Projects` tab) displays `ProjectsHero` followed directly by one flagship card per populated category, while `/projects?category=<Category>` renders only the category header and that category's project cards without repeating the hero spotlight.

## Technical Context

- **Framework**: Next.js 16.4.6 (App Router), React 19.3.0, TypeScript 5
- **Styling**: Tailwind CSS v4 semantic tokens in `app/globals.css`
- **Testing**: Vitest + React Testing Library (`npm run test`), `npm run lint`, `npm run build`

## Project Structure

```text
app/
└── layout.tsx                                 # Pass populated projectCategories to Navbar

components/layout/
└── navbar.tsx                                 # Route-aware Home vs Projects navbar inside <Suspense>

components/projects/
└── projects-browser.tsx                       # Overview (Hero + 1 flagship/category) vs Category (heading + cards, no spotlight)

content/
└── projects-intro.json                        # categoryOrder: ["Software", "Hardware", "Game Dev"] & updated explanation

tests/
└── components.test.tsx                        # Update ProjectsBrowser tests & add Navbar route-switching tests

specs/design/
└── DESIGN.md                                  # Sync §3.2, §4.1, and §4.7 wireframes & component specs
```
