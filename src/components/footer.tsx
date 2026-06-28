'use client';

import Link from 'next/link';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { useTranslation } from '@/hooks/useTranslation';

export function Footer() {
  const { lang } = useLang();
  const t = useTranslation();

  const mainLinks = t('FOOTER.MAIN_LINKS') as Array<{
    NAME: string;
    HREF: string;
  }>;
  const serviceLinks = t('FOOTER.SERVICE_LINKS') as Array<{
    NAME: string;
    HREF: string;
  }>;

  const social = [
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
  ];

  return (
    <footer className='border-t border-border bg-card rtl'>
      <div className='mx-auto max-w-7xl px-6 py-12 lg:px-8'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-4'>
          <div className='lg:col-span-2'>
            <Link
              href={`/${lang}`}
              className='text-xl font-bold tracking-tight text-foreground'
            >
              Nyx Studio<span className='text-accent'>.</span>
            </Link>
            <p className='mt-4 max-w-md text-sm text-muted-foreground leading-relaxed'>
              {t('FOOTER.DESCRIPTION')}
            </p>
            <div className='mt-6 flex items-center gap-4'>
              {social.map(item => (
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
              {mainLinks.map(item => (
                <li key={item.HREF}>
                  <Link
                    href={`/${lang}${item.HREF}`}
                    className='text-sm text-muted-foreground transition-colors hover:text-foreground'
                  >
                    {item.NAME}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className='text-sm font-semibold text-foreground'>
              {t('FOOTER.SERVICES')}
            </h3>
            <ul className='mt-4 space-y-3'>
              {serviceLinks.map(item => (
                <li key={item.HREF}>
                  <Link
                    href={`/${lang}${item.HREF}`}
                    className='text-sm text-muted-foreground transition-colors hover:text-foreground'
                  >
                    {item.NAME}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className='mt-12 border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-muted-foreground'>
            &copy; {new Date().getFullYear()} Nyx Studio.{' '}
            {t('FOOTER.ALL_RIGHTS')}
          </p>
        </div>

        <div className='relative flex items-center justify-center pt-2'>
          <a
            href='https://foad-ebrahimi.ir'
            target='_blank'
            rel='noopener noreferrer'
            className='group inline-flex items-center gap-2 text-xs font-medium text-gray-400 transition-all hover:text-primary dark:text-gray-500 dark:hover:text-primary'
          >
            <span className='h-px w-4 bg-linear-to-r from-transparent to-gray-300 transition-all group-hover:w-8 group-hover:to-primary dark:to-gray-600 dark:group-hover:to-primary' />
            <span>
              {lang === 'fa'
                ? 'طراحی و توسعه توسط فؤاد ابراهیمی'
                : 'Design and development by Foad Ebrahimi'}
            </span>
            <span className='h-px w-4 bg-linear-to-l from-transparent to-gray-300 transition-all group-hover:w-8 group-hover:to-primary dark:to-gray-600 dark:group-hover:to-primary' />
          </a>
        </div>
      </div>
    </footer>
  );
}
