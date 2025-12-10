'use client';

import Link from 'next/link';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { useLanguage } from './language-provider';

export function Footer() {
  const { t } = useLanguage();

  const navigation = {
    main: [
      { name: 'Services', href: '/services' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
    services: [
      { name: 'Website Design', href: '/services#design' },
      { name: 'Website Redesign', href: '/services#redesign' },
      { name: 'E-commerce Setup', href: '/services#ecommerce' },
      { name: 'Maintenance', href: '/services#maintenance' },
    ],
    social: [
      { name: 'Instagram', href: '#', icon: Instagram },
      { name: 'Twitter', href: '#', icon: Twitter },
      { name: 'LinkedIn', href: '#', icon: Linkedin },
    ],
  };

  return (
    <footer className='border-t border-border bg-card'>
      <div className='mx-auto max-w-7xl px-6 py-12 lg:px-8'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-4'>
          <div className='lg:col-span-2'>
            <Link
              href='/'
              className='text-xl font-bold tracking-tight text-foreground'
            >
              Nyx_Studio<span className='text-accent'>.</span>
            </Link>
            <p className='mt-4 max-w-md text-sm text-muted-foreground leading-relaxed'>
              Helping local businesses compete with big brands through modern,
              professional web design. Fast delivery, affordable pricing,
              stunning results.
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
            <h3 className='text-sm font-semibold text-foreground'>
              Navigation
            </h3>
            <ul className='mt-4 space-y-3'>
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
            <h3 className='text-sm font-semibold text-foreground'>Services</h3>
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
            &copy; {new Date().getFullYear()} Nyx_Studios. All rights reserved.
          </p>
          <ThemeToggle variant='tabs' />
        </div>
      </div>
    </footer>
  );
}
