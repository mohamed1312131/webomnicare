import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url);
const home = await readFile(new URL('patients/index.html', dist), 'utf8');
const origin = new URL('https://omnicare.tn/');
const files = new Map();
const budget = 60_000;
let inline = 0;

// Vite emits local modules with literal specifiers, including lazy chunks.
const imports = (code) => [...code.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)["']((?:\.{1,2}\/|\/)[^"'\s]+\.js)["']/g)]
  .map(([, specifier]) => specifier);

async function measure(entry, relativeTo = origin) {
  const url = new URL(entry, relativeTo);
  if (url.origin !== origin.origin) throw new Error(`External homepage script: ${url.href}`);
  if (files.has(url.pathname)) return;
  const source = await readFile(new URL(url.pathname.slice(1), dist));
  files.set(url.pathname, gzipSync(source).length);
  for (const dependency of imports(source.toString())) await measure(dependency, url);
}

for (const [, attributes, source] of home.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  if (/\btype=["']application\/ld\+json["']/.test(attributes)) continue;
  const entry = attributes.match(/\bsrc=["']([^"']+)["']/)?.[1];
  if (entry) {
    await measure(entry);
  } else if (source.trim()) {
    files.set(`inline script ${++inline}`, gzipSync(source).length);
    for (const dependency of imports(source)) await measure(dependency);
  }
}

let total = 0;
for (const [file, bytes] of [...files].sort()) {
  console.log(`${file}: ${bytes} B gzip`);
  total += bytes;
}
console.log(`Entry page (/patients/) JavaScript: ${total} / ${budget} B gzip`);
if (total > budget) process.exitCode = 1;
