// Node module hooks that let plain `node` import the site's content files (src/content/**/*.ts),
// which are written for Vite: extensionless imports, JSON without import attributes, and
// `import.meta.glob` (replaced by a stub that "finds" every requested image).
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

export async function resolve(specifier, context, next) {
  if (context.parentURL?.startsWith('file:') && /^\.\.?\//.test(specifier)) {
    const file = fileURLToPath(new URL(specifier, context.parentURL));
    if (/\.(png|jpe?g|webp|svg)$/.test(specifier)) return { url: pathToFileURL(file).href + '?asset', shortCircuit: true };
    if (!/\.[a-z]+$/.test(specifier) && existsSync(`${file}.ts`)) {
      return { url: pathToFileURL(`${file}.ts`).href, shortCircuit: true };
    }
  }
  return next(specifier, context);
}

export async function load(url, context, next) {
  if (url.endsWith('?asset')) return { format: 'module', source: 'export default {};', shortCircuit: true };
  if (url.endsWith('.json')) {
    return { format: 'module', source: `export default ${await readFile(new URL(url), 'utf8')};`, shortCircuit: true };
  }
  if (url.includes('/src/content/') && url.endsWith('.ts')) {
    const source = (await readFile(new URL(url), 'utf8')).replace(
      /import\.meta\.glob(<[^>]*>)?\(/g,
      '((pattern) => new Proxy({}, { get: (_, key) => ({ default: { src: String(key) } }) }))(',
    );
    return { format: 'module-typescript', source, shortCircuit: true };
  }
  return next(url, context);
}
