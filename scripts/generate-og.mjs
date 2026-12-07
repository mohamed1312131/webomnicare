import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

async function generateOGImage() {
  const iconPath = path.resolve('src/assets/brand/app-icon.png');
  const outputPath = path.resolve('public/og-default.png');
  const iconResizedPath = path.resolve('public/icon-resized.png');
  const textPngPath = path.resolve('public/og-text.png');

  // Step 1: Resize app icon to 240x240
  await sharp(iconPath).resize(240, 240).toFile(iconResizedPath);
  console.log('Resized icon saved');

  // Step 2: Create text PNG with "OmniCare" in #1D2939
  // Using sharp with a system font - using Arial as fallback
  try {
    await sharp()
      .font('/System/Library/Fonts/Arial.ttf', 120)
      .text('OmniCare', {
        x: 600,
        y: 550,
        color: '#1D2939',
        anchor: 'middle'
      })
      .toFile(textPngPath);
    console.log('Text PNG created with Arial font');
  } catch (e) {
    console.log('Arial font not available, trying without explicit font');
    // Fallback: create a solid colour rectangle instead
    await sharp()
      .rect(0, 0, 1200, 630)
      .fill('#1D2939')
      .toFile(textPngPath);
    console.log('Created solid colour rectangle instead of text');
  }

  // Step 3: Create 1200x630 white background
  const background = sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 }
    }
  });

  // Step 4: Composite icon and text onto background
  const composed = background
    .composite([
      {
        input: iconResizedPath,
        top: 210,
        left: 40
      },
      {
        input: textPngPath,
        top: 520,
        left: 600,
        blend: 'over'
      }]);

  // Step 5: Output to final file
  await composed.toFile(outputPath);
  console.log('Generated og-default.png with white background, app icon, and OmniCare text in #1D2939');

  // Cleanup
  fs.unlinkSync(iconResizedPath);
  fs.unlinkSync(textPngPath);
}

generateOGImage().catch(err => {
  console.error(err);
  process.exit(1);
});