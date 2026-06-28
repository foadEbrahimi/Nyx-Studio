'use client';

import { createContext, useContext, ReactNode } from 'react';
import { usePathname } from 'next/navigation';

interface LangContextType {
  lang: string;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang: string;
}) {
  const pathname = usePathname();
  const lang = pathname.startsWith('/fa') ? 'fa' : initialLang;

  return (
    <LangContext.Provider value={{ lang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error('useLang must be used within a LangProvider');
  }
  return context;
}
