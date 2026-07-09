'use client';

import { Button } from '@/components/ui/button';
import { getIcon } from '@/lib/icon-map';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import logo from '../../public/logo4.png';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageSwitcher } from '@/components/language-switcher';

export default function Header() {
  const { lang } = useLang();
  const t = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  const serviceLinks = [
    { name: t('NAV.WEB_DESIGN'), href: '/services/web-design', icon: 'palette' },
    { name: t('NAV.WEBSITE_REDESIGN'), href: '/services/website-redesign', icon: 'refreshCw' },
    { name: t('NAV.ECOMMERCE'), href: '/services/ecommerce-setup', icon: 'shoppingCart' },
    { name: t('NAV.BRANDING'), href: '/services/branding-uiux', icon: 'sparkles' },
    { name: t('NAV.MAINTENANCE'), href: '/services/maintenance-support', icon: 'wrench' },
  ];

  const navigation = [
    { name: t('NAV.PORTFOLIO'), href: 'portfolio' },
    { name: t('NAV.PRICING'), href: '#pricing' },
    { name: t('NAV.ABOUT'), href: 'about' },
    { name: t('NAV.CONTACT'), href: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-2xl border-b border-accent/10'
            : 'bg-transparent'
        }`}
      >
        {/* Top gradient line */}
        <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent' />

        <nav className='mx-auto max-w-7xl px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16 lg:h-20'>
            {/* Logo */}
            <Link href={`/${lang}`} className='flex items-center gap-2 group shrink-0'>
              <div className='relative'>
                <Image src={logo} className='w-14 lg:w-16 transition-transform duration-300 group-hover:scale-105' alt='Nyx Studio' />
                <div className='absolute inset-0 bg-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
              </div>
            </Link>

            {/* Desktop nav */}
            <div className='hidden lg:flex items-center gap-1'>
              {/* Services mega-dropdown */}
              <div ref={servicesRef} className='relative'>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    servicesOpen
                      ? 'text-accent bg-accent/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                  }`}
                >
                  {t('NAV.SERVICES')}
                  <ChevronDown className={`size-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Mega menu */}
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[480px] rounded-2xl bg-card/95 backdrop-blur-2xl border border-border/50 shadow-2xl shadow-black/20 overflow-hidden transition-all duration-300 origin-top ${
                    servicesOpen
                      ? 'opacity-100 scale-100 visible'
                      : 'opacity-0 scale-95 invisible'
                  }`}
                >
                  <div className='p-2'>
                    <Link
                      href={`/${lang}/services`}
                      onClick={() => setServicesOpen(false)}
                      className='flex items-center justify-between px-4 py-3 rounded-xl bg-accent/5 border border-accent/10 mb-1 group/link'
                    >
                      <span className='font-medium text-foreground group-hover/link:text-accent transition-colors'>
                        {t('NAV.ALL_SERVICES')}
                      </span>
                      <ArrowRight className='size-4 text-accent transition-transform group-hover/link:translate-x-1' />
                    </Link>

                    <div className='h-px bg-border/50 my-1' />

                    <div className='grid grid-cols-1 gap-0.5'>
                      {serviceLinks.map(service => {
                        const IconComponent = getIcon(service.icon);
                        return (
                          <Link
                            key={service.href}
                            href={`/${lang}${service.href}`}
                            onClick={() => setServicesOpen(false)}
                            className='flex items-center gap-3 px-4 py-2.5 rounded-xl text-muted-foreground hover:bg-accent/5 hover:text-accent transition-all duration-200 group/item'
                          >
                            <div className='flex size-8 items-center justify-center rounded-lg bg-accent/10 group-hover/item:bg-accent/20 transition-colors'>
                              <IconComponent className='size-4 text-accent' />
                            </div>
                            <span className='text-sm font-medium'>{service.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {navigation.map(item => (
                <Link
                  key={item.href}
                  href={`/${lang}/${item.href}`}
                  className='relative px-4 py-2 rounded-full text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground hover:bg-secondary/50 group'
                >
                  {item.name}
                  <span className='absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent rounded-full transition-all duration-300 group-hover:w-4' />
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className='hidden lg:flex items-center gap-3'>
              <LanguageSwitcher />
              <Button
                asChild
                size='sm'
                className='relative rounded-full bg-accent hover:bg-accent/90 text-accent-foreground px-5 h-9 shadow-lg shadow-accent/20 transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 group overflow-hidden'
              >
                <Link href={`/${lang}/contact`} className='relative z-10'>
                  <span className='flex items-center gap-2'>
                    {t('NAV.FREE_CONSULTATION')}
                    <ArrowRight className='size-3.5 transition-transform duration-300 group-hover:translate-x-0.5' />
                  </span>
                </Link>
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className='flex lg:hidden items-center gap-2'>
              <LanguageSwitcher />
              <button
                type='button'
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className='relative flex items-center justify-center size-10 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors'
              >
                {mobileMenuOpen ? <X className='size-5' /> : <Menu className='size-5' />}
              </button>
            </div>
          </div>
        </nav>

        {/* Bottom gradient line on scroll */}
        <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu panel */}
        <div
          className={`absolute top-0 ${lang === 'fa' ? 'right-0' : 'left-0'} h-full w-[85%] max-w-sm bg-card/98 backdrop-blur-2xl border-border/50 shadow-2xl transition-all duration-500 overflow-y-auto ${
            lang === 'fa'
              ? `border-l ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`
              : `border-r ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`
          }`}
        >
          <div className='p-6 pt-20'>
            {/* Services section */}
            <div className='mb-6'>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className='flex items-center justify-between w-full py-3 text-lg font-semibold text-foreground'
              >
                {t('NAV.SERVICES')}
                <ChevronDown className={`size-5 text-muted-foreground transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-400 ${mobileServicesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className='pl-4 space-y-1 pb-4 border-l border-border/50 ml-2'>
                  <Link
                    href={`/${lang}/services`}
                    onClick={() => setMobileMenuOpen(false)}
                    className='block py-2 text-sm font-medium text-foreground hover:text-accent transition-colors'
                  >
                    {t('NAV.ALL_SERVICES')}
                  </Link>
                  {serviceLinks.map((service, i) => {
                    const IconComponent = getIcon(service.icon);
                    return (
                      <Link
                        key={service.href}
                        href={`/${lang}${service.href}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className='flex items-center gap-2.5 py-2 text-sm text-muted-foreground hover:text-accent transition-colors'
                        style={{ transitionDelay: mobileServicesOpen ? `${i * 50}ms` : '0ms' }}
                      >
                        <IconComponent className='size-4 text-accent/70' />
                        {service.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className='h-px bg-border/50' />

            {/* Nav links */}
            <div className='py-4 space-y-1'>
              {navigation.map((item, i) => (
                <Link
                  key={item.href}
                  href={`/${lang}/${item.href}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className='block py-3 text-base font-medium text-muted-foreground hover:text-foreground transition-colors'
                  style={{ transitionDelay: mobileMenuOpen ? `${(i + 1) * 50}ms` : '0ms' }}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className='h-px bg-border/50' />

            {/* CTA */}
            <div className='pt-6'>
              <Button
                asChild
                className='w-full h-12 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium shadow-lg shadow-accent/20'
              >
                <Link href={`/${lang}/contact`} onClick={() => setMobileMenuOpen(false)}>
                  <span className='flex items-center justify-center gap-2'>
                    {t('NAV.FREE_CONSULTATION')}
                    <ArrowRight className='size-4' />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
