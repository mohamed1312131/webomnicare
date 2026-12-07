// Fails if src/ uses a var(--oc-…) that tokens.css does not define. No dependency.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve('src');
const tokens = await readFile(path.join(SRC, 'styles/tokens.css'), 'utf8');
const defined = new Set([...tokens.matchAll(/(--oc-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'assets') out.push(...(await walk(p))); }
    else if (/\.(astro|css|ts|tsx|js|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
}

const problems = [];
for (const file of await walk(SRC)) {
  const rel = path.relative(SRC, file).split(path.sep).join('/');
  (await readFile(file, 'utf8')).split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/var\(\s*(--oc-[a-z0-9-]+)/g)) {
      if (!defined.has(m[1])) problems.push(`src/${rel}:${i + 1}: undefined token ${m[1]}`);
    }
  });
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Token variables check passed (${defined.size} tokens defined).`);
