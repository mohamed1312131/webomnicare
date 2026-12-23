// Changing language without loading a page. The page in the other language has the same
// structure (scripts/check-locales.mjs), so the words of that page are copied into this one:
// texts, link addresses, labels, the title. Images, layout, scroll position and the state of
// every script stay as they are.
//
// How: when the page opens, this file notes every element and text of the body, in order. On a
// change of language it reads two untouched copies, the page as served in the current language
// and in the new one, and walks the three lists together. Where the two copies differ, the live
// page takes the new value, unless a script has changed that text or attribute since (then the
// script owns it and updates it itself on the « oc:language » event).

interface Item {
  element: Element;
  // The element's own texts. Empty for a block replaced whole.
  texts: Text[];
  // data-language-block: the content differs in structure per language (a sentence cut into
  // words): it is replaced whole and its script builds its effects again.
  block: boolean;
}

// Not page content, or added by tools in development.
const SKIPPED = new Set(['script', 'style', 'noscript', 'template', 'astro-dev-toolbar', 'vite-error-overlay']);
// Never copied: looks and identity, and image addresses (the same pictures in every language).
const KEPT = new Set(['class', 'style', 'id', 'src', 'srcset']);
// What follows the language in the head.
const HEAD = [
  'title', 'meta[name="description"]', 'meta[name="robots"]', 'meta[property^="og:"]', 'meta[name^="twitter:"]',
  'link[rel="canonical"]', 'link[rel="alternate"][hreflang]', 'script[type="application/ld+json"]',
];

function collect(root: Element): Item[] {
  const items: Item[] = [];
  const walk = (element: Element) => {
    if (SKIPPED.has(element.localName)) return;
    const block = element.hasAttribute('data-language-block');
    const texts = block ? [] : [...element.childNodes].filter((node): node is Text => node.nodeType === Node.TEXT_NODE);
    items.push({ element, texts, block });
    if (!block) for (const child of element.children) walk(child);
  };
  walk(root);
  return items;
}

// Noted before any other page script changes the page (this file is imported by the first
// script of the body).
const live = collect(document.body);

const pages = new Map<string, Promise<string>>();
/** The HTML of a page of this site, as served. Fetched once. */
export function pageText(href: string): Promise<string> {
  const key = new URL(href, location.href).pathname;
  let text = pages.get(key);
  if (!text) {
    text = fetch(key).then((response) => {
      if (!response.ok) throw new Error(`${key}: ${response.status}`);
      return response.text();
    });
    text.catch(() => pages.delete(key));
    pages.set(key, text);
  }
  return text;
}

function sameShape(a: Item[], b: Item[]): boolean {
  return a.length === b.length && a.every((item, index) => {
    const other = b[index]!;
    return item.element.localName === other.element.localName && item.texts.length === other.texts.length && item.block === other.block;
  });
}

/**
 * Gets the page ready in another language. Gives the function that changes the words on
 * screen, or nothing when this page cannot be changed in place (then the link is followed).
 */
export async function prepareSwap(href: string): Promise<(() => void) | undefined> {
  const target = new URL(href, location.href);
  const [current, next] = await Promise.all([pageText(location.pathname), pageText(target.pathname)]);
  const parser = new DOMParser();
  const from = parser.parseFromString(current, 'text/html');
  const to = parser.parseFromString(next, 'text/html');
  const before = collect(from.body);
  const after = collect(to.body);
  if (!sameShape(before, after) || !sameShape(before, live)) return undefined;

  return () => {
    live.forEach(({ element, texts, block }, index) => {
      const old = before[index]!;
      const fresh = after[index]!;
      for (const name of new Set([...old.element.getAttributeNames(), ...fresh.element.getAttributeNames()])) {
        if (KEPT.has(name)) continue;
        const was = old.element.getAttribute(name);
        const now = fresh.element.getAttribute(name);
        if (was === now || element.getAttribute(name) !== was) continue;
        if (now === null) element.removeAttribute(name);
        else element.setAttribute(name, now);
      }
      if (block) {
        if (old.element.innerHTML !== fresh.element.innerHTML) element.innerHTML = fresh.element.innerHTML;
        return;
      }
      texts.forEach((text, position) => {
        const was = old.texts[position]!.data;
        const now = fresh.texts[position]!.data;
        if (was !== now && text.isConnected && text.data === was) text.data = now;
      });
    });

    for (const selector of HEAD) {
      const mine = [...document.head.querySelectorAll(selector)];
      const theirs = [...to.head.querySelectorAll(selector)];
      if (mine.length !== theirs.length) continue;
      mine.forEach((element, index) => {
        const source = theirs[index]!;
        for (const name of ['content', 'href']) {
          const value = source.getAttribute(name);
          if (value !== null) element.setAttribute(name, value);
        }
        if (!source.children.length && element.textContent !== source.textContent) element.textContent = source.textContent;
      });
    }
    document.documentElement.lang = to.documentElement.lang;
    document.documentElement.dir = to.documentElement.dir;
    history.replaceState(history.state, '', target.pathname + location.search + location.hash);
  };
}
