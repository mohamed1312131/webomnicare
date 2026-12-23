// SEO check on the built site (dist/). No dependency. Exit 1 on any problem.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import noindexPaths from '../src/content/noindex.json' with { type: 'json' };

const DIST = path.resolve(process.argv[2] ?? 'dist');
const problems = [];
const indexing = process.env.PUBLIC_INDEXING === 'true';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function routeOf(file) {
  let r = '/' + path.relative(DIST, file).split(path.sep).join('/');
  r = r.replace(/index\.html$/, '').replace(/\.html$/, '/');
  return r;
}

function metaContent(html, attr, value) {
  const tags = html.match(new RegExp(`<meta\\b[^>]*\\b${attr}="${value}"[^>]*>`, 'g')) || [];
  return tags.map((t) => decode((t.match(/\bcontent="([^"]*)"/) || [])[1] ?? ''));
}

function imageAttributes(tag) {
  const attributes = new Map();
  const attr = /\s([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const [, name, doubleQuoted, singleQuoted, bare] of tag.matchAll(attr)) {
    attributes.set(name.toLowerCase(), doubleQuoted ?? singleQuoted ?? bare ?? '');
  }
  return attributes;
}

const titles = new Map();
const descriptions = new Map();
const indexable = new Set();
const pairs = new Set();
const routesBuilt = new Set();

for (const file of await walk(DIST)) {
  const route = routeOf(file);
  const html = await readFile(file, 'utf8');
  // A redirect stub (/ → /patients/) is not a page: it only has to be noindex.
  if (/<meta http-equiv="refresh"/.test(html)) {
    if (!/<meta name="robots" content="noindex"/.test(html)) problems.push(`${route}  redirect page must be noindex`);
    continue;
  }
  const fail = (msg) => problems.push(`${route}  ${msg}`);
  routesBuilt.add(route);
  const isNoindex = noindexPaths.some((p) => route.replace(/^\/(en|ar)\//, '/').startsWith(p));

  const robotsTags = metaContent(html, 'name', 'robots');
  const directives = new Set((robotsTags[0] ?? '').toLowerCase().split(',').map((value) => value.trim()));
  const canIndex = indexing && !isNoindex;
  const expected = canIndex ? 'index' : 'noindex';
  const opposite = canIndex ? 'noindex' : 'index';
  if (robotsTags.length !== 1 || !directives.has(expected) || directives.has(opposite)
      || (canIndex && directives.has('none'))) {
    fail(`expected one robots meta tag with ${expected}`);
  }
  if (!isNoindex) indexable.add(route);

  const language = route.match(/^\/(en|ar)\//)?.[1] ?? 'fr';
  if (!new RegExp(`<html\\b[^>]*\\blang="${language}"`).test(html)) fail(`missing <html lang="${language}">`);
  const pageRoute = language === 'fr' ? route : route.slice(language.length + 1);

  // Language pairs: every page names its French and English versions and the default (French).
  // The internal style guide exists only in French.
  if (!/\/404\/$/.test(route) && !route.startsWith('/styleguide/')) {
    const alternates = new Map([...html.matchAll(/<link\b[^>]*\brel="alternate"[^>]*>/g)].map(([tag]) => [
      (tag.match(/\bhreflang="([^"]*)"/) || [])[1], (tag.match(/\bhref="([^"]*)"/) || [])[1],
    ]));
    const expected = { fr: pageRoute, en: `/en${pageRoute}`, 'x-default': pageRoute };
    for (const [lang, target] of Object.entries(expected)) {
      if (alternates.get(lang) !== `https://omnicare.tn${target}`) fail(`hreflang ${lang} should be https://omnicare.tn${target}, found ${alternates.get(lang)}`);
      else pairs.add(target);
    }
  }

  const t = html.match(/<title>([\s\S]*?)<\/title>/g) || [];
  if (t.length !== 1) fail(`expected 1 <title>, found ${t.length}`);
  const title = t.length ? decode(t[0].replace(/<\/?title>/g, '').trim()) : '';
  if (title && (title.length < 15 || title.length > 65)) fail(`title length ${title.length} (15–65): "${title}"`);
  if (route !== '/' && t.length === 1 && !title.endsWith(' | OmniCare')) {
    fail('non-home title must end with " | OmniCare"');
  }

  const d = metaContent(html, 'name', 'description');
  if (d.length !== 1) fail(`expected 1 meta description, found ${d.length}`);
  const desc = d[0] ?? '';
  if (d.length === 1 && (desc.length < 70 || desc.length > 160)) fail(`description length ${desc.length} (70–160)`);

  // Ignore comments, raw-text elements, and markup-like text in attributes.
  const tags = html.matchAll(/<!--[^]*?-->|<(script|style|textarea)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>[^]*?<\/\1\s*>|<([a-z][\w:-]*)(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi);
  let h1 = 0;
  let previousHeading = 0;
  for (const [tag, , name] of tags) {
    if (!name) continue;
    const heading = /^h([1-6])$/i.exec(name);
    if (heading) {
      const level = Number(heading[1]);
      if (level === 1) h1++;
      if (level > previousHeading + 1) {
        fail(previousHeading ? `skipped heading level: <h${previousHeading}> → <h${level}>` : `first heading must be <h1>, found <h${level}>`);
      }
      previousHeading = level;
    }

    if (name.toLowerCase() === 'img') {
      const attrs = imageAttributes(tag);
      if (!attrs.has('alt')) fail(`<img> without alt: ${tag.slice(0, 80)}`);
      const missing = ['width', 'height'].filter((dimension) => !/^[0-9]+$/.test(attrs.get(dimension) ?? '') || Number(attrs.get(dimension)) <= 0);
      if (missing.length) fail(`<img> needs positive integer dimensions: ${missing.join(', ')}`);
    }
  }
  if (h1 !== 1) fail(`expected 1 <h1>, found ${h1}`);

  if (!/<link\b[^>]*\brel="canonical"[^>]*\bhref="https:\/\/omnicare\.tn\/[^"]*\/"/.test(html) &&
      !/<link\b[^>]*\brel="canonical"[^>]*\bhref="https:\/\/omnicare\.tn\/"/.test(html))
    fail('missing or invalid canonical (absolute https://omnicare.tn/… with trailing slash)');

  for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) {
    if (metaContent(html, 'property', p).length !== 1) fail(`missing ${p}`);
  }

  const ld = html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g) || [];
  if (ld.length !== 1) fail(`expected 1 JSON-LD block, found ${ld.length}`);
  for (const block of ld) {
    const json = block.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '');
    try { JSON.parse(json); } catch { fail('JSON-LD is not valid JSON'); }
  }

  if (!isNoindex) {
    if (title) titles.set(`${language} ${title}`, [...(titles.get(`${language} ${title}`) || []), route]);
    if (desc) descriptions.set(`${language} ${desc}`, [...(descriptions.get(`${language} ${desc}`) || []), route]);
  }
}

for (const [v, routes] of titles) if (routes.length > 1) problems.push(`duplicate title on ${routes.join(', ')}: "${v}"`);
for (const target of pairs) if (!routesBuilt.has(target)) problems.push(`hreflang points to a page that is not built: ${target}`);
for (const [, routes] of descriptions) if (routes.length > 1) problems.push(`duplicate description on ${routes.join(', ')}`);

// Verify crawler policy and all sitemap files referenced by the index.
try {
  const robots = await readFile(path.join(DIST, 'robots.txt'), 'utf8');
  if (indexing) {
    if (!/^User-agent:\s*\*\s*$/im.test(robots) || !/^Allow:\s*\/\s*$/im.test(robots)
        || /^Disallow:[ \t]*[^\s#]/im.test(robots)) {
      problems.push('production robots.txt must allow all crawlers');
    }
    if (!/^Sitemap:\s*https:\/\/omnicare\.tn\/sitemap-index\.xml\s*$/im.test(robots)) {
      problems.push('production robots.txt must list the sitemap');
    }
  } else if (!/^Disallow:\s*\/\s*$/im.test(robots)) {
    problems.push('robots.txt must disallow everything while PUBLIC_INDEXING is not "true"');
  }
} catch { problems.push('dist/robots.txt missing'); }

try {
  const siteOrigin = 'https://omnicare.tn';
  const locations = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => decode(url.trim()));
  const index = await readFile(path.join(DIST, 'sitemap-index.xml'), 'utf8');
  const sitemaps = locations(index);
  if (!sitemaps.length) problems.push('sitemap-index.xml lists no sitemap files');

  const routes = new Set();
  for (const entry of sitemaps) {
    const url = new URL(entry);
    if (url.origin !== siteOrigin || !/^\/sitemap-\d+\.xml$/.test(url.pathname)) {
      problems.push(`unexpected sitemap index entry: ${entry}`);
      continue;
    }
    const sitemap = await readFile(path.join(DIST, url.pathname.slice(1)), 'utf8');
    for (const location of locations(sitemap)) {
      const page = new URL(location);
      if (page.origin !== siteOrigin) {
        problems.push(`unexpected sitemap URL: ${location}`);
        continue;
      }
      const route = page.pathname.replace(/\/?$/, '/');
      if (noindexPaths.some((excluded) => route.replace(/^\/(en|ar)\//, '/').startsWith(excluded))) {
        problems.push(`sitemap contains noindex page ${location}`);
      }
      routes.add(route);
    }
  }
  if (indexing) {
    for (const route of indexable) if (!routes.has(route)) problems.push(`sitemap missing indexable route ${route}`);
  }
} catch (error) { problems.push(`could not read sitemap: ${error.message}`); }

if (problems.length) {
  console.error(`SEO check failed (${problems.length}):\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log('SEO check passed.');
