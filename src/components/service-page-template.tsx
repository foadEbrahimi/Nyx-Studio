'use client';

import { AnimatedBackground } from '@/components/animated-background';
import { Footer } from '@/components/footer';
import Header from '@/components/header';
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
      {/* تصویر پروژه */}
      <div className='relative aspect-video overflow-hidden bg-secondary/50'>
        <Image
          src={project.image || '/placeholder.svg'}
          alt={project.name}
          fill
          className='object-cover group-hover:scale-105 transition-transform duration-500'
        />
      </div>

      {/* محتوای پروژه */}
      <div className='p-6'>
        {/* دسته‌بندی و عنوان */}
        <p className='text-xs font-semibold text-accent uppercase tracking-wider'>
          {project.category}
        </p>
        <h3 className='mt-3 text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300'>
          {project.name}
        </h3>

        {/* توضیحات */}
        <p className='mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2'>
          {project.description}
        </p>

        {/* برچسب‌ها */}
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

        {/* نتیجه کلیدی */}
        <div className='mt-5 pt-5 border-t border-border/30'>
          <p className='text-xs text-muted-foreground uppercase tracking-wider'>
            نتیجه کلیدی
          </p>
          <p className='mt-2 text-lg font-bold text-accent'>
            {project.results}
          </p>
        </div>

        {/* نظر مشتری - فشرده */}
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

export function ServicePageTemplate({ service }: { service: ServiceData }) {
  const IconComponent = getIcon(service.icon);

  return (
    <div className='min-h-screen bg-background'>
      <Header />
      <main>
        {/* ===== بخش هیرو ===== */}
        <section className='relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden'>
          <AnimatedBackground />
          <div className='absolute inset-0 bg-linear-to-b from-background/80 via-background/60 to-background pointer-events-none' />

          <div className='relative mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-3xl text-center'>
              {/* آیکون سرویس */}
              <div className='mb-6 flex justify-center'>
                <div className='flex size-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20'>
                  <IconComponent className='size-8 text-accent' />
                </div>
              </div>

              {/* عنوان و زیرعنوان */}
              <h1 className='text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance'>
                {service.heroTitle}
              </h1>
              <p className='mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto'>
                {service.heroSubtitle}
              </p>

              {/* دکمه‌های CTA */}
              <div className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'>
                <Button size='lg' asChild className='group'>
                  <Link href='/fa/contact'>
                    شروع کنید
                    <ArrowRight className='ml-2 size-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </Button>
                <Button size='lg' variant='outline' asChild>
                  <Link href='#portfolio'>مشاهده پروژه‌ها</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== بخش ویژگی‌ها ===== */}
        <section className='py-20 lg:py-28 bg-card border-y border-border'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                موارد شامل
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                همه آنچه برای یک پروژه موفق {service.title.toLowerCase()} نیاز
                دارید.
              </p>
            </div>

            {/* گرید ویژگی‌ها */}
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

        {/* ===== بخش فرآیند ===== */}
        <section className='py-20 lg:py-28'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                فرآیند ما
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                رویکردی اثبات‌شده که هر بار نتایج استثنایی ارائه می‌دهد.
              </p>
            </div>

            <div className='relative'>
              <div className='hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-border to-transparent' />
              <div className='grid gap-8 lg:grid-cols-5'>
                {service.process.map(step => (
                  <div key={step.step} className='relative text-center'>
                    <div className='relative inline-flex'>
                      <div className='text-4xl font-bold text-accent'>
                        {step.step}
                      </div>
                      <div className='hidden lg:block absolute -bottom-6 left-1/2 -translate-x-1/2 size-3 rounded-full bg-accent' />
                    </div>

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

        {/* ===== بخش نمونه کار ===== */}
        <section
          id='portfolio'
          className='py-20 lg:py-28 bg-card border-y border-border'
        >
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='text-center mb-16'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                پروژه‌های برگزیده
              </h2>
              <p className='mt-4 text-lg text-muted-foreground max-w-2xl mx-auto'>
                نتایج واقعی از مشتریان واقعی. ببینید چگونه ما در پروژه‌های{' '}
                {service.title.toLowerCase()} به برتری دست یافته‌ایم.
              </p>
            </div>

            <div className='grid gap-8 lg:grid-cols-2'>
              {service.portfolio.map(project => (
                <PortfolioCard key={project.id} project={project} />
              ))}
            </div>

            <div className='mt-12 text-center'>
              <Button variant='outline' size='lg' asChild>
                <Link href='/fa/portfolio'>
                  مشاهده همه پروژه‌ها
                  <ArrowRight className='ml-2 size-4' />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ===== بخش CTA ===== */}
        <section className='py-20 lg:py-28 bg-card border-t border-border'>
          <div className='mx-auto max-w-7xl px-6 lg:px-8'>
            <div className='mx-auto max-w-2xl text-center'>
              <h2 className='text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance'>
                آماده شروع هستید؟
              </h2>
              <p className='mt-4 text-lg text-muted-foreground'>
                بیایید پروژه {service.title.toLowerCase()} شما را بررسی کنیم.
                مشاوره رایگان و برآورد قیمت اختصاصی دریافت کنید.
              </p>

              <div className='mt-10 flex flex-col sm:flex-row gap-4 justify-center'>
                <Button size='lg' asChild className='group'>
                  <Link href='/fa/contact'>
                    درخواست مشاوره رایگان
                    <ArrowRight className='ml-2 size-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </Button>
                <Button size='lg' variant='outline' asChild>
                  <Link href='/fa/services'>مشاهده همه خدمات</Link>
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
