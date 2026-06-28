'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Icon } from './icon';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { useTranslation } from '@/hooks/useTranslation';

interface ServiceCardProps {
  slug: string;
  iconName: string;
  title: string;
  description: string;
  features?: string[];
}

export function ServiceCard({
  slug,
  iconName,
  title,
  description,
  features,
}: ServiceCardProps) {
  const { lang } = useLang();
  const t = useTranslation();

  return (
    <Link href={`/${lang}/services/${slug}`} className='group'>
      <div className='h-full p-6 border border-border rounded-xl bg-card hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 flex flex-col'>
        <div className='flex items-start justify-between mb-4'>
          <Icon name={iconName} className='w-8 h-8 text-accent' />
        </div>

        <h3 className='text-lg font-semibold text-foreground group-hover:text-accent transition-colors'>
          {title}
        </h3>

        <p className='mt-3 text-sm text-muted-foreground grow'>{description}</p>

        {features && features.length > 0 && (
          <div className='mt-4 pt-4 border-t border-border/50'>
            <ul className='space-y-2'>
              {features.slice(0, 3).map(feature => (
                <li
                  key={feature}
                  className='text-xs text-muted-foreground flex items-center gap-2'
                >
                  <span className='size-1.5 rounded-full bg-accent' />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className='mt-6 pt-4 border-t border-border/50'>
          <Button
            asChild
            variant='outline'
            size='sm'
            className='w-full group/btn hover:bg-accent dark:hover:text-accent'
          >
            <span className='flex items-center justify-center gap-2'>
              {t('SERVICE_CARD.DETAILS')}
              <ArrowLeft className='w-4 h-4 transition-transform group-hover/btn:translate-x-1' />
            </span>
          </Button>
        </div>
      </div>
    </Link>
  );
}
