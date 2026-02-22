import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Geist_Mono, Lora } from 'next/font/google';
import type React from 'react';
import localFont from 'next/font/local';

import './globals.css';
import { LangProvider } from './_provider/LangContext';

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
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        dir={locale === 'fa' ? 'rtl' : 'ltr'}
        className={`antialiased ${_geistMono.className} ${ArtinFont.className}`}
      >
        <LangProvider initialLang={locale}>{children}</LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
