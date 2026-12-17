'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import {
  UsersFour,
  Suitcase,
  CheckCircle,
  WhatsappLogo,
  CaretLeft,
  CaretRight,
} from '@phosphor-icons/react';

import { useLanguage } from '@/context/LanguageContext';
import { assetUrl } from '@/lib/assets';

type FleetImage = {
  src: string;
  /** Titik fokus crop (CSS object-position). Geser supaya mobil tidak terpotong. */
  position?: string;
};

type FleetCar = {
  id: string;
  name: string;
  category: string;
  seats: number;
  luggage: string;
  amenities: string[];
  images: FleetImage[];
};

const fleet: FleetCar[] = [
  {
    id: 'alphard-executive-2025',
    name: 'Toyota Alphard Executive Lounge 2025',
    category: 'PREMIUM MPV',
    seats: 7,
    luggage: '3 large suitcases',
    amenities: ['Reclining captain seats', 'Climate zones', 'Privacy curtains'],
    images: [
      { src: assetUrl('/assets/pic/fleet-section/alphard-1.webp') },
      { src: assetUrl('/assets/pic/fleet-section/alphard-2.webp') },
    ],
  },
  {
    id: 'hiace-premio-2025',
    name: 'Toyota HiAce Premio 2025',
    category: 'GROUP TRANSPORT',
    seats: 12,
    luggage: '6 large suitcases',
    amenities: ['Individual AC vents', 'USB ports', 'Wide aisle'],
    images: [
      { src: assetUrl('/assets/pic/fleet-section/hiace-1.webp') },
      { src: assetUrl('/assets/pic/fleet-section/hiace-2.webp') },
    ],
  },
  {
    id: 'innova-zenix-2025',
    name: 'Toyota Innova Zenix 2025',
    category: 'EXECUTIVE MPV',
    seats: 7,
    luggage: '3 large suitcases',
    amenities: ['Leather interior', 'Rear AC', 'Quiet cabin'],
    images: [
      // Mobil ada di bagian bawah frame: geser fokus crop ke bawah.
      { src: assetUrl('/assets/pic/fleet-section/innova-1.webp'), position: 'center 85%' },
      { src: assetUrl('/assets/pic/fleet-section/innova-2.webp') },
    ],
  },
  {
    id: 'fortuner-2025',
    name: 'Toyota Fortuner 2025',
    category: 'EXECUTIVE SUV',
    seats: 7,
    luggage: '4 large suitcases',
    amenities: ['4x4 capability', 'JBL sound system', 'Ventilated seats'],
    images: [
      { src: assetUrl('/assets/pic/fleet-section/fortuner-1.webp') },
      { src: assetUrl('/assets/pic/fleet-section/fortuner-2.webp') },
    ],
  },
  {
    id: 'sprinter-executive-2025',
    name: 'Mercedes Benz Sprinter 2025',
    category: 'LUXURY SHUTTLE',
    seats: 7,
    luggage: '5 large suitcases',
    amenities: ['Captain chair leather seats', 'Rear climate control', 'USB-C ports'],
    images: [
      { src: assetUrl('/assets/pic/fleet-section/sprinter-1.webp') },
      { src: assetUrl('/assets/pic/fleet-section/sprinter-2.webp') },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Card                                                                       */
/* -------------------------------------------------------------------------- */

function CarCard({ car, index, total }: { car: FleetCar; index: number; total: number }) {
  const [currentImage, setCurrentImage] = useState(0);
  const { t } = useLanguage();

  const whatsappNumber = '6281219996055';
  const message = encodeURIComponent(t.fleet.waTemplate(car.name));
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  const carData =
    t.fleet.cars[car.id as keyof typeof t.fleet.cars] || {
      category: car.category,
      luggage: car.luggage,
      amenities: car.amenities,
    };

  const imageCount = car.images.length;
  const hasMultiple = imageCount > 1;
  const image = car.images[currentImage];

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % imageCount);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + imageCount) % imageCount);

  const overlayButton =
    'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';

  return (
    <div
      role="group"
      aria-roledescription={t.fleet.slideRoledesc}
      aria-label={t.fleet.slideLabel(index + 1, total)}
      data-fleet-card
      className="relative flex w-[78vw] shrink-0 snap-start flex-col sm:w-[380px]"
    >
      {/* Foto */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-surface">
        <Image
          key={image.src}
          src={image.src}
          alt={t.fleet.imageAlt(car.name, currentImage + 1, imageCount)}
          fill
          loading="lazy"
          className="object-cover"
          style={{ objectPosition: image.position ?? 'center' }}
          sizes="(max-width: 640px) 78vw, 380px"
        />

        {hasMultiple && (
          <>
            {/* Panah selalu terlihat (tidak lagi bergantung pada hover) dan berukuran 44px */}
            <button
              type="button"
              onClick={prevImage}
              className={`${overlayButton} left-3`}
              aria-label={t.fleet.prevImage}
            >
              <CaretLeft weight="bold" className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className={`${overlayButton} right-3`}
              aria-label={t.fleet.nextImage}
            >
              <CaretRight weight="bold" className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Indikator foto: bisa diklik, area tap 44px, ada gradasi gelap agar terbaca di foto terang */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-linear-to-t from-black/60 to-transparent pt-8">
              {car.images.map((img, idx) => {
                const active = idx === currentImage;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setCurrentImage(idx)}
                    aria-label={t.fleet.photoGoTo(idx + 1)}
                    aria-current={active ? 'true' : undefined}
                    className="pointer-events-auto flex h-11 w-9 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1 rounded-full transition-all duration-200 ${active ? 'w-6 bg-white' : 'w-3 bg-white/55'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Diumumkan ke screen reader setiap foto berganti */}
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {t.fleet.photoCounter(currentImage + 1, imageCount)}
            </p>
          </>
        )}
      </div>

      {/* Info */}
      <div className="mt-6">
        {/* min-h menyisihkan ruang 2 baris supaya semua card sejajar */}
        <h3 className="min-h-[2.3em] font-display text-xl font-medium leading-[1.15] tracking-tight text-white sm:text-2xl text-balance">
          {car.name}
        </h3>

        <div className="mt-3">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-zinc-300">
            {carData.category}
          </span>
        </div>

        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-zinc-300">
          <li className="flex items-center gap-2">
            <UsersFour className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
            <span>
              {car.seats} {t.fleet.seatsUnit}
            </span>
          </li>
          <li className="flex items-center gap-2">
            <Suitcase className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
            <span>{carData.luggage}</span>
          </li>
        </ul>

        <ul className="mt-5 flex flex-col gap-3">
          {carData.amenities.map((amenity) => (
            <li
              key={amenity}
              className="flex items-start gap-2.5 text-[15px] leading-snug text-zinc-300"
            >
              <CheckCircle
                className="mt-[3px] h-4 w-4 shrink-0 text-zinc-400"
                aria-hidden="true"
              />
              <span>{amenity}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA selalu menempel di dasar card */}
      <div className="mt-auto pt-6">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-zinc-200 hover:shadow-lg hover:shadow-white/5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          aria-label={`${t.fleet.reserveBtn} — ${car.name} ${t.fleet.newTab}`}
        >
          <WhatsappLogo
            className="h-5 w-5 transition-transform group-hover/btn:scale-110"
            weight="fill"
            aria-hidden="true"
          />
          {t.fleet.reserveBtn}
        </a>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function Fleet() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationKey, setAnimationKey] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  // Ulangi animasi highlight saat pengunjung menuju #fleet.
  useEffect(() => {
    const handleReplay = () => setAnimationKey((prev) => prev + 1);

    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.getAttribute('href') === '#fleet') {
        handleReplay();
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === '#fleet') {
        handleReplay();
      }
    };

    document.addEventListener('click', handleLinkClick);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      document.removeEventListener('click', handleLinkClick);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Lacak ujung carousel untuk men-disable panah header.
  const updateEdges = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // Geser tepat satu card (lebar card + gap 20px).
  const scrollByCard = (direction: 1 | -1) => {
    const el = containerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-fleet-card]');
    const step = (card?.offsetWidth ?? 380) + 20;
    el.scrollBy({ left: direction * step, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const arrowClass =
    'flex h-12 w-12 items-center justify-center rounded-full border border-zinc-700 text-white transition-all duration-200 hover:border-zinc-400 hover:bg-zinc-900 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-zinc-700 disabled:hover:bg-transparent';

  return (
    <section
      className="relative w-full overflow-x-clip bg-black py-24 scroll-mt-20 lg:scroll-mt-0 lg:py-32"
      id="fleet"
      aria-labelledby="fleet-heading"
    >
      {/* Header */}
      <div className="mx-auto mb-12 flex max-w-7xl flex-col justify-between gap-8 px-6 md:flex-row md:items-end md:px-12 lg:px-20">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-6 bg-primary/40" aria-hidden="true" />
            <span className="text-sm font-medium uppercase tracking-widest text-primary/80">
              {t.fleet.eyebrow}
            </span>
          </div>
          <h2
            id="fleet-heading"
            className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-5xl"
          >
            {t.fleet.titlePrefix}
            <span className="relative inline-block">
              <motion.span
                key={animationKey}
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[0.15em] -top-[0.15em] origin-left bg-accent-warm"
                initial={{ scaleX: reduceMotion ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: reduceMotion ? 0 : 2.5, ease: [0.16, 1, 0.3, 1] }}
              />
              <span className="relative z-10">{t.fleet.titleHighlight}</span>
            </span>
          </h2>
        </div>

        <motion.div
          className="hidden gap-2 md:flex"
          initial={reduceMotion ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={edges.start}
            className={arrowClass}
            aria-label={t.fleet.scrollLeft}
          >
            <CaretLeft className="h-5 w-5" weight="bold" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={edges.end}
            className={arrowClass}
            aria-label={t.fleet.scrollRight}
          >
            <CaretRight className="h-5 w-5" weight="bold" aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      {/* Carousel */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        <div className="relative w-full">
          <div className="relative left-[50%] -ml-[50vw] w-[100vw]">
            {/*
              Padding kiri/kanan menggantikan spacer lama (w-6/12/20 + gap 20px),
              jadi posisi card pertama tetap sama. scroll-pl menyamakan titik snap.
              tabIndex=0 agar pengguna keyboard bisa menggeser dengan tombol panah.
            */}
            <div
              ref={containerRef}
              onScroll={updateEdges}
              role="region"
              aria-roledescription={t.fleet.carouselRoledesc}
              aria-label={t.fleet.carouselLabel}
              tabIndex={0}
              className="flex touch-manipulation snap-x snap-mandatory scroll-pl-11 gap-5 overflow-x-auto overscroll-x-contain pb-10 ps-11 pe-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-400 md:scroll-pl-17 md:ps-17 md:pe-17 lg:scroll-pl-25 lg:ps-25 lg:pe-25 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {fleet.map((car, index) => (
                <CarCard key={car.id} car={car} index={index} total={fleet.length} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
