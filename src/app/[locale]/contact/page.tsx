'use client';
import {
  CheckCircle,
  Clock,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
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

const contactMethods = [
  {
    icon: Mail,
    title: 'ایمیل',
    description: 'هر زمان می‌توانید برای ما ایمیل ارسال کنید',
    value: 'nyxStudio.team@proton.me',
    href: 'mailto:nyxStudio.team@proton.me',
  },
  {
    icon: MessageSquare,
    title: 'تلگرام',
    description: 'سؤالات سریع؟ به ما پیام دهید',
    value: 9388721653,
    href: 'https://t.me/9388721653', // لینک تلگرام
  },
  {
    icon: Clock,
    title: 'زمان پاسخ‌دهی',
    description: 'معمولاً ظرف',
    value: '۲۴ ساعت',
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

    // شبیه‌سازی ارسال فرم
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* هیرو */}
        <section className='pt-32 pb-16 lg:pt-40 lg:pb-20'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance animate-fade-in-up'>
                بیایید با هم چیزی عالی بسازیم
              </h1>
              <p className='mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-in-up delay-200'>
                آماده‌اید حضور آنلاین خود را ارتقا دهید؟ با ما تماس بگیرید و یک
                نمونه طراحی رایگان برای کسب‌وکارتان دریافت کنید.
              </p>
            </div>
          </div>
        </section>

        {/* بخش تماس */}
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
                    درخواست نمونه طراحی رایگان
                  </h2>
                  <p className='mt-2 text-muted-foreground'>
                    فرم زیر را پر کنید و ظرف ۲۴ ساعت با شما تماس خواهیم گرفت.
                  </p>

                  {isSubmitted ? (
                    <div className='mt-8 rounded-lg bg-accent/10 border border-accent/20 p-8 text-center animate-fade-in-scale'>
                      <div className='mx-auto w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4'>
                        <CheckCircle className='size-8 text-accent' />
                      </div>
                      <h3 className='text-lg font-semibold text-foreground'>
                        متشکریم!
                      </h3>
                      <p className='mt-2 text-muted-foreground'>
                        پیام شما دریافت شد و ظرف ۲۴ ساعت با شما تماس خواهیم گرفت.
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
                            نام
                          </Label>
                          <Input
                            id='firstName'
                            required
                            placeholder='علی'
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
                            نام خانوادگی
                          </Label>
                          <Input
                            id='lastName'
                            required
                            placeholder='رضایی'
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
                          ایمیل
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
                          نام کسب‌وکار
                        </Label>
                        <Input
                          id='business'
                          required
                          placeholder='نام کسب‌وکار شما'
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
                          نوع کسب‌وکار
                        </Label>
                        <Input
                          id='businessType'
                          placeholder='مثلاً: نانوایی، رستوران، فروشگاه خرده‌فروشی'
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
                          درباره پروژه خود بگویید
                        </Label>
                        <Textarea
                          id='message'
                          rows={4}
                          placeholder='چه چیزی نیاز دارید؟ آیا وب‌سایت فعلی دارید؟ زمان‌بندی شما چیست؟'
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
                            در حال ارسال...
                          </span>
                        ) : (
                          <span className='flex items-center gap-2'>
                            ارسال پیام
                            <Send className='size-4 transition-transform group-hover:translate-x-1' />
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* اطلاعات تماس با انیمیشن */}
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
                          <p className='mt-2 text-sm text-accent'>{method.value}</p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* پرسش‌های متداول */}
                <Card className='bg-card border-border hover:border-accent/30 transition-colors'>
                  <CardContent className='p-6'>
                    <h3 className='text-lg font-semibold text-foreground'>
                      پرسش‌های متداول
                    </h3>
                    <div className='mt-4 space-y-4'>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          هزینه طراحی وب‌سایت چقدر است؟
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          پکیج‌های ما از 10,000,000 میلیون تومان برای وب‌سایت
                          پایه شروع می‌شوند. برای قیمت سفارشی با ما تماس بگیرید.
                        </p>
                      </div>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          چه مدت طول می‌کشد؟
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          اکثر پروژه‌ها ظرف ۲ تا ۳ هفته پس از تأیید تکمیل می‌شوند.
                        </p>
                      </div>
                      <div className='group cursor-default'>
                        <p className='font-medium text-foreground group-hover:text-accent transition-colors'>
                          آیا باید محتوا ارائه دهم؟
                        </p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                          ما می‌توانیم با محتویات موجود شما کار کنیم یا در صورت نیاز محتوا ایجاد کنیم که ممکن است هزینه اضافی داشته باشد.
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
