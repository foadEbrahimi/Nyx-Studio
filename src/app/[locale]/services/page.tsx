'use client';

import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import Header from '@/components/header';
import { ServiceCard } from '@/components/service-card';
import { ServiceCostCalculator } from '@/components/service-cost-calculator';
import { useTranslation } from '@/hooks/useTranslation';

const serviceKeys = ['design', 'redesign', 'ecommerce', 'branding', 'maintenance'] as const;

export default function ServicesPage() {
  const t = useTranslation();

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl xl:leading-14 text-balance'>
                {t('SERVICES_PAGE.HERO_TITLE')}
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                {t('SERVICES_PAGE.HERO_DESC')}
              </p>
            </div>
          </div>
        </section>

        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='grid gap-8 lg:grid-cols-2'>
              {serviceKeys.map(key => (
                <ServiceCard
                  key={key}
                  slug={
                    key === 'design' ? 'web-design' :
                    key === 'redesign' ? 'website-redesign' :
                    key === 'ecommerce' ? 'ecommerce-setup' :
                    key === 'branding' ? 'branding-uiux' :
                    'maintenance-support'
                  }
                  iconName={
                    key === 'design' ? 'palette' :
                    key === 'redesign' ? 'refreshCw' :
                    key === 'ecommerce' ? 'shoppingCart' :
                    key === 'branding' ? 'sparkles' :
                    'wrench'
                  }
                  title={t(`SERVICE_DATA.${key.toUpperCase()}.TITLE`)}
                  description={t(`SERVICE_DATA.${key.toUpperCase()}.SHORT_DESC`)}
                  features={(t(`SERVICE_DATA.${key.toUpperCase()}.FEATURES`) as Array<{ TITLE: string }> || []).slice(0, 5).map(f => f.TITLE)}
                />
              ))}
            </div>
          </div>
        </section>

        <ServiceCostCalculator />

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
