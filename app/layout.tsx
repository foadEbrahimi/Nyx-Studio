import type React from 'react';
import type { Metadata } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import './globals.css';

const _inter = Inter({ subsets: ['latin'] });
const _geistMono = Geist_Mono({ subsets: ['latin'] });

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
      <body className='font-sans antialiased'>
        <ThemeProvider>
          {/* <LanguageProvider>{children}</LanguageProvider> */}
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
