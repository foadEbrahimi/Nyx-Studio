'use client';

import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function CTASection() {
  const { lang } = useLang();
  const t = useTranslation();

  return (
    <section className='bg-card border-t border-border py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div className='mx-auto max-w-2xl text-center'>
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance'>
            {t('CTA.TITLE')}
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            {t('CTA.DESCRIPTION')}
          </p>
          <div className='mt-10'>
            <Button size='lg' asChild className='group'>
              <Link
                href={`/${lang}/contact`}
                className='flex items-center justify-center gap-2'
              >
                {t('CTA.BUTTON')}
                <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
