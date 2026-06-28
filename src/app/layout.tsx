import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Geist_Mono, Lora } from 'next/font/google';
import type React from 'react';
import localFont from 'next/font/local';

import './globals.css';

const _lora = Lora({ subsets: ['latin'] });
const _geistMono = Geist_Mono({ subsets: ['cyrillic'] });

const ArtinFont = localFont({
  src: './_fonts/Estedad-Medium.ttf',
  variable: '--font-Artin',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Nyx Studios | وبسایت‌های مدرن برای کسب‌وکارهای محلی',
  description:
    'یک استارتاپ کوچک اما قدرتمند که به فروشگاه‌ها و کسب‌وکارهای کوچک کمک می‌کند وبسایت‌های مدرن و حرفه‌ای داشته باشند.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir='rtl'>
      <body
        className={`antialiased ${_geistMono.className} ${ArtinFont.className}`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
