import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// The five legal routes in noindex.json remain excluded until lawyer validation.
import noindexPaths from './src/content/noindex.json' with { type: 'json' };

// One build per language (scripts/merge-locales.mjs joins them): OC_LOCALE=en builds the same
// pages under /en/ with every import of src/content/<name>.ts replaced by src/content/en/<name>.ts
// when that file exists (the drawn app screens stay French: the app is French).
const locale = process.env.OC_LOCALE ?? 'fr';
if (!['fr', 'en'].includes(locale)) throw new Error(`Unknown OC_LOCALE "${locale}"`);
const localized = locale !== 'fr';
const contentDir = fileURLToPath(new URL('./src/content/', import.meta.url));

function localeContent() {
  return {
    name: 'omnicare-locale-content',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!localized || !importer || !/^\.\.?\//.test(source)) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      const file = resolved?.id.split('?')[0];
      if (!file || path.dirname(file) !== path.resolve(contentDir) || !file.endsWith('.ts')) return null;
      const twin = path.join(contentDir, locale, path.basename(file));
      return existsSync(twin) ? twin : null;
    },
  };
}

export default defineConfig({
  site: 'https://omnicare.tn',
  output: 'static',
  ...(localized ? { base: `/${locale}`, outDir: `./dist-locales/${locale}` } : {}),
  trailingSlash: 'always',
  // Fetch a page when its link is hovered or focused (tapped on phones), so it opens at once.
  // The browser skips it on data saver and slow connections.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // No home page: the site opens on the patient page (the host also answers 301, public/_redirects).
  redirects: { '/': localized ? `/${locale}/patients/` : '/patients/' },
  build: {
    format: 'directory',
    minify: { css: 'esbuild' },
    assetsInlineLimit: 0,
    inlineStylesheets: 'never',
  },
  security: {
    csp: {
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
  // One stylesheet for the whole site: one render-blocking request, cached for every next page.
  vite: {
    // npm run dev (scripts/dev.mjs): the French dev server passes /en/ on to the English one.
    ...(process.env.OC_DEV_EN_PORT ? {
      server: { proxy: { '/en': { target: `http://localhost:${process.env.OC_DEV_EN_PORT}`, ws: true } } },
    } : {}),
    // Each language keeps its own development cache (two dev servers run side by side).
    ...(localized ? { cacheDir: `./node_modules/.vite-${locale}` } : {}),
    build: { assetsInlineLimit: 0, cssCodeSplit: false },
    define: { 'import.meta.env.PUBLIC_OC_LOCALE': JSON.stringify(locale) },
    plugins: [localeContent()],
  },
  // The French build writes the sitemap; merge-locales.mjs adds the other languages to it.
  integrations: localized ? [] : [
    sitemap({
      filter: (page) => !noindexPaths.some((p) => new URL(page).pathname.startsWith(p)),
    }),
  ],
});
