import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css'; // Global styles

// Nama variabel sengaja BUKAN --font-sans supaya tidak bentrok dengan token
// Tailwind. Pemetaannya ada di blok @theme pada globals.css.
const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Andin Transport — Sewa mobil mewah dan pengemudi di Surabaya',
  description:
    'Sewa mobil mewah dengan pengemudi berpengalaman di Surabaya. Tersedia Toyota Alphard, HiAce Premio, Innova Zenix, Fortuner, dan Mercedes-Benz Sprinter.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${geist.variable} dark`}>
      <body className="antialiased selection:bg-accent-warm selection:text-white" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
