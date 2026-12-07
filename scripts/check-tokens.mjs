// Fails if a colour literal appears in src/ outside the token files. No dependency.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(process.argv[2] ?? 'src');
const ALLOWED = new Set(['styles/tokens.css', 'styles/token-values.ts']);
const EXT = new Set(['.astro', '.css', '.ts', '.tsx', '.js', '.mjs']);
// #rgb, #rgba, #rrggbb, #rrggbbaa as a whole word; rgb()/rgba()/hsl()/hsla()
const HEX = /(?<![\w&/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])/g;
const FN = /\b(?:rgba?|hsla?)\s*\(/g;

export function findColours(text) {
  const found = [];
  text.split('\n').forEach((line, i) => {
    // ignore URL fragments like href="#contenu" / "#section-2" (not hex-only, handled by regex)
    for (const m of line.matchAll(HEX)) found.push({ line: i + 1, match: m[0] });
    for (const m of line.matchAll(FN)) found.push({ line: i + 1, match: m[0] });
  });
  return found;
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'assets') out.push(...(await walk(p))); }
    else if (EXT.has(path.extname(e.name))) out.push(p);
  }
  return out;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const problems = [];
  for (const file of await walk(ROOT)) {
    const rel = path.relative(ROOT, file).split(path.sep).join('/');
    if (ALLOWED.has(rel)) continue;
    for (const f of findColours(await readFile(file, 'utf8'))) problems.push(`src/${rel}:${f.line}: colour literal found: ${f.match}`);
  }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log('Token check passed.');
}
