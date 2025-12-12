'use client';

import { AnimatedBackground } from '@/components/animated-background';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getIcon } from '@/lib/icon-map';
import type { ServiceData } from '@/lib/services-data';
import { ArrowRight, Check, Quote } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function PortfolioCard({ project }: { project: ServiceData['portfolio'][0] }) {
  return (
    <div className='group rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-accent/30 transition-all duration-500 hover:shadow-lg hover:shadow-accent/5'>
      {/* Project Image */}
      <div className='relative aspect-video overflow-hidden bg-secondary/50'>
        <Image
          src={project.image || '/placeholder.svg'}
          alt={project.name}
          fill
          className='object-cover group-hover:scale-105 transition-transform duration-500'
        />
      </div>

      {/* Project Content */}
      <div className='p-6'>
        {/* Category & Title */}
        <p className='text-xs font-semibold text-accent uppercase tracking-wider'>
          {project.category}
        </p>
        <h3 className='mt-3 text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
          {project.name}
        </h3>

        {/* Description */}
        <p className='mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2'>
          {project.description}
        </p>

        {/* Tags */}
        <div className='mt-4 flex flex-wrap gap-2'>
          {project.tags.slice(0, 2).map(tag => (
            <Badge
              key={tag}
              variant='secondary'
              className='text-xs bg-accent/10 text-accent hover:bg-accent/20'
            >
              {tag}
            </Badge>
          ))}
          {project.tags.length > 2 && (
            <Badge
              variant='secondary'
              className='text-xs bg-accent/10 text-accent/70'
            >
              +{project.tags.length - 2}
            </Badge>
          )}
        </div>

        {/* Results Highlight */}
        <div className='mt-5 pt-5 border-t border-border/30'>
          <p className='text-xs text-muted-foreground uppercase tracking-wider'>
            Key Result
          </p>
          <p className='mt-2 text-lg font-bold text-accent'>
            {project.results}
          </p>
        </div>

        {/* Testimonial - Compact */}
        {project.testimonial && (
          <div className='mt-5 pt-5 border-t border-border/30'>
            <div className='flex gap-2'>
              <Quote className='size-3.5 text-accent shrink-0 mt-0.5 opacity-60' />
              <div>
                <p className='text-xs text-muted-foreground italic leading-relaxed'>
                  "{project.testimonial.slice(0, 80)}..."
                </p>
                <p className='mt-2 text-xs text-accent font-medium'>
                  — {project.client}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Main Service Page Template Component
 * Displays a comprehensive service page with hero, features, process, portfolio, FAQ, and CTA
 */
export function ServicePageTemplate({ service }: { service: ServiceData }) {
  const IconComponent = getIcon(service.icon);

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* ===== HERO SECTION ===== */}
        <section className='relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden'>
          <AnimatedBackground />
          <div className='absolute inset-0 bg-linear-to-b from-background/80 via-background/60 to-background pointer-events-none' />

          <div className='relative mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-3xl text-center'>
              {/* Service Icon */}
              <div className='mb-6 flex justify-center'>
                <div className='flex size-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20'>
                  <IconComponent className='size-8 text-accent' />
                </div>
              </div>

              {/* Title & Subtitle */}
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance'>
                {service.heroTitle}
              </h1>
              <p className='mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto'>
                {service.heroSubtitle}
              </p>

              {/* CTA Buttons */}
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

        {/* ===== FEATURES SECTION ===== */}
        <section className='py-20 lg:py-28 bg-card border-y border-border'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            {/* Section Header */}
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                What's Included
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                Everything you need for a successful{' '}
                {service.title.toLowerCase()} project.
              </p>
            </div>

            {/* Features Grid */}
            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {service.features.map(feature => (
                <div
                  key={feature.title}
                  className='p-6 rounded-xl bg-background border border-border hover:border-accent/50 transition-all duration-300'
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

        {/* ===== PROCESS SECTION ===== */}
        <section className='py-20 lg:py-28'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            {/* Section Header */}
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Our Process
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                A proven approach that delivers exceptional results every time.
              </p>
            </div>

            {/* Process Steps */}
            <div className='relative'>
              {/* Connection Line - Desktop Only */}
              <div className='hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-border to-transparent' />

              <div className='grid gap-8 lg:grid-cols-5'>
                {service.process.map(step => (
                  <div key={step.step} className='relative text-center'>
                    {/* Step Number */}
                    <div className='relative inline-flex'>
                      <div className='text-4xl font-bold text-accent'>
                        {step.step}
                      </div>
                      {/* Dot on the line */}
                      <div className='hidden lg:block absolute -bottom-6 left-1/2 -translate-x-1/2 size-3 rounded-full bg-accent' />
                    </div>

                    {/* Step Details */}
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

        {/* ===== PORTFOLIO SECTION ===== */}
        <section
          id='portfolio'
          className='py-20 lg:py-28 bg-card border-y border-border'
        >
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            {/* Section Header */}
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                Featured Projects
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                Real results from real clients. See how we've delivered{' '}
                {service.title.toLowerCase()} excellence.
              </p>
            </div>

            {/* Portfolio Grid */}
            <div className='grid gap-8 lg:grid-cols-2'>
              {service.portfolio.map(project => (
                <PortfolioCard key={project.id} project={project} />
              ))}
            </div>

            {/* View All Button */}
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

        {/* ===== CTA SECTION ===== */}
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

              {/* CTA Buttons */}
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
