import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import type React from 'react';
import localFont from 'next/font/local';
import { LangSetter } from './_provider/LangSetter';
import { LangProvider } from './_provider/LangContext';

const RokhFont = localFont({
  src: '../_fonts/RokhVFGX.ttf',
  variable: '--font-Rokh',
  weight: '100 900',
});
const SpaceFont = localFont({
  src: '../_fonts/SpaceGrotesk.ttf',
  variable: '--font-Space',
  weight: '100 900',
});

const metadataMap: Record<string, { title: string; description: string }> = {
  en: {
    title: 'Nyx Studios | Modern Websites for Local Businesses',
    description:
      'A small but powerful startup helping local shops and small businesses get modern, professional websites that increase sales and visibility.',
  },
  fa: {
    title: 'نیکس استودیو | وبسایت‌های مدرن برای کسب‌وکارهای محلی',
    description:
      'یک استارتاپ کوچک اما قدرتمند که به فروشگاه‌ها و کسب‌وکارهای کوچک کمک می‌کند وبسایت‌های مدرن و حرفه‌ای داشته باشند.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = metadataMap[locale] || metadataMap.en;
  return {
    title: m.title,
    description: m.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  return (
    <LangSetter locale={locale}>
      <LangProvider initialLang={locale}>
        <div
          dir={locale === 'fa' ? 'rtl' : 'ltr'}
          lang={locale}
          className={`antialiased ${SpaceFont.variable} ${RokhFont.variable}`}
        >
          {children}
          <Analytics />
        </div>
      </LangProvider>
    </LangSetter>
  );
}
