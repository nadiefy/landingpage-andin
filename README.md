<div align="center">
  <h1>Andin Transport</h1>
  <p><strong>Luxury car rental with professional chauffeurs in Surabaya.</strong></p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="#license"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" /></a>
  </p>

  <p>
    A dark, immersive bilingual (ID/EN) landing page for Andin Transport.<br />
    Scroll-driven parallax, a cinematic hero, and smooth animations powered by Motion.
  </p>
</div>

---

## Features

- **Cinematic Hero** — full-bleed video background with scroll-driven parallax fade
- **Client Logo Scroller** — pure-CSS marquee with edge-blur depth between Hero and Services
- **Fleet Showcase** — Apple-style interactive carousel with swipeable vehicle cards
- **Services Section** — asymmetric bento grid with glassmorphism overlays and animated headings
- **Motion Everywhere** — smooth scroll-triggered reveals, parallax layers, and hover micro-interactions
- **Liquid Glass Mobile Menu** — glass hamburger and full-screen frosted overlay (Liquid Glass UI)
- **Bilingual** — Indonesian and English with an ID/EN toggle
- **Dark Premium Aesthetic** — deep blacks, warm accents, Geist typography
- **Responsive** — mobile-first, fluid down to `100dvh` viewport units
- **Accessible** — `prefers-reduced-motion` respected throughout

## Built With

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router, Turbopack, standalone output) |
| UI | React 19, Tailwind CSS 4 |
| Animation | Motion (`motion` v12) |
| Glass UI | Liquid Glass UI (`components/liquid-glass/`, vendored) |
| Icons | Phosphor Icons, Lucide |
| Assets | Local `public/assets/` or Cloudflare R2 (via `NEXT_PUBLIC_ASSET_URL`) |

## Getting Started

**Prerequisites:** Node.js 20.9+ (required by Next.js 16)

```bash
# 1. Clone
git clone https://github.com/nadiefy/landingpage-andin.git
cd landingpage-andin

# 2. Install dependencies
npm install

# 3. (Optional) Configure assets
cp .env.example .env.local   # leave NEXT_PUBLIC_ASSET_URL empty to use local assets

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
├── app/                  # App Router — layout, page, global styles
│   ├── layout.tsx        # Root layout, font (Geist), dark class
│   ├── page.tsx          # Home page composition
│   └── globals.css       # Tailwind v4 entry, marquee keyframes
├── components/           # All landing page sections
│   ├── Navbar.tsx        # Desktop bar + Liquid Glass mobile menu
│   ├── Hero.tsx          # Video hero + scroll parallax
│   ├── ClientLogoScroller.tsx  # Client logo marquee
│   ├── Services.tsx      # Bento grid service cards
│   ├── Fleet.tsx         # Interactive vehicle carousel
│   ├── About.tsx         # Why choose us + parallax images
│   ├── CTA.tsx           # Contact call-to-action
│   ├── Footer.tsx
│   └── liquid-glass/     # Vendored Liquid Glass UI kit (do not edit)
├── context/              # LanguageContext (ID/EN copy)
├── lib/                  # assetUrl() helper (local or R2)
├── public/assets/        # Local images, logos, hero video
└── docs/                 # Status, architecture, design specs and PRDs
```

## License

MIT
