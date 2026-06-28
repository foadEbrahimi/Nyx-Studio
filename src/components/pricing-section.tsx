'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { useTranslation } from '@/hooks/useTranslation';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function PricingSection() {
  const { lang } = useLang();
  const t = useTranslation();
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.15,
  });

  const plans = t('PRICING.PLANS') as Array<{
    NAME: string;
    PRICE: string;
    DESCRIPTION: string;
    FEATURES: string[];
    POPULAR: boolean;
  }>;

  return (
    <section ref={sectionRef} id='pricing' className='py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
            {t('PRICING.TITLE')}
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            {t('PRICING.DESCRIPTION')}
          </p>
        </div>

        <div className='mt-16 grid gap-8 lg:grid-cols-3'>
          {plans.map((plan, index) => (
            <Card
              key={plan.NAME}
              className={`bg-card border-border relative group flex flex-col justify-between transition-all duration-500 hover:shadow-xl ${
                plan.POPULAR
                  ? 'ring-2 ring-accent hover:ring-accent/80 hover:shadow-accent/20'
                  : 'hover:border-accent/50 hover:shadow-accent/10'
              } ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : '0ms',
              }}
            >
              {plan.POPULAR && (
                <div className='absolute -top-3 left-1/2 -translate-x-1/2'>
                  <span className='rounded-full bg-accent px-4 py-1 text-xs font-medium text-accent-foreground flex items-center gap-1'>
                    <Sparkles className='size-3' />
                    {t('PRICING.BEST')}
                  </span>
                </div>
              )}

              <CardHeader className='text-center pb-4'>
                <CardTitle className='text-xl text-foreground'>
                  {plan.NAME}
                </CardTitle>
                <CardDescription className='text-muted-foreground'>
                  {plan.DESCRIPTION}
                </CardDescription>
                <div className='mt-4'>
                  <span className='text-4xl font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
                    {plan.PRICE}
                  </span>
                  <span className='text-muted-foreground'> {t('PRICING.ONETIME')}</span>
                </div>
              </CardHeader>

              <CardContent className='flex flex-col justify-between'>
                <ul className='space-y-3 mb-6'>
                  {plan.FEATURES.map((feature, featureIndex) => (
                    <li
                      key={feature}
                      className='flex items-start gap-3 transition-transform duration-300'
                      style={{ transitionDelay: `${featureIndex * 30}ms` }}
                    >
                      <Check className='size-5 shrink-0 text-accent mt-0.5' />
                      <span className='text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors'>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full mt-auto transition-all duration-300 ${
                    plan.POPULAR
                      ? 'bg-accent text-accent-foreground hover:bg-accent/90 group-hover:shadow-lg group-hover:shadow-accent/30'
                      : 'group-hover:border-accent group-hover:text-accent'
                  }`}
                  variant={plan.POPULAR ? 'default' : 'outline'}
                >
                  <Link href={`/${lang}/contact`}>{t('PRICING.START_PROJECT')}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className='text-sm text-muted-foreground'>
            {t('PRICING.CUSTOM')}{' '}
            <Link
              href={`/${lang}/contact`}
              className='text-accent hover:underline hover:text-accent/80 transition-colors'
            >
              {t('PRICING.CUSTOM_LINK')}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
