import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// The five legal routes in noindex.json remain excluded until lawyer validation.
import noindexPaths from './src/content/noindex.json' with { type: 'json' };

export default defineConfig({
  site: 'https://omnicare.tn',
  output: 'static',
  trailingSlash: 'always',
  // No home page: the site opens on the patient page (the host also answers 301, public/_redirects).
  redirects: { '/': '/patients/' },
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
  vite: { build: { assetsInlineLimit: 0, cssCodeSplit: false } },
  integrations: [
    sitemap({
      filter: (page) => !noindexPaths.some((p) => new URL(page).pathname.startsWith(p)),
    }),
  ],
});
