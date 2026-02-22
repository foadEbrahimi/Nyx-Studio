import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'fa'],

  // Used when no locale matches
  defaultLocale: 'fa',
  localeDetection: false,
  // Automatically redirect to locale-prefixed paths
  localePrefix: 'always'
});
