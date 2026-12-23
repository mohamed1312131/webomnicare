// Joins the language builds: copies dist-locales/<lang>/ (built under /<lang>/ by
// OC_LOCALE=<lang> astro build) into dist/<lang>/, and adds those pages to the sitemap.
// Files that belong to the whole site (public/, robots.txt, the sitemap) come from the French build.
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
  console.log(`merge-locales: ${language} → dist/${language}/`);
}
