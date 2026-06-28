'use client';
import { CheckCircle, Clock, Mail, MessageSquare, Send } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';

import { Footer } from '@/components/footer';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { useTranslation } from '@/hooks/useTranslation';

export default function ContactPage() {
  const t = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { ref: formRef, isVisible: formVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });

  const contactMethods = [
    {
      icon: Mail,
      title: t('CONTACT.EMAIL_TITLE'),
      description: t('CONTACT.EMAIL_DESC'),
      value: 'nyxStudio.team@proton.me',
      href: 'mailto:nyxStudio.team@proton.me',
    },
    {
      icon: MessageSquare,
      title: t('CONTACT.TELEGRAM_TITLE'),
      description: t('CONTACT.TELEGRAM_DESC'),
      value: 9388721653,
      href: 'https://t.me/9388721653',
    },
    {
      icon: Clock,
      title: t('CONTACT.RESPONSE_TITLE'),
      description: t('CONTACT.RESPONSE_DESC'),
      value: t('CONTACT.RESPONSE_TIME'),
      href: null,
    },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance animate-fade-in-up'>
                {t('CONTACT.HERO_TITLE')}
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-in-up delay-200'>
                {t('CONTACT.HERO_DESC')}
              </p>
            </div>
          </div>
        </section>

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
                    {t('CONTACT.FORM_TITLE')}
                  </h2>
                  <p className='mt-2 text-muted-foreground'>
                    {t('CONTACT.FORM_DESC')}
                  </p>

                  {isSubmitted ? (
                    <div className='mt-8 rounded-lg bg-accent/10 border border-accent/20 p-8 text-center animate-fade-in-scale'>
                      <div className='mx-auto w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4'>
                        <CheckCircle className='size-8 text-accent' />
                      </div>
                      <h3 className='text-lg font-semibold text-foreground'>
                        {t('CONTACT.THANK_YOU_TITLE')}
                      </h3>
                      <p className='mt-2 text-muted-foreground'>
                        {t('CONTACT.THANK_YOU_DESC')}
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
                            {t('CONTACT.LABEL_FIRST_NAME')}
                          </Label>
                          <Input
                            id='firstName'
                            required
                            placeholder={t('CONTACT.PLACEHOLDER_FIRST_NAME')}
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
                            {t('CONTACT.LABEL_LAST_NAME')}
                          </Label>
                          <Input
                            id='lastName'
                            required
                            placeholder={t('CONTACT.PLACEHOLDER_LAST_NAME')}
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
                          {t('CONTACT.LABEL_EMAIL')}
                        </Label>
                        <Input
                          id='email'
                          type='email'
                          required
                          placeholder='ali@example.com'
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
                          {t('CONTACT.LABEL_BUSINESS')}
                        </Label>
                        <Input
                          id='business'
                          required
                          placeholder={t('CONTACT.PLACEHOLDER_BUSINESS')}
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
                          {t('CONTACT.LABEL_BUSINESS_TYPE')}
                        </Label>
                        <Input
                          id='businessType'
                          placeholder={t('CONTACT.PLACEHOLDER_BUSINESS_TYPE')}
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
                          {t('CONTACT.LABEL_MESSAGE')}
                        </Label>
                        <Textarea
                          id='message'
                          rows={4}
                          placeholder={t('CONTACT.PLACEHOLDER_MESSAGE')}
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
                            {t('CONTACT.SENDING')}
                          </span>
                        ) : (
                          <span className='flex items-center gap-2'>
                            {t('CONTACT.SEND_MESSAGE')}
                            <Send className='size-4 transition-transform group-hover:translate-x-1' />
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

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
                            dir={
                              typeof method.value === 'number' ? 'ltr' : 'rtl'
                            }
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

                <Card className='bg-card border-border hover:border-accent/30 transition-colors'>
                  <CardContent className='p-6'>
                    <h3 className='text-lg font-semibold text-foreground'>
                      {t('CONTACT.CONTACT_FAQ_TITLE')}
                    </h3>
                    <div className='mt-4 space-y-4'>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          {t('CONTACT.CONTACT_FAQ_Q1')}
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          {t('CONTACT.CONTACT_FAQ_A1')}
                        </p>
                      </div>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          {t('CONTACT.CONTACT_FAQ_Q2')}
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          {t('CONTACT.CONTACT_FAQ_A2')}
                        </p>
                      </div>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          {t('CONTACT.CONTACT_FAQ_Q3')}
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          {t('CONTACT.CONTACT_FAQ_A3')}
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
