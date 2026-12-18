# AGENTS.md — Andin Transport

Bilingual (ID/EN) luxury car rental landing page for Surabaya. Next.js 16 · React 19 · Tailwind v4 · `motion` v12 · TypeScript.

## Commands
- `npm run dev` — dev server (localhost:3000)
- `npm run lint` — expect 0 errors and 2 known warnings (`context/LanguageContext.tsx`, `postcss.config.mjs`)
- `npm run build` — production build + type check
- **Never run `npm run build` while `next dev` is running.** It overwrites `.next/` and the dev server serves stale CSS (this caused a frozen, doubled logo scroller). Stop dev first, or verify with `next start` on another port.

## Structure
- `app/` — `layout.tsx`, `page.tsx` (section order: Navbar, Hero, ClientLogoScroller, Services, Fleet, About, CTA, Footer), `globals.css`
- `components/` — flat; one file per page section
- `components/liquid-glass/` — vendored kit, **never edit** (ESLint ignores it)
- `context/LanguageContext.tsx` — all ID/EN copy and `<html lang>`/title/meta switching
- `lib/assets.ts` — `assetUrl()`
- `docs/` — `current_status.md`, `architecture.md`, `ui_ux_decisions.md`, PRDs. Read these first; don't duplicate their content here.

## Conventions
- Assets: wrap every `/assets/...` path in `assetUrl()`. `NEXT_PUBLIC_ASSET_URL` empty means local `public/assets/`; set means Cloudflare R2. Photos are `.webp`. `hero-vids.mp4` stays the original.
- Copy: Indonesian follows the `bahasa-indonesia-plain` skill (sentence case, "dan" not "&", plain words). English follows `copywriting`. Edit strings only in `LanguageContext.tsx`.
- Client components only where state, hooks or animation require it. Keep `page.tsx` a server component.
- Respect `prefers-reduced-motion`. Animate `transform`/`opacity` only for persistent motion. Use `min-h-[100dvh]`.
- No emojis in code or markup. No Inter. Fonts: Geist.
- Use `suppressHydrationWarning` only for browser-dependent values (footer year, Maps iframe).

## Liquid Glass rules
- Glass goes on controls; panels and layout boxes stay plain.
- `highlightClassName` must be an **opaque** color. The WebGL lens drops alpha and flashes solid white.
- The desktop navbar stays CSS-only glass for Lighthouse and scroll performance (current scrolled bar: fill 14%, blur 10px, rim 6%). The mobile menu uses the kit's `GlassButton`/`GlassTabs`.
- Reference: https://liquidglass.onemorethink.dev/llms.txt

## Working preferences
- Confirm first. When asked to "confirm first" or "don't implement yet", describe the change and wait for the go-ahead.
- For visual tweaks, make a mockup or tuner (`/generative_ui`), take the user's exact numbers, then apply them. Don't invent a different style; the user has reverted unrequested redesigns.
- Honor "don't build yet". Skip `npm run build` when told.
- Answer every question asked (including "which skills and resources are needed") before building.
- Verify after changes: lint, build, and a browser check at 1440x900 and 393x852.
- Planning vs. execution: the owner often plans and confirms with one agent, then hands execution to another (hydro, meaning Gemini Hydrogen). So plans must be exact and self-contained: file paths, values, and verification steps.
- Brainstorm, grill-me and PRD workflow: see `.agents/rules/brainstorming.md`.

## Gotchas
- R2 `r2.dev` URL is rate-limited and not CDN-cached; plan a custom domain before launch.
- `tsconfig`: target ES2020 and `strictNullChecks` are required by the Liquid Glass kit.
- Keep `docs/current_status.md` updated after significant work.
