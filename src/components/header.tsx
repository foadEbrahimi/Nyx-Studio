'use client';

import { Button } from '@/components/ui/button';
import { getIcon } from '@/lib/icon-map';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import logo from '../../public/logo4.png';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { LanguageSwitcher } from '@/components/language-switcher';

const serviceLinks = [
  { name: 'طراحی وبسایت', href: '/services/web-design', icon: 'palette' },
  {
    name: 'بازطراحی وبسایت',
    href: '/services/website-redesign',
    icon: 'refreshCw',
  },
  {
    name: 'راه‌اندازی فروشگاه اینترنتی',
    href: '/services/ecommerce-setup',
    icon: 'shoppingCart',
  },
  {
    name: 'برندینگ و UI/UX',
    href: '/services/branding-uiux',
    icon: 'sparkles',
  },
  {
    name: 'پشتیبانی و نگهداری',
    href: '/services/maintenance-support',
    icon: 'wrench',
  },
];
const navigation = [
  { name: 'نمونه‌کارها', href: 'portfolio' },
  { name: 'تعرفه‌ها', href: '#pricing' },
  { name: 'وبلاگ', href: 'blog' },
  { name: 'درباره ما', href: 'about' },
  { name: 'تماس با ما', href: 'contact' },
];
export default function Header() {
  const { lang } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-500 rounded-2xl ${
        scrolled
          ? 'bg-background/60 backdrop-blur-xl border border-accent/20 shadow-lg shadow-accent/5'
          : 'bg-background/40 backdrop-blur-md border border-border/50'
      }`}
    >
      <nav className='flex items-center justify-between px-4 py-3 lg:px-6'>
        <div className='flex lg:flex-1'>
          <Link href={`/${lang}`} className='-m-1.5 p-1.5 group'>
            {/* <span className='text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent'>
              Nyx-Studio<span className='text-accent'>.</span>
            </span> */}
            <Image src={logo} className='w-16' alt='' />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className='flex lg:hidden'>
          <button
            type='button'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className='-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted-foreground hover:text-foreground transition-colors'
          >
            <span className='sr-only'>Toggle menu</span>
            {mobileMenuOpen ? (
              <X className='size-6' />
            ) : (
              <Menu className='size-6' />
            )}
          </button>
        </div>

        {/* Desktop navigation */}
        <div className='hidden lg:flex lg:gap-x-6 lg:items-center pl-3'>
          <div ref={servicesRef} className='relative'>
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className='flex items-center gap-1 font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground group py-1'
            >
              خدمات
              <ChevronDown
                className={`size-4 transition-transform duration-300 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown */}
            <div
              className={`absolute top-full left-0 mt-2 w-64 rounded-xl bg-background/80 backdrop-blur-xl border border-border shadow-xl shadow-accent/5 overflow-hidden transition-all duration-300 ${
                servicesOpen
                  ? 'opacity-100 translate-y-0 visible'
                  : 'opacity-0 -translate-y-2 invisible'
              }`}
            >
              <div className='p-2'>
                <Link
                  href={`/${lang}/services`}
                  onClick={() => setServicesOpen(false)}
                  className='flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-foreground hover:bg-accent/10 hover:text-accent transition-colors'
                >
                  همه خدمات
                </Link>
                <div className='h-px bg-border my-2' />
                {serviceLinks.map(service => {
                  const IconComponent = getIcon(service.icon);
                  const href = `/${lang}${service.href}`;

                  return (
                    <Link
                      key={service.href}
                      href={href}
                      onClick={() => setServicesOpen(false)}
                      className='flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent/10 hover:text-accent transition-colors'
                    >
                      <IconComponent className='size-4 text-accent' />
                      {service.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {navigation.map(item => (
            <Link
              key={item.name}
              href={`/${lang}/${item.href}`}
              className='relative font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground group py-1'
            >
              {item.name}
              <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full' />
            </Link>
          ))}
        </div>

        <div className='hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-3'>
          {/* <ThemeToggle variant='minimal' /> */}
          {/* <LanguageSwitcher /> */}
          <Button
            asChild
            className='bg-accent text-accent-foreground hover:bg-accent/90 shadow-2xl shadow-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/25'
          >
            <Link href={`/${lang}/contact`}>دریافت مشاوره رایگان</Link>
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className='lg:hidden border-t border-border/50'>
          <div className='space-y-1 px-6 py-4'>
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className='flex items-center justify-between w-full py-2.5 text-base font-medium text-muted-foreground hover:text-accent transition-colors duration-300'
              >
                خدمات
                <ChevronDown
                  className={`size-5 transition-transform duration-300 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  mobileServicesOpen
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className='pl-4 space-y-1 pb-2'>
                  <Link
                    href='/services'
                    onClick={() => setMobileMenuOpen(false)}
                    className='block py-2 font-medium text-foreground hover:text-accent transition-colors'
                  >
                    همه خدمات
                  </Link>
                  {serviceLinks.map(service => {
                    const IconComponent = getIcon(service.icon);
                    return (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className='flex items-center gap-2 py-2 text-muted-foreground hover:text-accent transition-colors'
                      >
                        <IconComponent className='size-4 text-accent' />
                        {service.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {navigation.map(item => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className='block py-2.5 text-base font-medium text-muted-foreground hover:text-accent transition-colors duration-300'
              >
                {item.name}
              </Link>
            ))}
            {/* <div className='flex items-center gap-3 pt-4 border-t border-border/50 mt-4'>
              <ThemeToggle variant='tabs' />
            </div> */}
            <Button
              asChild
              className='mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90'
            >
              <Link href='/contact'>دریافت مشاوره رایگان</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
