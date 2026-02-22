import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function CTASection() {
  return (
    <section className='bg-card border-t border-border py-20 lg:py-32'>
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <div className='mx-auto max-w-2xl text-center'>
          <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance'>
            آماده‌اید کسب‌وکار خود را آنلاین ارتقا دهید؟
          </h2>
          <p className='mt-4 text-lg text-muted-foreground'>
            یک نمونه طراحی سایت رایگان برای کسب‌وکار شما دریافت کنید. بدون تعهد
            و بدون فشار.
          </p>
          <div className='mt-10'>
            <Button size='lg' asChild className='group'>
              <Link
                href='/fa/contact'
                className='flex items-center justify-center gap-2'
              >
                دریافت نمونه رایگان
                <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
