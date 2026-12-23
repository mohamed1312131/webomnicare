// Translation check: every French content file has a twin in src/content/<locale>/ with the same
// structure, the same fixed values (ids, icons, statuses…), links moved under /<locale>/, and no
// text left in French. Run: node --import ./scripts/lib/register-content.mjs scripts/check-locales.mjs
import { readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve('src/content');
const locales = ['en'];
// Files that stay French on purpose: the drawn app screens (the app is French), the internal
// style guide page and the empty specialty list.
const untranslated = new Set(['screens.ts', 'styleguide.ts', 'specialites.ts']);
// Keys whose value is an identifier, never text.
const fixedKeys = new Set(['id', 'key', 'icon', 'status', 'screen', 'tone', 'kind', 'slug', 'lang', 'dir', 'photo', 'variant', 'web', 'app', 'image']);
// Texts that are identical in every language (brand names, language names, placeholders).
const sameEverywhere = new Set(['E-mail', 'Français', 'English', 'العربية', '[À confirmer]', '[À compléter par le juriste]']);
// French-only typography or words that must not remain in a translation.
const frenchMarks = /[«»]|\u00a0[:;?!]|\b(le|la|les|des|du|et|pour|vous|votre|vos|avec|dans|une|aux|sur|est)\b|[éèêàùçœ]/i;
const allowFrench = [/Ma Santé/g];

const problems = [];
const isPath = (value) => /^\/[a-z0-9\-/]*(#[a-z0-9-]+)?$/.test(value);
const isIdentifier = (value) => /^[a-z][a-zA-Z0-9-]*$/.test(value) || /^(#|mailto:|https?:)/.test(value) || /^[\w.+-]+@[\w.-]+$/.test(value);
// The language codes themselves change with the language.
const freeKeys = new Set(['language', 'locale']);
const hasWords = (value) => /(^|[^\p{L}])\p{Ll}{3,}/u.test(value);

function compare(fr, other, locale, where, key) {
  if (typeof fr === 'function') {
    if (typeof other !== 'function') return problems.push(`${where}: expected a function`);
    let a, b;
    try { a = fr('X'); b = other('X'); } catch { return; }
    if (typeof a === 'string') compare(a, b, locale, `${where}('X')`, key);
    return;
  }
  if (Array.isArray(fr)) {
    if (!Array.isArray(other)) return problems.push(`${where}: expected a list`);
    if (fr.length !== other.length) problems.push(`${where}: ${fr.length} items in French, ${other.length} in ${locale}`);
    fr.forEach((item, index) => compare(item, other[index], locale, `${where}[${index}]`, key));
    return;
  }
  if (fr && typeof fr === 'object') {
    if (!other || typeof other !== 'object') return problems.push(`${where}: expected an object`);
    const a = Object.keys(fr).sort().join(','), b = Object.keys(other).sort().join(',');
    if (a !== b) problems.push(`${where}: keys differ (French ${a} / ${locale} ${b})`);
    for (const name of Object.keys(fr)) compare(fr[name], other[name], locale, `${where}.${name}`, name);
    return;
  }
  if (typeof fr !== 'string') {
    if (fr !== other) problems.push(`${where}: ${JSON.stringify(fr)} in French, ${JSON.stringify(other)} in ${locale}`);
    return;
  }
  if (typeof other !== 'string') return problems.push(`${where}: expected text`);
  if (isPath(fr)) {
    if (other !== `/${locale}${fr}`) problems.push(`${where}: link "${other}" should be "/${locale}${fr}"`);
    return;
  }
  if (freeKeys.has(key)) return;
  if (fixedKeys.has(key) || isIdentifier(fr) || sameEverywhere.has(fr) || !hasWords(fr)) {
    if (fixedKeys.has(key) || isIdentifier(fr)) {
      if (fr !== other) problems.push(`${where}: fixed value "${fr}" changed to "${other}"`);
    }
    return;
  }
  if (fr === other) return problems.push(`${where}: still in French: "${fr.slice(0, 80)}"`);
  const stripped = allowFrench.reduce((text, pattern) => text.replace(pattern, ''), other);
  if (frenchMarks.test(stripped)) problems.push(`${where}: French left in "${other.slice(0, 80)}"`);
}

const files = (await readdir(root)).filter((name) => name.endsWith('.ts') && !untranslated.has(name)).sort();
for (const locale of locales) {
  for (const name of files) {
    const twin = path.join(root, locale, name);
    if (!existsSync(twin)) { problems.push(`${locale}/${name}: missing`); continue; }
    const fr = await import(pathToFileURL(path.join(root, name)).href);
    const other = await import(pathToFileURL(twin).href);
    const a = Object.keys(fr).sort().join(','), b = Object.keys(other).sort().join(',');
    if (a !== b) problems.push(`${locale}/${name}: exports differ (French ${a} / ${locale} ${b})`);
    for (const exported of Object.keys(fr)) compare(fr[exported], other[exported], locale, `${locale}/${name} ${exported}`, exported);
  }
}

if (problems.length) {
  console.error(`Locale check failed (${problems.length}):\n- ${problems.slice(0, 60).join('\n- ')}${problems.length > 60 ? `\n- … ${problems.length - 60} more` : ''}`);
  process.exit(1);
}
console.log(`Locale check passed (${locales.join(', ')}: ${files.length} files each).`);
