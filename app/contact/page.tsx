'use client';
import { useState } from 'react';
import type React from 'react';
import {
  Mail,
  MessageSquare,
  Instagram,
  Clock,
  CheckCircle,
  Send,
} from 'lucide-react';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    description: 'Send us an email anytime',
    value: 'nyxStudio.team@proton.me',
    href: 'mailto:nyxStudio.team@proton.me',
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp',
    description: 'Quick questions? Message us',
    value: '+1 (555) 123-4567',
    href: 'https://wa.me/15551234567',
  },
  {
    icon: Instagram,
    title: 'Instagram',
    description: 'See our latest work',
    value: '@pixelcraftstudio',
    href: 'https://instagram.com/nyxStudio',
  },
  {
    icon: Clock,
    title: 'Response Time',
    description: 'We typically reply within',
    value: '24 hours',
    href: null,
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { ref: formRef, isVisible: formVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* Hero */}
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance animate-fade-in-up'>
                Let's Build Something Great
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-in-up delay-200'>
                Ready to upgrade your online presence? Get in touch and we'll
                create a free sample design for your business.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className='pb-20 lg:pb-32'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div ref={formRef} className='grid gap-12 lg:grid-cols-2'>
              <Card
                className={`bg-card border-border transition-all duration-700 ${
                  formVisible
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-8'
                }`}
              >
                <CardContent className='p-6 lg:p-8'>
                  <h2 className='text-2xl font-bold text-foreground'>
                    Ask for a Free Sample Design
                  </h2>
                  <p className='mt-2 text-muted-foreground'>
                    Fill out the form below and we'll get back to you within 24
                    hours.
                  </p>

                  {isSubmitted ? (
                    <div className='mt-8 rounded-lg bg-accent/10 border border-accent/20 p-8 text-center animate-fade-in-scale'>
                      <div className='mx-auto w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4'>
                        <CheckCircle className='size-8 text-accent' />
                      </div>
                      <h3 className='text-lg font-semibold text-foreground'>
                        Thank you!
                      </h3>
                      <p className='mt-2 text-muted-foreground'>
                        We've received your message and will get back to you
                        within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className='mt-8 space-y-6'>
                      <div className='grid gap-6 sm:grid-cols-2'>
                        <div className='space-y-2'>
                          <Label
                            htmlFor='firstName'
                            className={`transition-colors ${
                              focusedField === 'firstName' ? 'text-accent' : ''
                            }`}
                          >
                            First name
                          </Label>
                          <Input
                            id='firstName'
                            required
                            placeholder='John'
                            onFocus={() => setFocusedField('firstName')}
                            onBlur={() => setFocusedField(null)}
                            className='transition-all duration-300 focus:border-accent focus:ring-accent/20 focus:shadow-lg focus:shadow-accent/10'
                          />
                        </div>
                        <div className='space-y-2'>
                          <Label
                            htmlFor='lastName'
                            className={`transition-colors ${
                              focusedField === 'lastName' ? 'text-accent' : ''
                            }`}
                          >
                            Last name
                          </Label>
                          <Input
                            id='lastName'
                            required
                            placeholder='Doe'
                            onFocus={() => setFocusedField('lastName')}
                            onBlur={() => setFocusedField(null)}
                            className='transition-all duration-300 focus:border-accent focus:ring-accent/20 focus:shadow-lg focus:shadow-accent/10'
                          />
                        </div>
                      </div>

                      <div className='space-y-2'>
                        <Label
                          htmlFor='email'
                          className={`transition-colors ${
                            focusedField === 'email' ? 'text-accent' : ''
                          }`}
                        >
                          Email
                        </Label>
                        <Input
                          id='email'
                          type='email'
                          required
                          placeholder='john@example.com'
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className='transition-all duration-300 focus:border-accent focus:ring-accent/20 focus:shadow-lg focus:shadow-accent/10'
                        />
                      </div>

                      <div className='space-y-2'>
                        <Label
                          htmlFor='business'
                          className={`transition-colors ${
                            focusedField === 'business' ? 'text-accent' : ''
                          }`}
                        >
                          Business name
                        </Label>
                        <Input
                          id='business'
                          required
                          placeholder='Your business name'
                          onFocus={() => setFocusedField('business')}
                          onBlur={() => setFocusedField(null)}
                          className='transition-all duration-300 focus:border-accent focus:ring-accent/20 focus:shadow-lg focus:shadow-accent/10'
                        />
                      </div>

                      <div className='space-y-2'>
                        <Label
                          htmlFor='businessType'
                          className={`transition-colors ${
                            focusedField === 'businessType' ? 'text-accent' : ''
                          }`}
                        >
                          Type of business
                        </Label>
                        <Input
                          id='businessType'
                          placeholder='e.g., Bakery, Restaurant, Retail store'
                          onFocus={() => setFocusedField('businessType')}
                          onBlur={() => setFocusedField(null)}
                          className='transition-all duration-300 focus:border-accent focus:ring-accent/20 focus:shadow-lg focus:shadow-accent/10'
                        />
                      </div>

                      <div className='space-y-2'>
                        <Label
                          htmlFor='message'
                          className={`transition-colors ${
                            focusedField === 'message' ? 'text-accent' : ''
                          }`}
                        >
                          Tell us about your project
                        </Label>
                        <Textarea
                          id='message'
                          rows={4}
                          placeholder="What are you looking for? Do you have an existing website? What's your timeline?"
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          className='transition-all duration-300 focus:border-accent focus:ring-accent/20 focus:shadow-lg focus:shadow-accent/10 resize-none'
                        />
                      </div>

                      <Button
                        type='submit'
                        className='w-full bg-accent text-accent-foreground hover:bg-accent/90 group transition-all duration-300 hover:shadow-lg hover:shadow-accent/30'
                        size='lg'
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className='flex items-center gap-2'>
                            <div className='size-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin' />
                            Sending...
                          </span>
                        ) : (
                          <span className='flex items-center gap-2'>
                            Send Message
                            <Send className='size-4 transition-transform group-hover:translate-x-1' />
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Contact Info with staggered animations */}
              <div
                className={`space-y-6 transition-all duration-700 delay-200 ${
                  formVisible
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-8'
                }`}
              >
                <div className='grid gap-4 sm:grid-cols-2'>
                  {contactMethods.map((method, index) => (
                    <Card
                      key={method.title}
                      className='bg-card border-border group hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300'
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <CardContent className='p-6'>
                        <div className='flex size-10 items-center justify-center rounded-lg bg-secondary border border-border group-hover:border-accent/50 group-hover:bg-accent/10 transition-all duration-300'>
                          <method.icon className='size-5 text-accent' />
                        </div>
                        <h3 className='mt-4 font-semibold text-foreground'>
                          {method.title}
                        </h3>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          {method.description}
                        </p>
                        {method.href ? (
                          <a
                            href={method.href}
                            className='mt-2 block text-sm text-accent hover:underline hover:text-accent/80 transition-colors'
                            target='_blank'
                            rel='noopener noreferrer'
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className='mt-2 text-sm text-accent'>
                            {method.value}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* FAQ Teaser */}
                <Card className='bg-card border-border hover:border-accent/30 transition-colors'>
                  <CardContent className='p-6'>
                    <h3 className='text-lg font-semibold text-foreground'>
                      Common Questions
                    </h3>
                    <div className='mt-4 space-y-4'>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          How much does a website cost?
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          Our packages start at $499 for a basic website.
                          Contact us for a custom quote.
                        </p>
                      </div>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          How long does it take?
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          Most projects are completed within 2-3 weeks from
                          approval.
                        </p>
                      </div>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          Do I need to provide content?
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          We can work with what you have or help create content
                          for an additional fee.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
