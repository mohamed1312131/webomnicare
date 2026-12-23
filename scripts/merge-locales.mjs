// Joins the language builds: copies dist-locales/<lang>/ (built under /<lang>/ by
// OC_LOCALE=<lang> astro build) into dist/<lang>/, and adds those pages to the sitemap.
// Files that belong to the whole site (public/, robots.txt, the sitemap) come from the French build.
import { createHash } from 'node:crypto';
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const languages = ['en'];
const dist = path.resolve('dist');
const shared = new Set([...(await readdir('public')), 'robots.txt']);
const skip = (name) => shared.has(name) || /^sitemap-(index|\d+)\.xml$/.test(name) || name === 'styleguide';

for (const language of languages) {
  const source = path.resolve('dist-locales', language);
  if (!existsSync(path.join(source, 'patients', 'index.html'))) {
    console.error(`merge-locales: ${source} has no pages; run OC_LOCALE=${language} astro build first.`);
    process.exit(1);
  }
  const target = path.join(dist, language);
  await rm(target, { recursive: true, force: true });
  for (const name of await readdir(source)) {
    if (!skip(name)) await cp(path.join(source, name), path.join(target, name), { recursive: true });
  }

  // One sitemap entry per French page that exists in this language.
  for (const name of (await readdir(dist)).filter((file) => /^sitemap-\d+\.xml$/.test(file))) {
    const file = path.join(dist, name);
    const xml = await readFile(file, 'utf8');
    const added = [...xml.matchAll(/<url><loc>https:\/\/omnicare\.tn(\/[^<]*)<\/loc><\/url>/g)]
      .filter(([, route]) => existsSync(path.join(target, route, 'index.html')))
      .map(([, route]) => `<url><loc>https://omnicare.tn/${language}${route}</loc></url>`);
    await writeFile(file, xml.replace('</urlset>', `${added.join('')}</urlset>`));
  }
  const count = await shareAssets(language, target);
  console.log(`merge-locales: ${language} → dist/${language}/ (${count} files shared with /_astro/)`);
}

// Images, fonts and styles are the same in every language, but each build writes its own copy
// (often under another name). Pages of this language use the French build's files instead, so
// a change of language downloads nothing twice. Scripts stay: they carry the texts.
async function shareAssets(language, target) {
  const digest = async (file) => createHash('sha256').update(await readFile(file)).digest('hex');
  const common = path.join(dist, '_astro');
  const own = path.join(target, '_astro');
  const byContent = new Map();
  for (const name of await readdir(common)) byContent.set(await digest(path.join(common, name)), name);

  const sharedName = new Map();
  const address = new RegExp(`/${language}/_astro/([^"'\\s),>]+)`, 'g');
  const rewrite = (text) => text.replace(address, (match, raw) => {
    const name = sharedName.get(decodeURIComponent(raw));
    return name ? `/_astro/${raw.includes('%') ? encodeURI(name) : name}` : match;
  });
  const share = async (name) => {
    const twin = byContent.get(await digest(path.join(own, name)));
    if (!twin) return;
    sharedName.set(name, twin);
    await rm(path.join(own, name));
  };

  // page-hold.js is a script on its own (no texts, nothing imports it): shared too.
  const names = await readdir(own);
  for (const name of names.filter((file) => !/\.(css|js)$/.test(file) || /^page-hold\./.test(file))) await share(name);
  // Styles name their fonts by address: point them to the shared fonts first, then compare.
  for (const name of names.filter((file) => file.endsWith('.css'))) {
    const file = path.join(own, name);
    await writeFile(file, rewrite(await readFile(file, 'utf8')));
    await share(name);
  }
  const texts = [];
  const collect = async (folder) => {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) await collect(file);
      else if (/\.(html|js|css)$/.test(entry.name)) texts.push(file);
    }
  };
  await collect(target);
  for (const file of texts) {
    const text = await readFile(file, 'utf8');
    const next = rewrite(text);
    if (next !== text) await writeFile(file, next);
  }
  return sharedName.size;
}
