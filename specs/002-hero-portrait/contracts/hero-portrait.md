# Contract: Hero Portrait & Profile Loader

**Feature**: `002-hero-portrait` | **Files**: `lib/content.ts`, `components/home/hero-portrait.tsx`, `components/home/hero-section.tsx`

## 1. Server Content Loader (`getProfile()`)

- Extends `ProfileData` with `hasPortraitFile: boolean`.
- Resolution rule:
  1. If `parsed.portraitUrl` is missing or whitespace-only -> `hasPortraitFile = false`.
  2. Otherwise, strip leading slashes (`parsed.portraitUrl.replace(/^\/+/, "")`), resolve safely inside `PUBLIC_DIR` (`path.join(PUBLIC_DIR, relativePath)`), verify it remains inside `PUBLIC_DIR` (preventing path traversal), and set `hasPortraitFile = fs.existsSync(portraitDiskPath)`.
- Never throws if `portraitUrl` is missing or points to a non-existent file.

## 2. Client Component (`HeroPortrait`)

```ts
export interface HeroPortraitProps {
  src?: string;
  alt: string;
  hasPortraitFile: boolean;
  className?: string;
}
```

- **State A — Placeholder (`!hasPortraitFile || !src || hasError`)**:
  - Renders a clean, text-free accessible placeholder (`role="img"` with `aria-label` and a centered silhouette emblem over subtle gridlines) inside the concentric `rounded-[20px]` frame using semantic tokens (`bg-surface`, `bg-muted`, `border-border-subtle`, `text-text-muted`).
- **State B — Real Portrait (`hasPortraitFile && src && !hasError`)**:
  - Renders `<img>` with `src`, `alt`, `object-cover`, and `onError={() => setHasError(true)}` so any runtime load failure degrades seamlessly to State A without throwing or showing a broken image icon.
