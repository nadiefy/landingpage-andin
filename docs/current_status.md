# Current Status & Progress

_Last updated: 2026-12-18_

## Successfully Implemented

### 1. Branding & Identity
- **Project renaming**: The package, `package-lock.json` and `metadata.json` are renamed from the template name to `andin-transport`. No `electric-premium-car-rental` references remain.
- **Logo integration**: The official transparent logo (`andinlogo-removebg.png`) is used in the Navbar and Footer, with CSS scale transforms to offset the image's built-in padding.

### 2. Component Cleanup & Consolidation
- **Footer**: The active footer lives in `components/Footer.tsx`. The redundant `components/ui/footer-section.tsx` was deleted. Placeholder SaaS links were replaced with car rental links.

### 3. Navigation & UX
- **Nav order**: Services → Fleet → About Us → Contact, matching the vertical scroll order.
- **Interactive map**: The Google Maps iframe in the CTA section is fully interactive (no blocking overlays).
- **Hydration**: `suppressHydrationWarning` on the Maps iframe and the footer copyright year.

### 4. Liquid Glass UI
- **Kit installed**: All 38 components from Liquid Glass UI are in `components/liquid-glass/`, with `@ui-sdk/core` and `@ui-sdk/react`. The kit is vendored: do not edit it, and ESLint ignores it.
- **Build fixes**: `tsconfig` target raised to `ES2020`, and `strictNullChecks` enabled. The root `<html>` carries the `dark` class, and `globals.css` defines a `dark` custom variant.
- **Navbar, desktop**: The original layout is kept. The scrolled bar uses CSS iOS-26-style glass (fill 14%, blur 10px, rim 6%), transparent at the top of the Hero.
- **Navbar, mobile**: A glass hamburger button (`Menu` ↔ `X`) opens a full-screen frosted overlay with a large ID/EN `GlassTabs` and a `GlassButton` CTA.
- **Tried and reverted**: The scroll-spy active-section pill, the floating-islands style, and the `GlassTabs` desktop language toggle. The user preferred the original desktop layout.

### 5. Client Logo Scroller
- `components/ClientLogoScroller.tsx` sits between Hero and Services.
- It shows PT Freeport Indonesia, Freeport-McMoRan and PT Smelting Gresik. Logos are grayscale at rest and full color on hover, and are not clickable.
- The effect is pure CSS: a `translate3d` marquee (45s loop) with progressive edge blur via `mask-image`. `useReducedMotion()` gives a static fallback.
- Label: "Dipercaya oleh" / "Trusted by".

### 6. Indonesian UX Copy
- All Indonesian copy was rewritten with the `bahasa-indonesia-plain` guidelines (sentence case, "dan" instead of "&", active voice, plain wording). Strings live in `context/LanguageContext.tsx`.

### 7. Assets & Performance
- Fleet and services photos were converted to `.webp` (about 34 MB down to about 2 MB), and component paths were updated.
- `public/assets/vids/hero-vids.mp4` stays the original, uncompressed 1080p file.
- **Cloudflare R2**: Bucket `andin-asset` holds all 22 assets and has a public `r2.dev` URL.
- `lib/assets.ts` exports `assetUrl()`. With `NEXT_PUBLIC_ASSET_URL` empty (local default), it returns local `/assets/...` paths. When set, it returns R2 URLs. `.env.example` documents the variable.
- Workspace cleanup (`artifacts/`, `.next/`, root screenshots, `.playwright-mcp/`) cut the size from 1.47 GB to about 0.7 GB.

---

## Open Items

- **R2 custom domain**: `r2.dev` is rate-limited and not CDN-cached. Move to a custom domain before launch (then change one env var).
- **Hero video**: Decide whether to compress it (a 1080p-preserving re-encode was proposed, not applied).
- **Dummy assets**: Some placeholder assets remain and are to be deleted later. Once R2 is confirmed live, consider removing heavy files from `public/assets/`.
- **Liquid Glass for other sections**: Hero, Fleet, Services and CTA are not wired yet.
- **Stale metadata copy**: See `README.md` and `docs/architecture.md` for the latest.
- **Known lint warnings**: 2 pre-existing warnings (`context/LanguageContext.tsx`, `postcss.config.mjs`).

## Currently Working On
- Visual polish: hierarchy, spacing and alignment toward a premium, cinematic, Apple-style look.
- Responsive consistency across mobile, tablet and desktop.
- Content alignment with the Andin Transport brand.
