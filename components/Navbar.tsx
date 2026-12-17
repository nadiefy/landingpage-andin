'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';
import { useLanguage, type Language } from '@/context/LanguageContext';
import { assetUrl } from '@/lib/assets';

function LanguageToggleBar() {
  const { language, setLanguage, t } = useLanguage();

  const options: { code: Language; label: string; ariaLabel: string }[] = [
    { code: 'id', label: 'ID', ariaLabel: t.nav.switchToId },
    { code: 'en', label: 'EN', ariaLabel: t.nav.switchToEn },
  ];

  return (
    <div
      role="group"
      aria-label={t.nav.langAria}
      className="flex items-center gap-0.5 rounded-full border border-primary/20 p-0.5"
    >
      {options.map(({ code, label, ariaLabel }) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            aria-label={ariaLabel}
            className={`inline-flex h-9 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold tracking-wide transition-colors transition-transform duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-primary hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navbar                                                                     */
/* -------------------------------------------------------------------------- */

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus = true) => {
    setMobileMenuOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu mobile sebagai dialog modal: kunci scroll, fokus masuk, fokus terjebak,
  // Escape menutup, dan otomatis menutup bila layar melebar ke desktop.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>(
          'button:not([disabled]):not([tabindex="-1"]), [role="radio"][tabindex="0"], a[href]'
        )
        ?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu(true);
        return;
      }
      if (e.key !== 'Tab') return;

      const dialog = dialogRef.current;
      const toggle = toggleRef.current;
      if (!dialog || !toggle) return;

      // Tombol hamburger/X tetap terlihat di atas overlay, jadi ikut dalam siklus fokus.
      const items = [
        toggle,
        ...Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]):not([tabindex="-1"]), [role="radio"][tabindex="0"]'
          )
        ),
      ];
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !items.includes(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const mq = window.matchMedia('(min-width: 768px)');
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', handleBreakpoint);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleBreakpoint);
    };
  }, [mobileMenuOpen, closeMenu]);

  const navLinks = [
    { name: t.nav.services, href: '#services' },
    { name: t.nav.fleet, href: '#fleet' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const langOptions = [
    { value: 'id' as const, label: 'ID', 'aria-label': t.nav.switchToId },
    { value: 'en' as const, label: 'EN', 'aria-label': t.nav.switchToEn },
  ];

  return (
    <>
      {/* Skip link: muncul saat difokus dengan keyboard. Target: id="main-content" di <main> pada page.tsx */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
      >
        {t.nav.skipToContent}
      </a>

      <div className="pointer-events-none fixed left-0 right-0 top-6 z-50 flex justify-center px-4 sm:px-6">
        <motion.header
          className={`pointer-events-auto w-full max-w-7xl rounded-full transition-all duration-300 ${
            scrolled
              ? 'border border-white/[0.111] bg-[linear-gradient(180deg,rgba(255,255,255,0.027)_0%,rgba(0,0,0,0.14)_100%)] px-5 py-3 backdrop-blur-[10px] backdrop-saturate-[1.85] backdrop-brightness-[1.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.081),inset_0_-1px_0_rgba(255,255,255,0.05),0_12px_32px_rgba(0,0,0,0.38)] sm:px-6'
              : 'border border-transparent bg-transparent px-5 py-4 sm:px-6'
          }`}
          initial={reduceMotion ? false : { y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative flex items-center justify-between">
            {/* Logo: nama aksesibel ada di link, gambar dekoratif */}
            <Link
              href="/"
              className="z-50 flex shrink-0 items-center overflow-visible rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              aria-label={t.nav.logoAria}
            >
              <Image
                src={assetUrl('/assets/pic/andinlogo-removebg.png')}
                alt=""
                width={400}
                height={120}
                className="h-8 w-auto origin-left scale-[1.2] object-contain md:h-10 md:scale-[1.3]"
                priority
              />
            </Link>

            {/* Desktop nav: dikunci di tengah supaya tidak ada layout shift */}
            <nav
              aria-label={t.nav.mainNavAria}
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative rounded-full px-4 py-2 text-sm font-medium text-primary transition-colors focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                >
                  <span className="relative z-10">{link.name}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 scale-50 rounded-full bg-primary/10 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>

            {/* Kontrol kanan: toggle bahasa, CTA, hamburger */}
            <div className="flex shrink-0 items-center gap-3">
              <div className="hidden shrink-0 sm:block">
                <LanguageToggleBar />
              </div>

              <Link
                href="#contact"
                className="hidden w-[164px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-primary py-2 text-sm font-medium text-primary-foreground transition-colors transition-transform duration-200 hover:bg-primary/90 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black md:flex"
              >
                <span>{t.nav.bookNow}</span>
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface text-primary"
                >
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>

              <GlassButton
                ref={toggleRef}
                size="md"
                material="clear"
                className="z-50 w-10 !px-0 md:hidden"
                icon={
                  mobileMenuOpen ? (
                    <X aria-hidden="true" />
                  ) : (
                    <Menu aria-hidden="true" />
                  )
                }
                onClick={() =>
                  mobileMenuOpen ? closeMenu(true) : setMobileMenuOpen(true)
                }
                aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              />
            </div>
          </div>
        </motion.header>
      </div>

      {/* Menu mobile (dialog modal) */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            ref={dialogRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.mobileMenuAria}
            initial={reduceMotion ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/90 p-6 backdrop-blur-2xl"
          >
            <div className="mb-8">
              <GlassTabs<Language>
                aria-label={t.nav.langAria}
                size="lg"
                value={language}
                onValueChange={setLanguage}
                className="border border-white/12 bg-neutral-900"
                highlightClassName="bg-neutral-700"
                options={langOptions}
              />
            </div>

            <nav
              aria-label={t.nav.mainNavAria}
              className="flex flex-col items-center gap-5 text-center"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-5 py-2 font-display text-2xl font-medium text-primary/80 transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                  onClick={() => closeMenu(false)}
                >
                  {link.name}
                </Link>
              ))}
              <GlassButton
                asChild
                size="lg"
                material="tinted"
                icon={<ArrowUpRight aria-hidden="true" />}
                className="mt-6 bg-primary text-primary-foreground"
              >
                <Link href="#contact" onClick={() => closeMenu(false)}>
                  {t.nav.bookNow}
                </Link>
              </GlassButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
