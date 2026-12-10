import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));
const content = path.join(root, 'src/content');
const cache = new Map();

// Evaluate only the local content modules so reused values and generated legal sections are included.
function load(file) {
  if (cache.has(file)) return cache.get(file);
  if (file.endsWith('.json')) return JSON.parse(readFileSync(file, 'utf8'));
  const source = readFileSync(file, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    fileName: file,
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  const exports = {};
  cache.set(file, exports);
  const requireContent = (specifier) => {
    const target = path.resolve(path.dirname(file), specifier);
    if (!specifier.startsWith('.') || !target.startsWith(content + path.sep)) {
      throw new Error(`Unexpected content dependency: ${specifier}`);
    }
    return load(path.extname(target) ? target : target + '.ts');
  };
  new Function('exports', 'require', outputText)(exports, requireContent);
  return exports;
}

const routes = {
  'journey.process.chapters': '/, /patients/',
  'journey.process.doctor': '/medecins/',
  'journey.features.patient': '/, /patients/',
  'homeClosing.faq': '/, /patients/, /aide/',
  'homeClosing.doctor': '/, /medecins/',
  'doctors.faq': '/medecins/, /aide/',
  doctorJoin: '/medecins/rejoindre/',
  doctorThanks: '/medecins/merci/',
  doctors: '/medecins/',
  patients: '/patients/',
  securite: '/securite/',
  about: '/a-propos/',
  partners: '/partenaires/',
  partnerForm: '/partenaires/',
  contact: '/contact/',
  help: '/aide/',
  verify: '/verifier/',
  app: '/app/',
  navigation: 'Toutes les pages',
  notFound: '/404/',
  styleguide: '/styleguide/',
  formErrors: '/medecins/rejoindre/, /contact/, /verifier/',
};
const placeholders = [];
const statuses = [];
const disabled = [];

function visit(value, key, file, page, context = '') {
  const override = Object.entries(routes).find(([prefix]) => key === prefix || key.startsWith(prefix + '.'));
  const location = override?.[1] ?? page;
  if (typeof value === 'string') {
    for (const [marker] of value.matchAll(/\[À (?:confirmer|compléter[^\]]*)\]/g)) {
      placeholders.push(`${location} — ${context ? context + ' · ' : ''}${marker} · \`${file}\` (${key})`);
    }
    return;
  }
  if (!value || typeof value !== 'object') return;

  const itemPage = typeof value.slug === 'string' ? `/${value.slug}/` : location;
  const label = value.title ?? value.question ?? value.label ?? context;
  if (value.status === 'bientot' || value.status === 'masque') {
    statuses.push(`${itemPage} — ${label || key} · \`${value.status}\` · \`${file}\``);
  }
  if (key.startsWith('navigation.') && value.href === '[À confirmer]') {
    disabled.push(`${itemPage} — ${value.label} · \`aria-disabled="true"\` · \`${file}\``);
  }
  for (const [property, nested] of Object.entries(value)) {
    const next = `${key}.${property}`;
    // This is a selection of homeClosing.faq and is already listed against all its routes.
    if (next !== 'patients.faq') visit(nested, next, file, itemPage, label);
  }
}

for (const name of readdirSync(content).filter((name) => name.endsWith('.ts')).sort()) {
  if (name === 'shots.ts') continue; // image list (needs the bundler), no copy to check
  const file = path.join(content, name);
  for (const [key, value] of Object.entries(load(file))) {
    // Both aliases are traversed through the navigation object where they are used.
    if (key === 'pendingHref' || key === 'accountDeletionLink') continue;
    visit(value, key, path.relative(root, file), '/');
  }
}

const { legalPages } = load(path.join(content, 'legal.ts'));
const noindex = load(path.join(content, 'noindex.json'));
const launch = [
  ...legalPages.map(({ slug }) => `/${slug}/ — ${noindex.includes(`/${slug}/`)
    ? 'Toujours en `noindex` jusqu’à validation juridique · `src/content/noindex.json`'
    : 'Vérifier la validation juridique · `src/content/noindex.json`'}`),
  'Définir `PUBLIC_INDEXING=true` au lancement · `src/components/Seo.astro`, `src/pages/robots.txt.ts`',
  'Ajouter le texte prévu en W5 à l’image de partage · `public/og-default.png`',
];

const groups = [
  ['Textes et valeurs à confirmer', placeholders],
  ['Contenus à vérifier', statuses],
  ['Liens désactivés', disabled],
  ['Validation et publication', launch],
];
const total = groups.reduce((sum, [, items]) => sum + items.length, 0);
const output = [
  '# Checklist de lancement OmniCare',
  '',
  `${total} éléments. Généré par \`node scripts/list-placeholders.mjs\`.`,
  ...groups.flatMap(([title, items]) => ['', `## ${title}`, '', ...items.map((item) => `- [ ] ${item}`)]),
  '',
].join('\n');
writeFileSync(path.join(root, 'docs/launch-checklist.md'), output);
console.log(`Launch checklist: ${total} items.`);
