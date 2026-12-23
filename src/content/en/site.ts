// English draft translation of ../site.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import noindex from '../noindex.json';

// Same pages as the French list, under the /en prefix.
export const noindexPaths = noindex.map((path: string) => `/en${path}`);

export const site = {
  name: 'OmniCare',
  url: 'https://omnicare.tn/',
  email: 'support@omnicare.tn',
  logo: 'https://omnicare.tn/logo-512.png',
  locale: 'en_GB',
  language: 'en',
} as const;
