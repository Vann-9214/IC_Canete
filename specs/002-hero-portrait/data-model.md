# Data Model: Hero Portrait & Placeholder

**Feature**: `002-hero-portrait` | **Date**: 2026-11-17

## 1. Entity Changes (`lib/types.ts` & `lib/validations/content.ts`)

### `Profile` (`content/profile.json`) — Extended Fields

| Field | Type | Required | Validation / Fallback Rule |
| :--- | :--- | :--- | :--- |
| `portraitUrl` | `string` | No | Optional path to a portrait image under `public/` (e.g., `"/images/portrait.jpg"`). Empty or omitted renders the Hero placeholder. |
| `portraitAlt` | `string` | No | Optional accessible `alt` text for the portrait image. Falls back to `"Portrait of {profile.name}"` when omitted or empty. |

### `ProfileData` (Server-Resolved Return Type)

| Field | Type | Source | Behavior |
| :--- | :--- | :--- | :--- |
| `hasPortraitFile` | `boolean` | `getProfile()` in `lib/content.ts` | `true` only when `portraitUrl` is non-empty and the resolved file exists under `public/` on disk; otherwise `false`. |

## 2. Sample `content/profile.json` (Placeholder State)

```json
{
  "name": "Ivan Cañete",
  "handle": "ICCañete",
  "role": "Software Engineer · Game Developer · Hardware Builder",
  "tagline": "I build resilient web systems, interactive game mechanics, and physical computing prototypes that bridge code and hardware.",
  "portraitUrl": "",
  "portraitAlt": "Portrait of Ivan Cañete",
  "aboutMe": [...],
  "resumeUrl": "/resume.pdf",
  "socials": [...]
}
```

> Swapping in a real photo later only requires placing the file in `public/images/` (e.g., `public/images/portrait.jpg`) and setting `"portraitUrl": "/images/portrait.jpg"` in `content/profile.json`.
