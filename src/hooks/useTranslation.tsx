'use client';

import { useEffect, useState, useCallback } from 'react';
import { useLang } from '@/app/[locale]/_provider/LangContext';
import en from '@/messages/en.json';
import fa from '@/messages/fa.json';

// Type برای پشتیبانی از nested keys
type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T & (string | number)]: T[K] extends object
        ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
        : `${K}`;
    }[keyof T & (string | number)]
  : never;

type MessagesType = typeof en;

export function useTranslation() {
  const { lang } = useLang();
  const [messages, setMessages] = useState<MessagesType>(
    lang === 'fa' ? fa : en,
  );

  useEffect(() => {
    setMessages(lang === 'fa' ? fa : en);
  }, [lang]);

  const t = useCallback(
    (key: NestedKeyOf<MessagesType>): string => {
      const keys = key.split('.');
      let result: any = messages;

      // پیمایش در مسیر nested
      for (const k of keys) {
        if (result && typeof result === 'object' && k in result) {
          result = result[k];
        } else {
          console.warn(
            `Missing translation key: "${key}" for language "${lang}"`,
          );
          return key; // اگر پیدا نشد، خود کلید را برگردان
        }
      }

      // اگر مقدار نهایی string باشد، برگردان
      if (typeof result === 'string') {
        return result;
      }

      // اگر مقدار نهایی string نبود
      console.warn(
        `Translation key "${key}" is not a string (type: ${typeof result})`,
      );
      return key;
    },
    [messages, lang],
  );

  return t;
}
