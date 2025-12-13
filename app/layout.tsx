import type React from 'react';
import type { Metadata } from 'next';
import { Geist_Mono, Lora } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

import { ThemeProvider } from '@/components/theme-provider';

import './globals.css';

const _lora = Lora({ subsets: ['latin'] });
const _geistMono = Geist_Mono({ subsets: ['cyrillic'] });

export const metadata: Metadata = {
  title: 'Nyx Studios | Modern Websites for Local Businesses',
  description:
    'A small but powerful startup helping local shops and small businesses get modern, professional websites that increase sales and visibility.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`antialiased relative ${_geistMono.className}`}>
        <div className='fixed inset-0 -z-20'>
          <div className='absolute inset-0 bg-linear-to-b from-background/70 via-background/40 to-background/80' />
          <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(218,164,91,0.08),transparent_70%)]' />
        </div>
        <ThemeProvider>
          {/* <LanguageProvider>{children}</LanguageProvider> */}
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
