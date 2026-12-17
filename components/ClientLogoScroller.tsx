'use client';

import { useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { assetUrl } from '@/lib/assets';

interface ClientLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizeClass: string;
  hoverClass?: string;
}

const CLIENT_LOGOS: readonly ClientLogo[] = [
  {
    src: assetUrl('/assets/pic/logos/ptfi-white.png'),
    alt: 'PT Freeport Indonesia',
    width: 457,
    height: 52,
    sizeClass: 'h-6 sm:h-7',
  },
  {
    src: assetUrl('/assets/pic/logos/fcx-footer.svg'),
    alt: 'Freeport-McMoRan',
    width: 338,
    height: 40,
    sizeClass: 'h-6 sm:h-7',
    hoverClass: 'hover:drop-shadow-[0_0_10px_rgba(0,119,182,0.45)]',
  },
  {
    src: assetUrl('/assets/pic/logos/ptsmelting-footer.webp'),
    alt: 'PT Smelting Gresik Copper Smelter & Refinery',
    width: 326,
    height: 68,
    sizeClass: 'h-8 sm:h-9',
  },
];

// Repeat 3x per half-track (9 logos per half) so 1440px+ viewports never show gaps.
const HALF_TRACK_REPEATS = [0, 1, 2] as const;

const EDGE_MASK_STYLE = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
} as const;

const LEFT_BLUR_MASK_STYLE = {
  maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
  WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
} as const;

const RIGHT_BLUR_MASK_STYLE = {
  maskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
  WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
} as const;

function LogoGraphic({ logo }: { logo: ClientLogo }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Explicit native <img> requirement for marquee logos (including SVG/WebP/PNG)
    <img
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading="eager"
      decoding="async"
      draggable={false}
      className={`${logo.sizeClass} w-auto shrink-0 select-none object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-[filter,opacity] duration-300 ${logo.hoverClass ?? ''}`}
    />
  );
}

function LogoHalfTrack({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-12 md:gap-16 lg:gap-20 pr-12 md:pr-16 lg:pr-20"
    >
      {HALF_TRACK_REPEATS.map((repeatIdx) =>
        CLIENT_LOGOS.map((logo) => (
          <LogoGraphic key={`${repeatIdx}-${logo.src}`} logo={logo} />
        )),
      )}
    </div>
  );
}

export function ClientLogoScroller() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      aria-label={t.clients.regionAria}
      className="relative w-full py-10 lg:py-14 bg-black border-y border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-6 bg-white/40" aria-hidden="true" />
          <span className="text-sm font-medium uppercase tracking-widest text-zinc-400 font-sans">
            {t.clients.eyebrow}
          </span>
        </div>

        {shouldReduceMotion ? (
          <div className="flex flex-wrap items-center justify-start gap-8 sm:gap-12 lg:gap-16 py-2">
            {CLIENT_LOGOS.map((logo) => (
              <LogoGraphic key={logo.src} logo={logo} />
            ))}
          </div>
        ) : (
          <div className="logo-marquee-wrap relative overflow-hidden py-3">
            <div className="overflow-hidden" style={EDGE_MASK_STYLE}>
              <div className="logo-marquee-track">
                <LogoHalfTrack />
                <LogoHalfTrack ariaHidden />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 md:w-36 backdrop-blur-[6px]"
              style={LEFT_BLUR_MASK_STYLE}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 md:w-36 backdrop-blur-[6px]"
              style={RIGHT_BLUR_MASK_STYLE}
            />
          </div>
        )}
      </div>
    </section>
  );
}
