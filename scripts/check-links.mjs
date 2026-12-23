import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve(process.argv[2] ?? 'dist');
const site = new URL('https://omnicare.tn/');
const files = new Set();

async function collect(directory) {
  for (const entry of await readdir(path.join(dist, directory), { withFileTypes: true })) {
    const name = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) await collect(name);
    else if (entry.isFile()) files.add(name);
  }
}

function decodeHtml(value) {
  const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (match, entity) => {
    if (entity[0] !== '#') return entities[entity.toLowerCase()] ?? match;
    const hex = entity[1].toLowerCase() === 'x';
    const codePoint = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
    return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : match;
  });
}

function readTags(html) {
  // Keep opening tags on raw-text elements so script src attributes are checked.
  const tags = /<!--[^]*?-->|(<(script|style|textarea|title)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>)[^]*?<\/\2\s*>|(<([a-z][\w:-]*)(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>)/gi;
  const attributes = /\s([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  return [...html.matchAll(tags)].flatMap(([, rawTag, rawName, tag, name]) => {
    const opening = rawTag ?? tag;
    if (!opening) return [];
    const values = new Map();
    for (const [, key, doubleQuoted, singleQuoted, unquoted] of opening.matchAll(attributes)) {
      const attribute = key.toLowerCase();
      if (!values.has(attribute)) {
        values.set(attribute, decodeHtml(doubleQuoted ?? singleQuoted ?? unquoted ?? ''));
      }
    }
    return [{ name: (rawName ?? name).toLowerCase(), values }];
  });
}

function findFile(pathname) {
  const decoded = decodeURIComponent(pathname);
  const notFound = decoded.match(/^\/((?:en|ar)\/)?404\/$/);
  if (notFound && files.has(`${notFound[1] ?? ''}404.html`)) return `${notFound[1] ?? ''}404.html`;
  const name = decoded.slice(1);
  if (files.has(name)) return name;
  const index = path.posix.join(name, 'index.html');
  return files.has(index) ? index : undefined;
}

await collect('');
const documents = new Map();
for (const file of files) {
  if (!/\.(html|svg)$/.test(file)) continue;
  const tags = readTags(await readFile(path.join(dist, file), 'utf8'));
  const ids = new Set(tags.flatMap(({ values }) => values.has('id') ? [values.get('id')] : []));
  documents.set(file, { tags, ids });
}
if (![...documents.keys()].some((file) => file.endsWith('.html'))) {
  console.error('Link check failed: no HTML pages found.');
  process.exit(1);
}

const problems = new Set();
for (const [file, { tags }] of documents) {
  if (!file.endsWith('.html')) continue;
  const route = '/' + file.replace(/(^|\/)index\.html$/, '$1');
  const base = new URL(route, site);
  for (const { name, values } of tags) {
    for (const attribute of ['href', 'src']) {
      const value = values.get(attribute);
      if (value === undefined) continue;
      if (attribute === 'href' && name === 'a' && values.get('aria-disabled') === 'true') continue;
      const location = `${route} ${attribute}="${value}"`;
      try {
        const target = new URL(value, base);
        if (target.protocol === 'mailto:') continue;
        if (target.protocol !== 'https:' && target.protocol !== 'http:') {
          problems.add(`${location} → unsupported URL scheme`);
          continue;
        }
        if (target.host !== site.host) continue;
        // A page in another language links only to pages of its own language; language
        // switches (links with hreflang) are the exception. Files with an extension are assets.
        const language = route.match(/^\/(en|ar)\//)?.[1];
        if (language && attribute === 'href' && !values.has('hreflang') && !/\.[a-z0-9]+$/i.test(target.pathname)
            && !target.pathname.startsWith(`/${language}/`)) {
          problems.add(`${location} → leaves the ${language} pages`);
        }
        const destination = findFile(target.pathname);
        if (!destination) {
          problems.add(`${location} → missing built file`);
        } else if (target.href.includes('#')) {
          const id = decodeURIComponent(target.hash.slice(1));
          if (!id || !documents.get(destination)?.ids.has(id)) {
            problems.add(`${location} → missing id in ${destination}`);
          }
        }
      } catch {
        problems.add(`${location} → invalid URL`);
      }
    }
  }
}
if (problems.size) {
  console.error(`Link check failed (${problems.size}):\n- ${[...problems].sort().join('\n- ')}`);
  process.exit(1);
}
console.log('Link check passed.');
