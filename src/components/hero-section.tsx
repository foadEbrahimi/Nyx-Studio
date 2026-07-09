'use client';

import { useLang } from '@/app/[locale]/_provider/LangContext';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function HeroSection() {
  const { lang } = useLang();
  const t = useTranslation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className='relative overflow-hidden min-h-screen flex items-center justify-center'>
      <div className='mx-auto max-w-6xl px-6 lg:px-8 w-full pt-20 lg:pt-8'>
        <div className='mx-auto max-w-3xl text-center'>
          {/* Badge */}
          <div
            className={`mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm text-accent transition-all duration-500 ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-2'
            }`}
          >
            <Zap className='size-4' />
            <span>{t('HERO.BADGE')}</span>
          </div>

          {/* Title */}
          <h1
            className={`text-4xl font-black tracking-tight xl:leading-20 text-foreground sm:text-6xl lg:text-7xl transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {t('HERO.TITLE_1')}{' '}
            <span className='text-accent relative inline-block'>
              {t('HERO.TITLE_2')}
              <span
                className={`absolute -bottom-4 left-0 h-[3px] bg-accent/40 rounded-full transition-all duration-700 ${
                  isLoaded ? 'w-full' : 'w-0'
                }`}
              />
            </span>
          </h1>

          {/* Subtext */}
          <p
            className={`mt-10 text-lg leading-relaxed text-muted-foreground lg:text-xl transition-all duration-700 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {t('HERO.DESCRIPTION')}
          </p>

          {/* CTA */}
          <div
            className={`mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Button
              size='lg'
              asChild
              className='group bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300'
            >
              <Link
                href={`/${lang}/contact`}
                className='flex items-center font-semibold'
              >
                {t('HERO.CTA')}
                <ArrowRight className='ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1' />
              </Link>
            </Button>

            <Button
              size='lg'
              variant='outline'
              asChild
              className='border-accent/30 hover:border-accent hover:bg-accent/5 transition-all duration-300'
            >
              <Link href={`/${lang}/portfolio`}>{t('HERO.PORTFOLIO')}</Link>
            </Button>
          </div>

          {/* Trust line */}
          <div
            className={`mt-8 text-sm text-muted-foreground transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {t('HERO.TRUST')}
          </div>
        </div>
      </div>
    </section>
  );
}
