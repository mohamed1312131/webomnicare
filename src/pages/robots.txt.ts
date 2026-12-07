import type { APIRoute } from 'astro';
export const GET: APIRoute = () => {
  const indexing = import.meta.env.PUBLIC_INDEXING === 'true';
  const body = indexing
    ? 'User-agent: *\nAllow: /\nSitemap: https://omnicare.tn/sitemap-index.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
