// The language of the current build (astro.config.mjs, OC_LOCALE) and the addresses of a page
// in every language. Pages keep the same names in every language: /medecins/ and /en/medecins/.
export const locales = ['fr', 'en', 'ar'] as const;
export type Locale = (typeof locales)[number];
// Languages whose pages exist. Arabic follows in step 2.
export const liveLocales: readonly Locale[] = ['fr', 'en'];
export const defaultLocale: Locale = 'fr';
export const locale = (import.meta.env.PUBLIC_OC_LOCALE ?? defaultLocale) as Locale;
export const direction = locale === 'ar' ? 'rtl' : 'ltr';
// Pages built only in French (the internal style guide).
const frenchOnly = ['/styleguide/'];

const prefix = (lang: Locale) => (lang === defaultLocale ? '' : `/${lang}`);

/** A site path (« /medecins/ ») in the current language (« /en/medecins/ »). */
export function localePath(href: string): string {
  return href.startsWith('/') && !href.startsWith(`${prefix(locale)}/`) ? `${prefix(locale)}${href}` : href;
}

/** The French path of the current page, without the language prefix. */
export function pagePath(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const own = prefix(locale);
  return own && path.startsWith(`${own}/`) ? path.slice(own.length) : path;
}

/** The same page in another language, or undefined when it does not exist there. */
export function pathIn(lang: Locale, pathname: string): string | undefined {
  const page = pagePath(pathname);
  // The 404 page has no address: its language links open the default page of each language.
  if (page === '/404/') return liveLocales.includes(lang) ? `${prefix(lang)}/patients/` : undefined;
  if (!liveLocales.includes(lang) || (lang !== defaultLocale && frenchOnly.some((p) => page.startsWith(p)))) return undefined;
  return `${prefix(lang)}${page}`;
}
