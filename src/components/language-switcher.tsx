'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';

const languages = [
  { code: 'fa', name: 'Persian', flag: '🇮🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
] as const;

export function LanguageSwitcher() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { lang } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(l => l.code === lang) || languages[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className='relative' ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300 text-sm font-medium text-foreground'
      >
        <Globe className='size-4 text-muted-foreground' />
        <span className='hidden sm:inline'>{currentLang.name}</span>
        <span className='sm:hidden'>{currentLang.flag}</span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className='absolute top-full mt-2 left-0 rtl:right-0 min-w-[140px] bg-popover/95 backdrop-blur-xl border border-border rounded-xl shadow-lg overflow-hidden z-50 animate-fade-in-scale'>
          {languages.map(language => {
            const langPath = pathname.replace(/^\/(en|fa)/, '');
            const href =
              `/${language.code}` +
              (langPath === '/' ? '' : langPath) +
              (searchParams.toString() ? `?${searchParams.toString()}` : '');

            return (
              <Link
                href={href}
                key={language.code}
                onClick={() => setIsOpen(false)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-200
        ${
          language.code === lang
            ? 'bg-accent/10 text-accent'
            : 'text-foreground hover:bg-secondary/50'
        }`}
              >
                <span>{language.flag}</span>
                <span>{language.name}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
