import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import Header from '@/components/header';
import { ServiceCard } from '@/components/service-card';
import { ServiceCostCalculator } from '@/components/service-cost-calculator';
import { servicesData } from '@/lib/services-data';

const services = Object.values(servicesData).map(service => ({
  id: service.id,
  slug: service.slug,
  iconName: service.icon,
  title: service.title,
  description: service.shortDescription,
  features: service.features.slice(0, 5).map(f => f.title),
}));

export default function ServicesPage() {
  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* Hero */}
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl xl:leading-14 text-balance'>
                خدماتی که کسب‌وکار شما را متحول می‌کند
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                هر آنچه برای ساخت یک حضور قدرتمند در فضای آنلاین نیاز دارید. از
                طراحی تا اجرا و راه‌اندازی، همه‌چیز را حرفه‌ای و یکپارچه انجام
                می‌دهیم.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='grid gap-8 lg:grid-cols-2'>
              {services.map(service => (
                <ServiceCard
                  key={service.id}
                  id={service.id}
                  slug={service.slug}
                  iconName={service.iconName}
                  title={service.title}
                  description={service.description}
                  features={service.features}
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
