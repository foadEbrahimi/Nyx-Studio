'use client';

import { useCallback } from 'react';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import en from '@/messages/en.json';
import fa from '@/messages/fa.json';

const messagesMap: Record<string, typeof en> = { en, fa };

export function useTranslation() {
  const { lang } = useLang();
  const messages = messagesMap[lang] || en;

  const t = useCallback(
    (key: string): any => {
      const keys = key.split('.');
      let result: any = messages;

      for (const k of keys) {
        if (result && typeof result === 'object' && k in result) {
          result = result[k];
        } else {
          console.warn(
            `Missing translation key: "${key}" for language "${lang}"`,
          );
          return key;
        }
      }

      return result;
    },
    [messages, lang],
  );

  return t;
}
