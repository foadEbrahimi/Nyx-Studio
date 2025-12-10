'use client';

import { AnimatedBackground } from '@/components/animated-background';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { getIcon } from '@/lib/icon-map';
import type { ServiceData } from '@/lib/services-data';
import { ArrowRight, Check, ExternalLink, Quote } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function PortfolioCard({
  project,
  index,
}: {
  project: ServiceData['portfolio'][0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }}
    >
      <Card className='bg-card border-border overflow-hidden group hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 h-full'>
        <div className='relative aspect-video overflow-hidden bg-secondary'>
          <Image
            src={project.image || '/placeholder.svg'}
            alt={project.name}
            fill
            className='object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75'
          />
          <div className='absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-all duration-500 flex items-center justify-center'>
            <div className='opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100'>
              <div className='bg-background/90 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2 text-foreground font-medium'>
                <ExternalLink className='size-4' />
                View Details
              </div>
            </div>
          </div>
          <div className='absolute inset-0 bg-gradient-to-t from-card/90 to-transparent' />
          <div className='absolute bottom-4 left-4 right-4'>
            <div className='flex flex-wrap gap-2'>
              {project.tags.map(tag => (
                <Badge
                  key={tag}
                  variant='secondary'
                  className='bg-secondary/80 text-foreground text-xs hover:bg-accent/80 hover:text-accent-foreground transition-colors cursor-default'
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <CardContent className='p-6'>
          <div className='flex items-start justify-between gap-4'>
            <div>
              <p className='text-sm text-accent font-medium'>
                {project.category}
              </p>
              <h3 className='mt-1 text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300'>
                {project.name}
              </h3>
            </div>
          </div>
          <p className='mt-3 text-sm text-muted-foreground leading-relaxed'>
            {project.description}
          </p>

          {/* Results Badge */}
          <div className='mt-4 pt-4 border-t border-border group-hover:border-accent/30 transition-colors'>
            <span className='text-lg font-bold text-accent'>
              {project.results}
            </span>
          </div>

          {/* Testimonial */}
          {project.testimonial && (
            <div className='mt-4 pt-4 border-t border-border/50'>
              <div className='flex gap-3'>
                <Quote className='size-5 text-accent shrink-0 mt-0.5' />
                <div>
                  <p className='text-sm text-muted-foreground italic leading-relaxed'>
                    "{project.testimonial}"
                  </p>
                  <p className='mt-2 text-xs text-accent font-medium'>
                    {project.client}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function ServicePageTemplate({ service }: { service: ServiceData }) {
  const { ref: heroRef, isVisible: heroVisible } =
    useScrollAnimation<HTMLElement>({ threshold: 0.3 });
  const { ref: featuresRef, isVisible: featuresVisible } =
    useScrollAnimation<HTMLElement>({ threshold: 0.1 });
  const { ref: processRef, isVisible: processVisible } =
    useScrollAnimation<HTMLElement>({ threshold: 0.1 });

  const IconComponent = getIcon(service.icon);

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* Hero Section */}
        <section
          ref={heroRef}
          className='relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden'
        >
          <AnimatedBackground />
          <div className='absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background pointer-events-none' />

          <div className='relative mx-auto max-w-7xl px-6 lg:px-8'>
            <div
              className={`mx-auto max-w-3xl text-center transition-all duration-700 ${
                heroVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className='mb-6 flex justify-center'>
                <div className='flex size-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20'>
                  <IconComponent className='size-8 text-accent' />
                </div>
              </div>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance'>
                {service.heroTitle}
              </h1>
              <p className='mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto'>
                {service.heroSubtitle}
              </p>
              <div className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'>
                <Button size='lg' asChild className='group'>
                  <Link href='/contact'>
                    Get Started
                    <ArrowRight className='ml-2 size-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </Button>
                <Button size='lg' variant='outline' asChild>
                  <Link href='#portfolio'>View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section
          ref={featuresRef}
          className='py-20 lg:py-28 bg-card border-y border-border'
        >
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div
              className={`text-center mb-16 transition-all duration-700 ${
                featuresVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                What's Included
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                Everything you need for a successful{' '}
                {service.title.toLowerCase()} project.
              </p>
            </div>

            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {service.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`p-6 rounded-xl bg-background border border-border hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 transition-all duration-500 ${
                    featuresVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: featuresVisible
                      ? `${index * 100}ms`
                      : '0ms',
                  }}
                >
                  <div className='flex items-start gap-4'>
                    <div className='shrink-0 flex size-10 items-center justify-center rounded-lg bg-accent/10'>
                      <Check className='size-5 text-accent' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-foreground'>
                        {feature.title}
                      </h3>
                      <p className='mt-2 text-sm text-muted-foreground leading-relaxed'>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section ref={processRef} className='py-20 lg:py-28'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div
              className={`text-center mb-16 transition-all duration-700 ${
                processVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Our Process
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                A proven approach that delivers exceptional results every time.
              </p>
            </div>

            <div className='relative'>
              {/* Connection Line */}
              <div className='hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent' />

              <div className='grid gap-8 lg:grid-cols-5'>
                {service.process.map((step, index) => (
                  <div
                    key={step.step}
                    className={`relative text-center transition-all duration-700 ${
                      processVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-8'
                    }`}
                    style={{
                      transitionDelay: processVisible
                        ? `${index * 150}ms`
                        : '0ms',
                    }}
                  >
                    <div className='relative inline-flex'>
                      <div className='text-4xl font-bold text-accent'>
                        {step.step}
                      </div>
                      {/* Dot on the line */}
                      <div className='hidden lg:block absolute -bottom-6 left-1/2 -translate-x-1/2 size-3 rounded-full bg-accent' />
                    </div>
                    <h3 className='mt-8 lg:mt-12 text-lg font-semibold text-foreground'>
                      {step.title}
                    </h3>
                    <p className='mt-2 text-sm text-muted-foreground leading-relaxed'>
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section
          id='portfolio'
          className='py-20 lg:py-28 bg-card border-y border-border'
        >
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Featured Projects
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                Real results from real clients. See how we've delivered{' '}
                {service.title.toLowerCase()} excellence.
              </p>
            </div>

            <div className='grid gap-8 lg:grid-cols-2'>
              {service.portfolio.map((project, index) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>

            <div className='mt-12 text-center'>
              <Button variant='outline' size='lg' asChild>
                <Link href='/portfolio'>
                  View All Projects
                  <ArrowRight className='ml-2 size-4' />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className='py-20 lg:py-28'>
          <div className='mx-auto max-w-3xl px-6 lg:px-8'>
            <div className='text-center mb-12'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Frequently Asked Questions
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                Common questions about our {service.title.toLowerCase()}{' '}
                services.
              </p>
            </div>

            <Accordion type='single' collapsible className='w-full'>
              {service.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className='border-border'
                >
                  <AccordionTrigger className='text-left text-foreground hover:text-accent'>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className='text-muted-foreground leading-relaxed'>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className='py-20 lg:py-28 bg-card border-t border-border'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance'>
                Ready to Get Started?
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                Let's discuss your {service.title.toLowerCase()} project. Get a
                free consultation and custom quote.
              </p>
              <div className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'>
                <Button size='lg' asChild className='group'>
                  <Link href='/contact'>
                    Request a Free Quote
                    <ArrowRight className='ml-2 size-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </Button>
                <Button size='lg' variant='outline' asChild>
                  <Link href='/services'>View All Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
