'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'شروعی',
    price: '۵٬۰۰۰٬۰۰۰ تومان',
    description: 'بسته ابتدایی برای استارتاپ‌ها و کسب‌وکارهای نوپا.',
    features: [
      'سایت تک‌صفحه‌ای',
      'طراحی مدرن و واکنش‌گرا',
      'فرم تماس ساده',
      'بهینه‌سازی اولیه سئو',
      '۱ بازنگری',
      'تحویل ۳ تا ۵ روزه',
    ],
    popular: false,
  },
  {
    name: 'رشد',
    price: '۱۲٬۰۰۰٬۰۰۰ تومان',
    description:
      'انتخاب مناسب برای کسب‌وکارهایی که دنبال اعتبار و دیده شدن هستند.',
    features: [
      'تا ۵ صفحه سفارشی',
      'رابط کاربری حرفه‌ای و واکنش‌گرا',
      'فرم تماس و یکپارچگی‌ها',
      'بهینه‌سازی سئو',
      '۳ بازنگری',
      'بهینه‌سازی عملکرد',
      'راه‌اندازی Google Analytics',
      'تحویل ۷ تا ۱۰ روزه',
    ],
    popular: true,
  },
  {
    name: 'گسترش',
    price: '۲۳٬۰۰۰٬۰۰۰ تومان',
    description: 'راه‌حل پیشرفته برای برندهایی که قصد رشد جدی دارند.',
    features: [
      'تا ۱۰ صفحه سفارشی',
      'راه‌اندازی فروشگاه آنلاین اختیاری',
      'پکیج سئو پیشرفته',
      'بازنگری نامحدود',
      'سیستم رزرو یا دریافت مشتریان',
      'پشتیبانی اولویت‌دار',
      'تحویل ۱۴ تا ۱۸ روزه',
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
        {/* عنوان */}
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
            قیمت‌های پیشنهادی
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            قیمت شفاف و یک‌باره برای مشتریان اولیه. هیچ هزینه پنهانی ندارد.
          </p>
        </div>

        {/* کارت‌ها */}
        <div className='mt-16 grid gap-8 lg:grid-cols-3'>
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`bg-card border-border relative group flex flex-col justify-between transition-all duration-500 hover:shadow-xl ${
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
                    بهترین انتخاب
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
                  <span className='text-muted-foreground'> یک‌باره</span>
                </div>
              </CardHeader>

              <CardContent className='flex flex-col justify-between'>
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
                  className={`w-full mt-auto transition-all duration-300 ${
                    plan.popular
                      ? 'bg-accent text-accent-foreground hover:bg-accent/90 group-hover:shadow-lg group-hover:shadow-accent/30'
                      : 'group-hover:border-accent group-hover:text-accent'
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  <Link href='/fa/contact'>شروع پروژه</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* لینک سفارشی */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className='text-sm text-muted-foreground'>
            دنبال راه‌حل اختصاصی هستید؟{' '}
            <Link
              href='/fa/contact'
              className='text-accent hover:underline hover:text-accent/80 transition-colors'
            >
              قیمت سفارشی بگیرید
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
