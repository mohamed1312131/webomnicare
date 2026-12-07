import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve(process.argv[2] ?? 'dist');
const problems = [];
const required = {
  'content-security-policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests",
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'x-frame-options': 'DENY',
  'cross-origin-opener-policy': 'same-origin',
};

try {
  const contents = await readFile(path.join(dist, '_headers'), 'utf8');
  const headers = new Map();
  let appliesToAll = false;
  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      appliesToAll = trimmed === '/*';
    } else if (appliesToAll) {
      const match = trimmed.match(/^([^:]+):\s*(.*)$/);
      if (!match) continue;
      const [, name, value] = match;
      const key = name.toLowerCase();
      if (headers.has(key)) problems.push(`_headers: duplicate ${name} under /*`);
      headers.set(key, value);
    }
  }
  for (const [name, value] of Object.entries(required)) {
    if (headers.get(name) !== value) problems.push(`_headers: expected ${name}: ${value} under /*`);
  }
} catch (error) {
  problems.push(`_headers: ${error.message}`);
}

function attributes(tag) {
  const values = new Map();
  for (const [, name, doubleQuoted, singleQuoted, bare] of tag.matchAll(/\s([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    const key = name.toLowerCase();
    if (!values.has(key)) values.set(key, doubleQuoted ?? singleQuoted ?? bare ?? '');
  }
  return values;
}

async function checkHtml(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await checkHtml(file);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = await readFile(file, 'utf8');
      const relative = path.relative(dist, file);
      const tags = /<!--[^]*?-->|(<(script|style|textarea|title)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>)[^]*?<\/\2\s*>|(<([a-z][\w:-]*)(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>)/gi;
      for (const [, rawOpening, rawName, opening, name] of html.matchAll(tags)) {
        if (!rawOpening && !opening) continue;
        const tag = (rawName ?? name).toLowerCase();
        const attrs = attributes(rawOpening ?? opening);
        if (tag === 'style') problems.push(`${relative}: inline <style> block`);
        if (attrs.has('style')) problems.push(`${relative}: inline style attribute on <${tag}>`);
        if (tag === 'script' && !attrs.get('src') && attrs.get('type')?.trim().toLowerCase() !== 'application/ld+json') {
          problems.push(`${relative}: inline executable <script>`);
        }
      }
    }
  }
}

await checkHtml(dist);
if (problems.length) {
  console.error(`Headers check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Headers check passed.');
