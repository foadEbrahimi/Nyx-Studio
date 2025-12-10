import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ServiceCard } from '@/components/service-card';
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
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance'>
                Services That Transform Your Business
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed'>
                Everything you need to establish a powerful online presence.
                From design to deployment, we've got you covered.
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

        {/* Process Section */}
        <section className='bg-card border-y border-border py-20 lg:py-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Our Process
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                A streamlined approach that delivers results without the hassle.
              </p>
            </div>

            <div className='grid gap-8 lg:grid-cols-4'>
              {[
                {
                  step: '01',
                  title: 'Discovery',
                  desc: 'We learn about your business, goals, and target audience.',
                },
                {
                  step: '02',
                  title: 'Design',
                  desc: 'We create mockups and prototypes for your approval.',
                },
                {
                  step: '03',
                  title: 'Development',
                  desc: 'We build your website with clean, modern code.',
                },
                {
                  step: '04',
                  title: 'Launch',
                  desc: 'We deploy, test, and hand over your new website.',
                },
              ].map(item => (
                <div key={item.step} className='text-center'>
                  <div className='text-4xl font-bold text-accent'>
                    {item.step}
                  </div>
                  <h3 className='mt-4 text-lg font-semibold text-foreground'>
                    {item.title}
                  </h3>
                  <p className='mt-2 text-sm text-muted-foreground'>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
