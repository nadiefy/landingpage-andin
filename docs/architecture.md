# Architecture & Tech Stack

## Core Technologies
- **Framework**: Next.js 16 (App Router, Turbopack, `output: 'standalone'`)
- **Language**: TypeScript 5.9 (`target: ES2020`, `strict: false`, `strictNullChecks: true`, `@/*` alias to the repo root)
- **UI**: React 19
- **Styling**: Tailwind CSS v4 (CSS-first `@theme` tokens in `app/globals.css`, no `tailwind.config`)
- **Animation**: `motion` v12 (`motion/react`), plus compositor-only CSS animations
- **Glass UI**: Liquid Glass UI (vendored in `components/liquid-glass/`, built on `@ui-sdk/core` and `@ui-sdk/react`)
- **Icons**: Phosphor Icons and Lucide React
- **Font**: Geist (`next/font/google`)
- **Package manager**: npm

## Project Layout
- `app/`: `layout.tsx` (root layout, `dark` class on `<html>`), `page.tsx` (section composition), `globals.css`
- `components/`: page sections (`Navbar`, `Hero`, `ClientLogoScroller`, `Services`, `Fleet`, `About`, `CTA`, `Footer`)
- `components/liquid-glass/`: vendored kit (38 files). **Do not edit.**
- `context/LanguageContext.tsx`: ID/EN language state and all UI copy
- `lib/assets.ts`: `assetUrl()` helper
- `public/assets/`: local copies of images and video
- `docs/`: status, decisions, PRDs

## Architectural Decisions

### 1. Component-Driven, Flat Structure
- Sections are modular components in `/components`. We avoid deeply nested UI folders for content-heavy, page-specific sections (like the Footer).

### 2. Server vs. Client Components
- **Client components** (state, hooks, animation) use `'use client'`: `Navbar`, `Footer`, `ClientLogoScroller` and others.
- **Server components**: `page.tsx` and static sections stay server-rendered by default to keep the client bundle small.

### 3. Internationalization
- A single `LanguageContext` holds the `id` and `en` dictionaries. It also updates `<html lang>`, `document.title` and the meta description on switch.
- Indonesian copy follows the `bahasa-indonesia-plain` guidelines.

### 4. Asset Delivery (Local / R2)
- All `/assets/...` paths go through `assetUrl()`.
- `NEXT_PUBLIC_ASSET_URL` empty (default in `.env.local`): assets load from `public/assets/` (zero R2 requests in dev).
- `NEXT_PUBLIC_ASSET_URL` set: assets load from Cloudflare R2 (bucket `andin-asset`). A custom domain is the planned production setup.
- The R2 host must be listed in `images.remotePatterns` in `next.config.ts`.
- Photos are `.webp`. `hero-vids.mp4` is intentionally the original file.
- `next/image` is used in `About`, `Fleet`, `Footer`, `Navbar` and `Services`.

### 5. Liquid Glass Usage Rules
- Glass goes on **controls** (buttons, tabs, menus). Layout panels stay plain.
- `GlassLens` strips alpha, so `highlightClassName` must be an opaque color. Semi-transparent values flash solid white.
- Desktop navbar glass is CSS-only (`backdrop-filter`) for the best Lighthouse and scroll performance. A WebGL `GlassCard live` full-width bar was rejected as too heavy.
- Currently in use: the mobile hamburger menu in `Navbar.tsx`.

### 6. Motion & Performance
- Persistent animations (like the logo marquee) only animate `transform` (`translate3d`), with no per-frame JavaScript.
- Always respect `prefers-reduced-motion` (`useReducedMotion()` or a media query).
- Use `min-h-[100dvh]` for full-height sections.

### 7. Hydration Safety
- `suppressHydrationWarning` is applied to elements that depend on browser data or injected attributes: the footer `new Date().getFullYear()`, and the Google Maps `<iframe>` in the CTA section.

## Tooling Notes
- `npm run lint` currently reports 0 errors and 2 known warnings.
- `components/liquid-glass/**` is ignored by ESLint.
- Do not run `npm run build` while `next dev` is running: it overwrites `.next/` and the dev server can serve stale CSS.
