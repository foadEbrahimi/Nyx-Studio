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
      <body className={`antialiased ${_geistMono.className}`}>
        {/* <ThemeProvider> */}
        {/* <LanguageProvider>{children}</LanguageProvider> */}
        {children}
        {/* </ThemeProvider> */}
        <Analytics />
      </body>
    </html>
  );
}
