// Captures a scroll sequence as labelled contact sheets, so motion can be judged by eye.
// Usage: node scripts/capture-motion.mjs --url http://127.0.0.1:4391/ --name home-hero --from 0 --to 2400 --step 150
// Options: --w 1440 --h 900 --reverse --reduced --wheel --settle 1300 --cols 4 --rows 3 --thumb 480
//          --out docs/screens/motion --frames <dir for full-size frames> --ready "<js expression>"
// --wheel sends real wheel input and captures mid-motion (no settling) to expose jumps.
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import sharp from 'sharp';
import { launchChrome } from './lib/cdp.mjs';

const args = new Map();
for (let i = 2; i < process.argv.length; i++) {
  const key = process.argv[i].replace(/^--/, '');
  const next = process.argv[i + 1];
  if (next === undefined || next.startsWith('--')) args.set(key, true);
  else { args.set(key, next); i++; }
}
const number = (key, fallback) => (args.has(key) ? Number(args.get(key)) : fallback);
const url = args.get('url');
const name = args.get('name');
if (!url || !name) throw new Error('--url and --name are required');
const width = number('w', 1440);
const height = number('h', 900);
const step = number('step', 150);
const cols = number('cols', width < 600 ? 8 : 4);
const rows = number('rows', width < 600 ? 1 : 3);
const thumb = number('thumb', width < 600 ? 234 : 480);
const out = resolve(fileURLToPath(new URL('../', import.meta.url)), args.get('out') ?? 'docs/screens/motion');
const framesDir = args.get('frames');
const reverse = args.has('reverse');

const chrome = await launchChrome();
try {
  await chrome.viewport(width, height, { reducedMotion: args.has('reduced'), mobile: width < 600 });
  await chrome.open(url, args.get('ready') ?? 'true');
  const maxY = await chrome.evaluate('document.documentElement.scrollHeight - innerHeight');
  const from = Math.min(maxY, number('from', 0));
  const to = Math.min(maxY, number('to', maxY));
  let positions = [];
  for (let y = from; y < to; y += step) positions.push(y);
  positions.push(to);
  if (reverse) positions.reverse();

  const frames = [];
  await chrome.scrollTo(positions[0], 1500);
  for (const [index, y] of positions.entries()) {
    if (args.has('wheel')) {
      if (index > 0) await chrome.wheel(y - positions[index - 1], { x: width / 2, y: height / 2 });
      await delay(number('settle', 140));
    } else {
      await chrome.scrollTo(y, number('settle', 1300));
    }
    const actual = await chrome.evaluate('Math.round(scrollY)');
    frames.push({ y: actual, png: await chrome.screenshot() });
  }

  await mkdir(out, { recursive: true });
  if (framesDir) await mkdir(framesDir, { recursive: true });
  const tileHeight = Math.round(thumb * height / width);
  const perSheet = cols * rows;
  const label = `${name}-${reverse ? 'rev' : 'fwd'}${args.has('wheel') ? '-wheel' : ''}`;
  for (let sheet = 0; sheet * perSheet < frames.length; sheet++) {
    const group = frames.slice(sheet * perSheet, (sheet + 1) * perSheet);
    const tiles = await Promise.all(group.map(async ({ y, png }, index) => {
      if (framesDir) await writeFile(`${framesDir}/${label}-${String(y).padStart(5, '0')}.png`, png);
      const tag = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${thumb}" height="${tileHeight}"><rect x="0" y="0" width="92" height="22" fill="black"/><text x="6" y="16" font-family="Menlo, monospace" font-size="13" fill="white">y=${y}</text><rect x="0.5" y="0.5" width="${thumb - 1}" height="${tileHeight - 1}" fill="none" stroke="black"/></svg>`);
      const input = await sharp(png).resize(thumb, tileHeight).composite([{ input: tag }]).png().toBuffer();
      return { input, left: (index % cols) * thumb, top: Math.floor(index / cols) * tileHeight };
    }));
    const file = resolve(out, `${label}-${String(sheet + 1).padStart(2, '0')}.png`);
    await sharp({ create: { width: cols * thumb, height: Math.ceil(group.length / cols) * tileHeight, channels: 3, background: 'white' } })
      .composite(tiles).png({ compressionLevel: 9 }).toFile(file);
    console.log(file);
  }
  console.log(`${frames.length} frames, y ${frames[0].y} → ${frames.at(-1).y}, page max ${maxY}`);
} finally {
  await chrome.close();
}
