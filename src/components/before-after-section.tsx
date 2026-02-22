'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ArrowRight } from 'lucide-react';

const transformations = [
  {
    name: 'نانوایی محلی',
    before: 'وبسایت قدیمی بدون پشتیبانی موبایل',
    after: 'فروشگاه آنلاین مدرن با سفارش آنلاین',
    result: '+۱۸۰٪ سفارش آنلاین',
  },
  {
    name: 'کارگاه تعمیرات خودرو',
    before: 'بدون وبسایت، فقط تبلیغات دهان به دهان',
    after: 'وبسایت حرفه‌ای با سیستم رزرو آنلاین',
    result: '+۲۵۰٪ مشتری جدید',
  },
  {
    name: 'بوتیک پوشاک',
    before: 'قالب ساده، بارگذاری کند',
    after: 'فروشگاه آنلاین سریع و زیبا',
    result: '+۳۲۰٪ فروش آنلاین',
  },
];

export function BeforeAfterSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.2,
  });

  return (
    <section ref={sectionRef} className='py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance'>
            نتایج واقعی برای کسب‌وکارهای واقعی
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            ببینید چگونه به کسب‌وکارهای محلی کمک کرده‌ایم حضور آنلاین‌شان را
            متحول کنند
          </p>
        </div>

        <div className='mt-16 grid gap-8 lg:grid-cols-3'>
          {transformations.map((item, index) => (
            <Card
              key={item.name}
              className={`bg-card border-border overflow-hidden group hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-500 cursor-pointer ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : '0ms',
              }}
            >
              <CardContent className='p-6'>
                <div className='mb-4 text-sm font-medium text-accent group-hover:scale-105 transition-transform origin-left'>
                  {item.name}
                </div>

                <div className='space-y-4'>
                  <div className='rounded-lg bg-secondary/50 p-4 transition-all duration-300 group-hover:bg-secondary/70'>
                    <div className='text-xs font-medium text-muted-foreground mb-1'>
                      قبل
                    </div>
                    <p className='text-sm text-foreground'>{item.before}</p>
                  </div>

                  <div className='flex justify-center'>
                    <ArrowRight className='size-5 text-accent transition-transform duration-300 group-hover:translate-y-1' />
                  </div>

                  <div className='rounded-lg bg-accent/10 border border-accent/20 p-4 transition-all duration-300 group-hover:bg-accent/20 group-hover:border-accent/40'>
                    <div className='text-xs font-medium text-accent mb-1'>
                      بعد
                    </div>
                    <p className='text-sm text-foreground'>{item.after}</p>
                  </div>
                </div>

                <div className='mt-6 text-center'>
                  <span className='text-2xl font-bold text-accent transition-all duration-300 group-hover:scale-110 inline-block'>
                    {item.result}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
