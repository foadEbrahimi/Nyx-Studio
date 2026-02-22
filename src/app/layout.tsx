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
  title: 'Nyx Studios | Modern Websites for Local Businesses',
  description:
    'A small but powerful startup helping local shops and small businesses get modern, professional websites that increase sales and visibility.',
};

export default async function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir='rtl' suppressHydrationWarning>
      <body
        className={`antialiased ${_geistMono.className} ${ArtinFont.className}`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
