// Writes every visible text of the site, page by page and section by section, to
// docs/content/website-texts.md so the CEO can review it. Each text carries its content key
// (src/content/*.ts) so a reviewed copy can be applied back line by line.
// Usage: npm run build, keep `astro preview` on port 4357 running, then
//   node scripts/export-texts.mjs [http://127.0.0.1:4357]
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { launchChrome } from './lib/cdp.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const content = path.join(root, 'src/content');
const base = process.argv[2] ?? 'http://127.0.0.1:4357';
const output = path.join(root, 'docs/content/website-texts.md');

// --- Content modules (same loader as list-placeholders.mjs) ---------------------------------
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  if (file.endsWith('.json')) return JSON.parse(readFileSync(file, 'utf8'));
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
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

const norm = (text) => text.replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
// Visible words, not identifiers, paths or statuses.
const isText = (value) => /\p{L}/u.test(value)
  && !/^[a-z0-9_-]+$/.test(value)
  && !/^[a-z]{2}[-_][A-Z]{2}$/.test(value)
  && !/^\p{Lu}{1,2}$/u.test(value) // avatar initials in the drawn screens
  && !/^[a-z]+(?:[A-Z][a-z0-9]*)+$/.test(value) // camelCase identifiers (screen names)
  && !/^(\/|#|https?:|mailto:|tel:)/.test(value);

const byValue = new Map(); // normalized text -> [{ key, file }]
const allKeys = new Map(); // key -> { text, file, hidden }
function visit(value, key, file, hidden) {
  if (typeof value === 'string') {
    if (!isText(value) || key.endsWith('.href')) return;
    const text = norm(value);
    allKeys.set(key, { text: value, file, hidden });
    if (!byValue.has(text)) byValue.set(text, []);
    byValue.get(text).push({ key, file });
    return;
  }
  if (!value || typeof value !== 'object') return;
  const masked = hidden || value.status === 'masque';
  for (const [property, nested] of Object.entries(value)) visit(nested, `${key}.${property}`, file, masked);
}
for (const name of readdirSync(content).filter((name) => name.endsWith('.ts')).sort()) {
  if (name === 'styleguide.ts') continue; // internal page, not part of the public site
  if (name === 'shots.ts') continue; // image list (needs the bundler); its texts are read from the pages
  const file = `src/content/${name}`;
  for (const [key, value] of Object.entries(load(path.join(content, name)))) {
    if (key === 'pendingHref') continue;
    visit(value, key, file, false);
  }
}

// --- Pages ------------------------------------------------------------------------------------
const { legalPages } = load(path.join(content, 'legal.ts'));
const pages = [
  ['/patients/', 'Page Patients'],
  ['/medecins/', 'Page Médecins'],
  ['/medecins/rejoindre/', 'Formulaire « Rejoindre OmniCare » (médecins)'],
  ['/medecins/merci/', 'Page « Merci » (après le formulaire médecin)'],
  ['/partenaires/', 'Page Partenaires'],
  ['/assureurs/', 'Page Assureurs'],
  ['/a-propos/', 'À propos'],
  ['/securite/', 'Sécurité'],
  ['/aide/', 'Aide'],
  ['/contact/', 'Contact'],
  ['/verifier/', 'Vérifier un document'],
  ['/app/', "Télécharger l'application"],
  ['/404.html', 'Page introuvable (erreur 404)'],
  ...legalPages.map(({ slug, title }) => [`/${slug}/`, `Page légale : ${title}`]),
];
// Content exports that belong to one page, used to pick a key when a text exists twice.
const owners = {
  '/patients/': ['patients', 'home', 'journey', 'homeClosing'], '/medecins/': ['doctors'],
  '/medecins/rejoindre/': ['doctorJoin', 'formErrors', 'specialites'], '/medecins/merci/': ['doctorThanks'],
  '/partenaires/': ['partners', 'partnerForm', 'partnerScreens'],
  '/assureurs/': ['insurers', 'insurerForm', 'insurerScreens'], '/a-propos/': ['about'],
  '/securite/': ['securite'], '/aide/': ['help'], '/contact/': ['contact'], '/verifier/': ['verify'],
  '/app/': ['app'], '/404.html': ['notFound'],
};

// Runs in the page: every text in document order, with its section and its role.
const extract = (known) => `(() => {
  const known = new Set(${JSON.stringify(known)});
  const norm = (t) => t.replace(/[\\u00a0\\u202f]/g, ' ').replace(/\\s+/g, ' ').trim();
  const groups = new Map();
  const items = [];
  const groupOf = (el) => el.closest('[data-site-header]') || el.closest('footer') || el.closest('[data-mobile-cta]')
    || el.closest('dialog') || el.closest('section') || el.closest('form') || el.closest('main > *') || document.body;
  const groupInfo = (g) => {
    if (groups.has(g)) return groups.get(g);
    let title;
    if (g.matches('[data-site-header]')) title = '@header';
    else if (g.matches('footer')) title = '@footer';
    else if (g.matches('[data-mobile-cta]')) title = '@mobile-cta';
    else if (g === document.body) title = '@page';
    else if (g.matches('form') && !g.querySelector('h2, h3, legend')) title = '@form';
    else if (g.querySelector('h1')) title = '@hero';
    else title = norm(g.querySelector('h2, h3, legend')?.textContent ?? '') || '@other';
    const info = { id: groups.size, title };
    groups.set(g, info);
    return info;
  };
  const role = (el) => {
    const hidden = !!el.closest('.visually-hidden');
    const art = !!el.closest('.app, .phone, .frame, .devices, [aria-hidden="true"]');
    let r = 'Texte';
    const c = (s) => el.closest(s);
    if (c('h1')) r = 'Grand titre';
    else if (c('h2')) r = 'Titre de section';
    else if (c('h3, h4, h5')) r = 'Sous-titre';
    else if (c('[class*="eyebrow"]')) r = 'Petit texte au-dessus du titre';
    else if (c('summary')) r = 'Question';
    else if (c('button')) r = c('button').hasAttribute('aria-expanded') && c('[data-accordion], .accordion, details') ? 'Question' : 'Bouton';
    else if (c('a')) r = /\\bbutton\\b/.test(c('a').className) ? 'Bouton' : 'Lien';
    else if (c('label')) r = 'Nom du champ';
    else if (c('option')) r = 'Choix dans la liste';
    else if (c('legend')) r = 'Titre du groupe de champs';
    else if (c('figcaption')) r = "Légende de l'image";
    else if (c('[class*="hint"], small')) r = 'Aide sous le champ';
    else if (c('[class*="lead"]')) r = 'Texte sous le titre';
    else if (c('li')) r = 'Point de liste';
    else if (c('dt')) r = 'Intitulé';
    if (art) r = "Dans l'illustration";
    if (hidden) r += " (lu seulement par les lecteurs d'écran)";
    return r;
  };
  const push = (el, text, kind) => {
    text = norm(text);
    if (!text || !/\\p{L}/u.test(text)) return;
    const g = groupInfo(groupOf(el));
    const r = kind ?? role(el);
    if (r.startsWith("Dans l'illustration") && /^\\p{Lu}{1,2}$/u.test(text)) return; // avatar initials
    items.push({ group: g.id, groupTitle: g.title, role: r, text });
  };
  const attrs = (el) => {
    if (el.getAttribute('alt')) push(el, el.getAttribute('alt'), "Description de l'image (lue par les lecteurs d'écran)");
    if (el.getAttribute('aria-label')) push(el, el.getAttribute('aria-label'), "Nom lu par les lecteurs d'écran");
    if (el.getAttribute('placeholder')) push(el, el.getAttribute('placeholder'), 'Exemple dans le champ');
    if (el.getAttribute('title')) push(el, el.getAttribute('title'), 'Info-bulle');
  };
  const walk = (el) => {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(el.tagName)) return;
    attrs(el);
    const text = norm(el.textContent ?? '');
    if (text && known.has(text) && el !== document.body) {
      // Name the innermost element holding the whole text (the link, not its list item).
      let target = el;
      for (;;) {
        const filled = [...target.children].filter((child) => norm(child.textContent ?? ''));
        if (filled.length !== 1 || norm(filled[0].textContent) !== text) break;
        target = filled[0];
      }
      push(target, text);
      el.querySelectorAll('*').forEach(attrs);
      return;
    }
    for (const node of el.childNodes) {
      if (node.nodeType === 3) push(el, node.textContent);
      else if (node.nodeType === 1) walk(node);
    }
  };
  walk(document.body);
  return {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content ?? '',
    items,
  };
})()`;

const chrome = await launchChrome();
const results = [];
try {
  await chrome.send('Emulation.setScriptExecutionDisabled', { value: true });
  await chrome.viewport(1440, 900);
  const known = [...byValue.keys()];
  for (const [route, name] of pages) {
    await chrome.send('Page.navigate', { url: base + route });
    await new Promise((resolve) => setTimeout(resolve, 700));
    results.push({ route, name, ...(await chrome.evaluate(extract(known))) });
  }
} finally {
  await chrome.close();
}

// --- Markdown -----------------------------------------------------------------------------------
const printed = new Map(); // key or text -> where it was first listed
const unmatched = [];
// Texts the components build around a content text: page titles, illustration names, « (Bientôt) ».
const composed = [
  [/^(.+) \| OmniCare$/, ' (le site ajoute « | OmniCare » à la fin)'],
  [/^Illustration : (.+)$/, ' (le site ajoute « Illustration : » devant)'],
  [/^\((.+)\)$/, ' (le site ajoute les parenthèses)'],
];
const split = (text) => {
  if (byValue.has(text)) return { text, note: '' };
  for (const [pattern, note] of composed) {
    const match = text.match(pattern);
    if (match && byValue.has(match[1])) return { text: match[1], note };
  }
  return { text, note: '' };
};
const sharedOwners = ['navigation', 'componentCopy', 'accountDeletionLink', 'journey'];
const pickKey = (text, route) => {
  const candidates = byValue.get(text);
  if (!candidates) return null;
  const own = owners[route] ?? sharedOwners;
  return (candidates.find(({ key }) => own.includes(key.split('.')[0])) ?? candidates[0]).key;
};
const quote = (text) => text.split('\n').map((line) => `  > ${line}`).join('\n');
const entry = (item, route, where) => {
  const { text, note } = split(item.text);
  const role = item.role + note;
  const key = pickKey(text, route);
  const id = key ?? `text:${text}`;
  if (printed.has(id)) return { line: `- ${role} · ${key ? `\`${key}\`` : ''} → même texte que dans « ${printed.get(id)} »`, repeat: true, role, from: printed.get(id) };
  printed.set(id, where);
  // The same text under other keys (a label reused by two forms, for example) is covered too.
  if (key) for (const other of byValue.get(text)) if (!printed.has(other.key)) printed.set(other.key, where);
  if (!key) unmatched.push({ route, role, text });
  const count = key ? byValue.get(text).length : 0;
  const also = count > 1 ? ` · utilisé à ${count} endroits` : '';
  return { line: `- **${role}** · ${key ? `\`${key}\`` : '`(écrit dans le code)`'}${also}\n${quote(text)}`, repeat: false, role };
};
const groupName = (title) => ({
  '@header': 'Barre du haut', '@footer': 'Bas de page', '@mobile-cta': 'Bouton fixe en bas (téléphone)',
  '@hero': 'Haut de page (grande image et titre)', '@other': 'Autres textes',
  '@page': 'Avant le contenu (lien pour les personnes qui naviguent au clavier)',
  '@form': 'Formulaire',
})[title] ?? `Section « ${title} »`;

const lines = [
  '# OmniCare.tn — tous les textes du site',
  '',
  '> Fichier généré par `node scripts/export-texts.mjs`. Les textes sont dans l’ordre où on les voit, page par page, section par section.',
  '',
  '## Comment relire ce fichier',
  '',
  '1. Modifiez **seulement le texte après le signe `>`**. Un texte peut tenir sur plusieurs lignes `>`.',
  '2. **Ne changez pas les codes entre accents graves** (par exemple `` `patients.hero.title` ``) : ils disent où le texte se trouve dans le site.',
  '3. N’ajoutez pas et ne supprimez pas de lignes. Pour enlever un texte, écrivez `[À supprimer]` à sa place.',
  '4. `[À confirmer]` veut dire que l’information manque (adresse, téléphone, date…). Remplacez-le par la vraie information, ou laissez-le.',
  '5. Un texte déjà listé plus haut est indiqué par « → même texte que dans … » : il suffit de le modifier une fois. « Utilisé à N endroits » : la modification s’appliquera partout ; si un endroit doit garder l’ancien texte, ajoutez une note sous la ligne en commençant par `Note :`.',
  '6. Règles du site : français simple, aucun chiffre, partenaire, témoignage ou promesse médicale inventé ; seulement ce que l’application fait déjà. Titres courts (6 mots maximum) ; une phrase de 20 mots maximum par étape ou carte.',
  '7. Les lignes « Dans l’illustration » sont les faux écrans de l’application dessinés sur le site (noms fictifs : Amira, Youssef, Dr Sami).',
  '8. Les lignes « lu par les lecteurs d’écran » ne se voient pas : elles décrivent les images pour les personnes aveugles ou malvoyantes.',
  '',
];

// Header, footer and floating button are the same on every page: list them once.
const shared = [];
const sharedSeen = new Set();
for (const page of results) {
  for (const item of page.items) {
    if (!item.groupTitle.startsWith('@header') && item.groupTitle !== '@footer' && item.groupTitle !== '@mobile-cta') continue;
    const id = `${item.groupTitle}|${item.text}`;
    if (sharedSeen.has(id)) continue;
    sharedSeen.add(id);
    shared.push({ ...item, route: page.route, page: page.name });
  }
}
lines.push('## Sur toutes les pages', '');
for (const title of ['@header', '@mobile-cta', '@footer']) {
  const items = shared.filter((item) => item.groupTitle === title);
  if (!items.length) continue;
  lines.push(`### ${groupName(title)}`, '');
  for (const item of items) {
    const only = item.route === '/' ? '' : ` (sur la ${item.page})`;
    const { line } = entry({ ...item, role: item.role + only }, '*', `Sur toutes les pages › ${groupName(title)}`);
    lines.push(line);
  }
  lines.push('');
}

for (const page of results) {
  lines.push(`## ${page.name} — \`${page.route}\``, '');
  lines.push('### Dans Google et dans l’onglet du navigateur', '');
  lines.push(entry({ role: 'Titre', text: norm(page.title) }, page.route, page.name).line);
  lines.push(entry({ role: 'Description', text: norm(page.description) }, page.route, page.name).line, '');
  const order = [];
  const byGroup = new Map();
  for (const item of page.items) {
    if (['@header', '@footer', '@mobile-cta'].includes(item.groupTitle)) continue;
    if (!byGroup.has(item.group)) { byGroup.set(item.group, []); order.push(item.group); }
    byGroup.get(item.group).push(item);
  }
  for (const id of order) {
    const items = byGroup.get(id);
    const where = `${page.name} › ${groupName(items[0].groupTitle)}`;
    // A repeated illustration text (fake names, dates) is noise: show it only the first time.
    const rendered = items.map((item) => entry(item, page.route, where))
      .filter(({ repeat, role }) => !(repeat && role.startsWith("Dans l'illustration")));
    if (!rendered.length || (items[0].groupTitle === '@page' && rendered.every(({ repeat }) => repeat))) continue;
    lines.push(`### ${groupName(items[0].groupTitle)}`, '');
    if (rendered.every(({ repeat }) => repeat)) {
      lines.push('- Même contenu que plus haut (déjà listé, rien à relire ici).', '');
      continue;
    }
    // Consecutive repeats from the same place collapse into one line.
    for (let i = 0; i < rendered.length; i++) {
      const { line, repeat, from } = rendered[i];
      if (!repeat) { lines.push(line); continue; }
      let j = i;
      while (j + 1 < rendered.length && rendered[j + 1].repeat && rendered[j + 1].from === from) j++;
      if (j === i) lines.push(line);
      else lines.push(`- ${j - i + 1} textes déjà listés dans « ${from} » (rien à relire ici)`);
      i = j;
    }
    lines.push('');
  }
}

// Texts that exist in the content but are not on any page as delivered: error and success
// messages, the phone menu, hidden cards.
const listed = new Set([...printed.keys()]);
const pending = [...allKeys].filter(([key]) => !listed.has(key));
const conditional = pending.filter(([, { hidden }]) => !hidden);
const hidden = pending.filter(([, { hidden }]) => hidden);
const section = (title, intro, items) => {
  if (!items.length) return;
  lines.push(`## ${title}`, '', intro, '');
  // The same message in several forms is listed once.
  const seen = new Map();
  for (const [key, { text }] of items) {
    const value = norm(text);
    if (!seen.has(value)) seen.set(value, []);
    seen.get(value).push(key);
  }
  for (const [value, keys] of seen) {
    const count = keys.length > 1 ? ` · utilisé à ${keys.length} endroits` : '';
    lines.push(`- \`${keys[0]}\`${count}\n${quote(value)}`);
  }
  lines.push('');
};
section('Textes qui ne se voient pas pour le moment',
  'Messages d’erreur et de confirmation des formulaires, textes du menu sur téléphone, textes des dessins remplacés par des photos, textes de secours. Ils apparaissent seulement dans certains cas.',
  conditional);
section('Textes prêts mais masqués (pas en ligne)',
  'Ces cartes ou sections existent mais sont cachées tant que la fonction n’est pas prête. Les relire est utile mais pas urgent.',
  hidden);

mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(output, lines.join('\n'));
const total = [...printed.keys()].length + pending.length;
console.log(`Website texts: ${total} texts (${results.length} pages, ${conditional.length} shown only in some cases, ${hidden.length} hidden, ${unmatched.length} written in the code).`);
for (const { route, role, text } of unmatched) console.log(`  in code: ${route} · ${role} · ${text.slice(0, 90)}`);
