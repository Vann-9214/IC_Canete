# Quickstart Validation: Hero Portrait & Placeholder

**Feature**: `002-hero-portrait`

## 1. Automated Verification

Run the existing and new unit/component tests, lint, and production build:

```bash
npm run test
npm run lint
npm run build
```

Expected checks in `tests/`:
- `tests/content.test.ts`: verifies `getProfile()` sets `hasPortraitFile: false` when `portraitUrl` is empty/missing or points to a non-existent file, and `true` when pointing to an existing file in `public/`.
- `tests/components.test.tsx`: verifies `HeroSection` / `HeroPortrait` renders the placeholder when `hasPortraitFile` is `false`, renders the `<img>` with expected `src`/`alt` when `hasPortraitFile` is `true`, and falls back to the placeholder if `onError` fires.

## 2. Visual & Responsive Verification

1. Start the dev server (`npm run dev`) and open `/`.
2. **Desktop (`>= 1024px`)**: Confirm the Hero text/CTA block sits cleanly on the left and the framed placeholder portrait sits on the right without crowding or horizontal overflow.
3. **Mobile (`375px`)**: Confirm the portrait and Hero text stack cleanly with zero horizontal scrollbar and immediate visibility of name, role, and `Download CV`.
4. **System Theme**: Toggle OS/DevTools `prefers-color-scheme` between `light` and `dark` and verify placeholder surface, borders, and text contrast remain crisp.
5. **Reduced Motion**: Enable `prefers-reduced-motion: reduce` and confirm no blocking or jarring motion.
6. **Future Swap Test**: Temporarily point `portraitUrl` in `content/profile.json` to an existing image in `public/images/` and confirm the photo crops cleanly (`object-cover`) inside the frame.
