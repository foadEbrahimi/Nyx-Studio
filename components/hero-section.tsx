'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Smartphone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatedBackground } from './animated-background';

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className='relative overflow-hidden min-h-screen flex items-center justify-center'>
      <div className='absolute inset-0 -z-10'>
        <AnimatedBackground />
        <div className='absolute inset-0 bg-linear-to-b from-background/70 via-background/40 to-background/80' />
        <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(218,164,91,0.08),transparent_70%)]' />
      </div>

      <div className='mx-auto max-w-7xl px-6 lg:px-8 w-full pt-8'>
        <div className='mx-auto max-w-3xl text-center'>
          {/* Badge with entrance animation */}
          <div
            className={`mb-8 inline-flex animate-pulse items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent transition-all duration-700 ease-out ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-4'
            }`}
          >
            <Zap className='size-4' />
            <span>Small team, big results</span>
          </div>

          <h1
            className={`text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance transition-all duration-1000 ease-out ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            We Build Modern Websites for{' '}
            <span className='text-accent relative'>
              Local Businesses
              {/* Animated underline */}
              <span
                className={`absolute -bottom-2 left-0 h-1 bg-accent/50 rounded-full transition-all duration-700 ease-out ${
                  isLoaded ? 'w-full' : 'w-0'
                }`}
                style={{ transitionDelay: '800ms' }}
              />
            </span>
          </h1>

          {/* Subtext with delayed entrance */}
          <p
            className={`mt-8 text-lg leading-relaxed text-muted-foreground lg:text-xl text-pretty transition-all duration-700 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            A small but powerful startup helping stores upgrade their online
            presence. Get more customers with a website that looks professional,
            loads fast, and works on any device.
          </p>

          {/* CTA buttons with staggered entrance */}
          <div
            className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-700 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '450ms' }}
          >
            <Button
              size='lg'
              asChild
              className='group relative overflow-hidden bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transition-all duration-300'
            >
              <Link href='/contact'>
                <span className='relative z-10 flex items-center font-semibold'>
                  Get a Free Demo
                  <ArrowRight className='ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1' />
                </span>
                {/* Shimmer effect on hover */}
                <span className='absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700' />
              </Link>
            </Button>
            <Button
              size='lg'
              variant='outline'
              asChild
              className='group border-accent/30 hover:border-accent hover:bg-accent/5 transition-all duration-300 bg-transparent backdrop-blur-sm'
            >
              <Link href='/portfolio'>
                <span className='group-hover:text-accent transition-colors duration-300'>
                  View Our Work
                </span>
              </Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div
            className={`mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground transition-all duration-700 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <div className='flex items-center gap-2 hover:text-accent transition-colors duration-300 cursor-default'>
              <Zap className='size-4 text-accent' />
              <span>Fast Delivery</span>
            </div>
            <div className='flex items-center gap-2 hover:text-accent transition-colors duration-300 cursor-default'>
              <Shield className='size-4 text-accent' />
              <span>Affordable Pricing</span>
            </div>
            <div className='flex items-center gap-2 hover:text-accent transition-colors duration-300 cursor-default'>
              <Smartphone className='size-4 text-accent' />
              <span>Mobile-First Design</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-5 left-1/2 -translate-x-1/2 transition-all duration-700 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '900ms' }}
      >
        <div className='w-6 h-10 rounded-full border-2 border-accent/40 flex items-start justify-center p-2 hover:border-accent transition-colors duration-300'>
          <div className='w-1 h-2 bg-accent rounded-full animate-bounce' />
        </div>
      </div>
    </section>
  );
}
