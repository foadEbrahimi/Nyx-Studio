'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Check, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const plans = [
  {
    name: 'Starter',
    price: '$249',
    description:
      'Introductory package for startups and early-stage businesses.',
    features: [
      'Single-page landing website',
      'Modern & responsive design',
      'Contact form integration',
      'Basic SEO setup',
      '1 revision round',
      '3–5 days delivery',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    price: '$599',
    description:
      'Best choice for businesses that want credibility and visibility.',
    features: [
      'Up to 5 custom pages',
      'High-end responsive UI',
      'Contact form & integrations',
      'SEO optimization',
      '3 revision rounds',
      'Performance optimization',
      'Google Analytics setup',
      '7–10 days delivery',
    ],
    popular: true,
  },
  {
    name: 'Scale',
    price: '$1,199',
    description: 'Advanced solution for brands ready to scale seriously.',
    features: [
      'Up to 10 custom pages',
      'Custom animations (Framer Motion)',
      'Optional e-commerce setup',
      'Advanced SEO package',
      'Unlimited revisions',
      'Booking or lead systems',
      'Priority support',
      '14–18 days delivery',
    ],
    popular: false,
  },
];

export function PricingSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.15,
  });

  return (
    <section ref={sectionRef} id='pricing' className='py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
            Introductory Pricing
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            Transparent, one-time pricing for early clients. No hidden fees.
          </p>
        </div>

        <div className='mt-16 grid gap-8 lg:grid-cols-3'>
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`bg-card border-border relative group transition-all duration-500 hover:shadow-xl ${
                plan.popular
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
              {plan.popular && (
                <div className='absolute -top-3 left-1/2 -translate-x-1/2'>
                  <span className='rounded-full bg-accent px-4 py-1 text-xs font-medium text-accent-foreground flex items-center gap-1'>
                    <Sparkles className='size-3' />
                    Best Value
                  </span>
                </div>
              )}
              <CardHeader className='text-center pb-4'>
                <CardTitle className='text-xl text-foreground'>
                  {plan.name}
                </CardTitle>
                <CardDescription className='text-muted-foreground'>
                  {plan.description}
                </CardDescription>
                <div className='mt-4'>
                  <span className='text-4xl font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
                    {plan.price}
                  </span>
                  <span className='text-muted-foreground'> one-time</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className='space-y-3 mb-6'>
                  {plan.features.map((feature, featureIndex) => (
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
                  className={`w-full transition-all duration-300 ${
                    plan.popular
                      ? 'bg-accent text-accent-foreground hover:bg-accent/90 group-hover:shadow-lg group-hover:shadow-accent/30'
                      : 'group-hover:border-accent group-hover:text-accent'
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  <Link href='/contact'>Start Your Project</Link>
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
            Looking for something custom?{' '}
            <Link
              href='/contact'
              className='text-accent hover:underline hover:text-accent/80 transition-colors'
            >
              Get a custom quote
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
