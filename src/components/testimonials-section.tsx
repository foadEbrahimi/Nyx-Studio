'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Pixelcraft وبسایت قدیمی ما را به یک شاهکار مدرن تبدیل کرد. سفارش‌های آنلاین ما فقط در دو ماه ۱۸۰٪ افزایش یافت!',
    author: 'سارا چن',
    role: 'مالک، نانوایی Sweet Delights',
  },
  {
    quote:
      'حرفه‌ای، سریع و مقرون‌به‌صرفه. دقیقاً فهمیدند که تعمیرگاه خودرو ما چه نیاز دارد. شدیداً توصیه می‌کنم!',
    author: 'مایکل رودریگز',
    role: 'مالک، تعمیرگاه Mike',
  },
  {
    quote:
      'بهترین سرمایه‌گذاری‌ای که برای کسب‌وکارمان کرده‌ایم. وبسایت جدید هر ماه با افزایش فروش خودش را جبران می‌کند.',
    author: 'امیلی واتسون',
    role: 'مالک، بوتیک Urban Style',
  },
];

export function TestimonialsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.4,
  });

  return (
    <section ref={sectionRef} className='py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
            مورد اعتماد صاحبان کسب‌وکارهای محلی
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            فقط به حرف ما اکتفا نکنید. این چیزی است که مشتریان ما می‌گویند.
          </p>
        </div>

        <div className='mt-16 grid gap-8 lg:grid-cols-3'>
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.author}
              className={`bg-card border-border group hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : '0ms',
              }}
            >
              <CardContent className='relative pt-6 text-right'>
                <Quote className='absolute top-4 left-4 size-8 text-accent/20 group-hover:text-accent/40 transition-colors' />
                <div className='flex gap-1 mb-4 justify-start'>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className='size-4 fill-accent text-accent transition-transform duration-300'
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
                <blockquote className='text-foreground leading-relaxed group-hover:text-foreground/90 transition-colors'>
                  "{testimonial.quote}"
                </blockquote>
                <div className='mt-6 border-t border-border pt-4 group-hover:border-accent/30 transition-colors'>
                  <div className='font-medium text-foreground'>
                    {testimonial.author}
                  </div>
                  <div className='text-sm mt-1 text-muted-foreground'>
                    {testimonial.role}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
