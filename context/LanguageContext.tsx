'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type Language = 'id' | 'en';

export const translations = {
  id: {
    meta: {
      title: 'Andin Transport — Sewa mobil mewah dan pengemudi di Surabaya',
      description:
        'Sewa mobil mewah dengan pengemudi berpengalaman di Surabaya. Tersedia Toyota Alphard, HiAce Premio, Innova Zenix, Fortuner, dan Mercedes-Benz Sprinter.',
    },
    nav: {
      services: 'Layanan',
      fleet: 'Armada',
      about: 'Tentang kami',
      contact: 'Kontak',
      bookNow: 'Pesan sekarang',
      menuOpen: 'Buka menu navigasi',
      menuClose: 'Tutup menu navigasi',
      langAria: 'Pilihan bahasa',
      // Nama aksesibel harus memuat teks yang terlihat ("ID" / "EN").
      switchToId: 'ID — Bahasa Indonesia',
      switchToEn: 'EN — English',
      skipToContent: 'Lewati ke konten utama',
      mainNavAria: 'Navigasi utama',
      logoAria: 'Andin Transport, kembali ke beranda',
      mobileMenuAria: 'Menu navigasi',
    },
    hero: {
      headline: 'Mobil mewah, pengemudi berpengalaman',
      cta: 'Lihat pilihan armada',
    },
    clients: {
      eyebrow: 'Dipercaya oleh',
      regionAria: 'Klien korporasi kami',
    },
    services: {
      eyebrow: 'Layanan unggulan',
      titlePrefix: 'Layanan untuk ',
      titleHighlight: 'setiap perjalanan',
      items: [
        {
          title: 'Jadwal fleksibel',
          desc: 'Pilih sewa harian, mingguan, atau bulanan sesuai rencana Anda. Cocok untuk agenda kerja, tim produksi, hingga perjalanan wisata.',
        },
        {
          title: 'Layanan pengemudi',
          desc: 'Pengemudi kami berseragam rapi dan hafal rute kota hingga bandara. Perjalanan Anda tepat waktu, nyaman, dan terjaga privasinya.',
        },
        {
          title: 'Siaga 24 jam',
          desc: 'Tim kami siaga 24 jam untuk bantuan darurat di jalan, perubahan rute, dan penggantian mobil cepat jika dibutuhkan.',
        },
      ],
    },
    fleet: {
      eyebrow: 'Pilihan kendaraan',
      titlePrefix: 'Pilihan armada ',
      titleHighlight: 'siap jalan',
      scrollLeft: 'Geser ke kiri',
      scrollRight: 'Geser ke kanan',
      prevImage: 'Foto sebelumnya',
      nextImage: 'Foto berikutnya',
      seatsUnit: 'kursi',
      reserveBtn: 'Pesan lewat WhatsApp',
      newTab: '(membuka tab baru)',
      carouselLabel: 'Daftar pilihan armada',
      carouselRoledesc: 'galeri geser',
      slideRoledesc: 'kartu',
      slideLabel: (index: number, total: number) => `Mobil ${index} dari ${total}`,
      photoCounter: (index: number, total: number) => `Foto ${index} dari ${total}`,
      photoGoTo: (index: number) => `Lihat foto ${index}`,
      imageAlt: (name: string, index: number, total: number) =>
        total > 1 ? `${name}, foto ${index} dari ${total}` : name,
      waTemplate: (carName: string) =>
        `Halo, saya ingin menyewa ${carName}. Apakah unitnya tersedia dan berapa tarifnya?`,
      cars: {
        'alphard-executive-2025': {
          category: 'MPV premium',
          luggage: '3 koper besar',
          amenities: ['Kursi captain elektrik', 'AC multi-zona', 'Tirai privasi'],
        },
        'hiace-premio-2025': {
          category: 'Mobil rombongan',
          luggage: '6 koper besar',
          amenities: ['AC di setiap baris', 'Colokan USB', 'Lorong kabin luas'],
        },
        'innova-zenix-2025': {
          category: 'MPV eksekutif',
          luggage: '3 koper besar',
          amenities: ['Jok kulit', 'AC kabin belakang', 'Kabin senyap'],
        },
        'fortuner-2025': {
          category: 'SUV eksekutif',
          luggage: '4 koper besar',
          amenities: ['Penggerak 4x4', 'Audio JBL', 'Kursi berventilasi'],
        },
        'sprinter-executive-2025': {
          category: 'Minibus mewah',
          luggage: '5 koper besar',
          amenities: ['Kursi captain berbahan kulit', 'Pengatur AC belakang', 'Colokan USB-C'],
        },
      },
    },
    about: {
      eyebrow: 'Tentang kami',
      titlePrefix: 'Perjalanan nyaman untuk ',
      titleHighlight: 'setiap agenda Anda',
      p1: 'Proses sewa di sini mudah dan tepat waktu. Kami merawat seluruh mobil secara rutin agar kabin selalu bersih, nyaman, dan siap jalan.',
      p2: 'Anda cukup memesan lewat WhatsApp, lalu kami mengantar mobil langsung ke lokasi Anda. Tim kami menyiapkan semuanya agar perjalanan Anda berjalan lancar.',
      imageAlts: [
        'Tampilan luar mobil mewah',
        'Interior kabin mobil mewah',
        'Detail bodi mobil mewah',
      ],
    },
    cta: {
      eyebrow: 'Hubungi kami',
      heading: 'Siap melayani perjalanan Anda',
      desc: 'Hubungi kami untuk memesan mobil dan mendiskusikan rute perjalanan. Anda juga bisa membagikan pengalaman di ulasan Google.',
      headquarters: 'Kantor pusat',
      addressLocation: 'Surabaya, Jawa Timur\nIndonesia',
      waButton: 'Hubungi lewat WhatsApp',
      reviewButton: 'Tulis ulasan',
      mapTitle: 'Peta lokasi kantor Andin Transport di Surabaya',
    },
    footer: {
      company: 'Perusahaan',
      legal: 'Ketentuan',
      social: 'Media sosial',
      fleet: 'Armada',
      services: 'Layanan',
      about: 'Tentang kami',
      contact: 'Kontak',
      terms: 'Syarat dan ketentuan',
      privacy: 'Kebijakan privasi',
      cookies: 'Kebijakan cookie',
      rights: 'Hak cipta dilindungi.',
    },
  },
  en: {
    meta: {
      title: 'Andin Transport - Luxury Car Rental in Surabaya & Professional Chauffeurs',
      description:
        'Luxury car rental with professional chauffeurs in Surabaya. Toyota Alphard, HiAce Premio, Innova Zenix, Fortuner, and Mercedes-Benz Sprinter.',
    },
    nav: {
      services: 'Services',
      fleet: 'Fleet',
      about: 'About Us',
      contact: 'Contact',
      bookNow: 'Book Now',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langAria: 'Language Selection',
      switchToId: 'ID – Bahasa Indonesia',
      switchToEn: 'EN – English',
      skipToContent: 'Skip to main content',
      mainNavAria: 'Main navigation',
      logoAria: 'Andin Transport, go to homepage',
      mobileMenuAria: 'Navigation menu',
    },
    hero: {
      headline: 'Premium Fleet. Professional Chauffeurs.',
      cta: 'Explore Our Fleet',
    },
    clients: {
      eyebrow: 'Trusted by',
      regionAria: 'Our corporate clients',
    },
    services: {
      eyebrow: 'Featured Services',
      titlePrefix: 'Tailored transport for ',
      titleHighlight: 'every journey',
      items: [
        {
          title: 'Flexible Scheduling',
          desc: 'Daily, weekly, or monthly rentals tailored to your itinerary. Total control for executive travel, production crews, or luxury tours.',
        },
        {
          title: 'Chauffeur Service',
          desc: 'Uniformed, vetted drivers for city routes and airport transfers. Travel on time with guaranteed privacy and comfort.',
        },
        {
          title: '24/7 Roadside Support',
          desc: 'Round-the-clock operational support for roadside assistance, route adjustments, and rapid vehicle replacements.',
        },
      ],
    },
    fleet: {
      eyebrow: 'Our Collection',
      titlePrefix: 'The exclusive ',
      titleHighlight: 'fleet',
      scrollLeft: 'Scroll left',
      scrollRight: 'Scroll right',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      seatsUnit: 'Seats',
      reserveBtn: 'Reserve via WhatsApp',
      newTab: '(opens in a new tab)',
      carouselLabel: 'Vehicle fleet',
      carouselRoledesc: 'carousel',
      slideRoledesc: 'slide',
      slideLabel: (index: number, total: number) => `Vehicle ${index} of ${total}`,
      photoCounter: (index: number, total: number) => `Photo ${index} of ${total}`,
      photoGoTo: (index: number) => `Go to photo ${index}`,
      imageAlt: (name: string, index: number, total: number) =>
        total > 1 ? `${name}, photo ${index} of ${total}` : name,
      waTemplate: (carName: string) =>
        `Hello, I am interested in renting the ${carName}. Could you provide availability and rates?`,
      cars: {
        'alphard-executive-2025': {
          category: 'PREMIUM MPV',
          luggage: '3 large suitcases',
          amenities: ['Reclining captain seats', 'Climate zones', 'Privacy curtains'],
        },
        'hiace-premio-2025': {
          category: 'GROUP TRANSPORT',
          luggage: '6 large suitcases',
          amenities: ['Individual AC vents', 'USB charging ports', 'Wide cabin aisle'],
        },
        'innova-zenix-2025': {
          category: 'EXECUTIVE MPV',
          luggage: '3 large suitcases',
          amenities: ['Leather interior', 'Rear AC controls', 'Quiet cabin acoustics'],
        },
        'fortuner-2025': {
          category: 'EXECUTIVE SUV',
          luggage: '4 large suitcases',
          amenities: ['4x4 capability', 'JBL sound system', 'Ventilated seats'],
        },
        'sprinter-executive-2025': {
          category: 'LUXURY SHUTTLE',
          luggage: '5 large suitcases',
          amenities: ['Captain chair leather seats', 'Rear climate control', 'USB-C ports'],
        },
      },
    },
    about: {
      eyebrow: 'About Us',
      titlePrefix: 'Refined travel tailored for ',
      titleHighlight: 'your schedule',
      p1: 'We provide punctual, dependable car rentals with a fleet maintained to the highest standards of safety, cleanliness, and performance.',
      p2: 'From fast WhatsApp booking to on-time vehicle delivery at your doorstep, our team handles every detail for an effortless journey.',
      imageAlts: ['Premium sports car', 'Luxury car interior', 'Sleek car exterior'],
    },
    cta: {
      eyebrow: 'Get In Touch',
      heading: 'Ready for your next journey',
      desc: 'Contact our team for vehicle reservations and custom route planning, or share your travel experience on Google Reviews.',
      headquarters: 'Headquarters',
      addressLocation: 'Surabaya, East Java\nIndonesia',
      waButton: 'Chat on WhatsApp',
      reviewButton: 'Leave a Review',
      mapTitle: 'Map of Andin Transport office in Surabaya',
    },
    footer: {
      company: 'Company',
      legal: 'Legal',
      social: 'Social Links',
      fleet: 'Our Fleet',
      services: 'Services',
      about: 'About Us',
      contact: 'Contact',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      rights: 'All rights reserved.',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof translations)['id'];
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'id',
  setLanguage: () => { },
  t: translations.id,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('id');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('andin_lang') as Language | null;
      if (saved === 'id' || saved === 'en') {
        setLanguageState(saved);
      }
    } catch {
      // Ignore localStorage read errors
    }
  }, []);

  const t = translations[language];

  // Sinkronkan <html lang>, <title>, dan meta description dengan bahasa aktif
  // supaya screen reader memakai aksen yang benar dan tab browser ikut berganti.
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description);
  }, [language, t]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('andin_lang', lang);
    } catch {
      // Ignore localStorage write errors
    }
  }, []);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
