'use client';

import Link from 'next/link';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

export function Footer() {
  const navigation = {
    main: [
      { name: 'خدمات', href: '/fa/services' },
      { name: 'نمونه کارها', href: '/fa/portfolio' },
      { name: 'درباره ما', href: '/fa/about' },
      { name: 'تماس با ما', href: '/fa/contact' },
    ],
    services: [
      { name: 'طراحی سایت', href: '/fa/services#design' },
      { name: 'بازطراحی سایت', href: '/fa/services#redesign' },
      { name: 'راه‌اندازی فروشگاه آنلاین', href: '/fa/services#ecommerce' },
      { name: 'نگهداری و پشتیبانی', href: '/fa/services#maintenance' },
    ],
    social: [
      { name: 'اینستاگرام', href: '#', icon: Instagram },
      { name: 'توییتر', href: '#', icon: Twitter },
      { name: 'لینکدین', href: '#', icon: Linkedin },
    ],
  };

  return (
    <footer className='border-t border-border bg-card rtl'>
      <div className='mx-auto max-w-7xl px-6 py-12 lg:px-8'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-4'>
          <div className='lg:col-span-2'>
            <Link
              href='/'
              className='text-xl font-bold tracking-tight text-foreground'
            >
              نیکس_استودیو<span className='text-accent'>.</span>
            </Link>
            <p className='mt-4 max-w-md text-sm text-muted-foreground leading-relaxed'>
              کمک به کسب‌وکارهای محلی برای رقابت با برندهای بزرگ با طراحی وب
              حرفه‌ای و مدرن. تحویل سریع، قیمت مناسب و نتایج چشمگیر.
            </p>
            <div className='mt-6 flex items-center gap-4'>
              {navigation.social.map(item => (
                <a
                  key={item.name}
                  href={item.href}
                  className='text-muted-foreground transition-colors hover:text-foreground'
                >
                  <span className='sr-only'>{item.name}</span>
                  <item.icon className='size-5' />
                </a>
              ))}
            </div>
          </div>
          <div>
            <ul className='space-y-3'>
              {navigation.main.map(item => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className='text-sm text-muted-foreground transition-colors hover:text-foreground'
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className='text-sm font-semibold text-foreground'>خدمات</h3>
            <ul className='mt-4 space-y-3'>
              {navigation.services.map(item => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className='text-sm text-muted-foreground transition-colors hover:text-foreground'
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className='mt-12 border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-muted-foreground'>
            &copy; {new Date().getFullYear()} نیکس_استودیو. همه حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
