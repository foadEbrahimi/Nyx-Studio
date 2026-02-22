'use client';

import { createContext, useContext, ReactNode } from 'react';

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
  return (
    <LangContext.Provider value={{ lang: initialLang }}>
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
