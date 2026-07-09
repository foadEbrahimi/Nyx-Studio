'use client';

import { useTranslation } from '@/hooks/useTranslation';

export function StatsSection() {
  const t = useTranslation();

  const stats = [
    {
      value: '50+',
      label: t('STATS.WEBSITES'),
      description: t('STATS.WEBSITES_DESC'),
    },
    {
      value: '98%',
      label: t('STATS.SATISFACTION'),
      description: t('STATS.SATISFACTION_DESC'),
    },
    {
      value: t('STATS.DELIVERY'),
      label: t('STATS.DELIVERY_LABEL'),
      description: t('STATS.DELIVERY_DESC'),
    },
    {
      value: t('STATS.GROWTH'),
      label: t('STATS.GROWTH_LABEL'),
      description: t('STATS.GROWTH_DESC'),
    },
  ];

  return (
    <section className='border-y border-border bg-card'>
      <div className='mx-auto max-w-7xl px-6 py-16 lg:px-8'>
        <div className='grid grid-cols-2 gap-8 lg:grid-cols-4'>
          {stats.map(stat => (
            <div key={stat.label} className='text-center'>
              <div className='text-3xl font-bold text-foreground lg:text-4xl'>
                {stat.value}
              </div>
              <div className='mt-1 text-sm font-medium text-foreground'>
                {stat.label}
              </div>
              <div className='text-xs text-muted-foreground'>
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
