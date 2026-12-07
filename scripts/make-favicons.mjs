import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const publicDir = new URL('../public/', import.meta.url);
const iconPath = fileURLToPath(new URL('../src/assets/brand/app-icon.png', import.meta.url));
const output = (name) => fileURLToPath(new URL(name, publicDir));
const white = { r: 255, g: 255, b: 255 };
const markSize = 144;
const margin = 18;

await mkdir(publicDir, { recursive: true });

if (!process.argv.includes('--apple-only')) {
  await sharp(iconPath).resize(32, 32).png().toFile(output('favicon-32.png'));
}

await sharp(iconPath)
  .trim()
  .resize(markSize, markSize, { fit: 'contain', background: white })
  .flatten({ background: white })
  .extend({ top: margin, bottom: margin, left: margin, right: margin, background: white })
  .png()
  .toFile(output('apple-touch-icon.png'));
console.log('Apple touch icon generated (180 × 180, 144 px mark on white).');
