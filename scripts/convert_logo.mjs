import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const srcPath = '/Users/ongki/Downloads/ChatGPT Image Sep 21, 2026, 11_10_17 PM.png';
const publicDir = path.resolve('public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, {recursive: true});
}

async function convert() {
  console.log('Converting logo from:', srcPath);

  // 1. High-res logo webp (trimmed)
  await sharp(srcPath)
    .trim()
    .webp({quality: 95, effort: 6})
    .toFile(path.join(publicDir, 'logo.webp'));
  console.log('Generated public/logo.webp');

  // 2. Header logo webp (height 120px for retina 2x display at 40-60px height)
  await sharp(srcPath)
    .trim()
    .resize({height: 160, fit: 'inside'})
    .webp({quality: 95, effort: 6})
    .toFile(path.join(publicDir, 'logo-header.webp'));
  console.log('Generated public/logo-header.webp');

  // 3. Favicon PNG (32x32)
  await sharp(srcPath)
    .trim()
    .resize(32, 32, {fit: 'contain', background: {r: 0, g: 0, b: 0, alpha: 0}})
    .png()
    .toFile(path.join(publicDir, 'favicon.png'));
  console.log('Generated public/favicon.png (32x32)');

  // 4. Favicon 48x48 / ICO
  await sharp(srcPath)
    .trim()
    .resize(48, 48, {fit: 'contain', background: {r: 0, g: 0, b: 0, alpha: 0}})
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));
  console.log('Generated public/favicon.ico');

  // 5. Apple Touch Icon (180x180)
  await sharp(srcPath)
    .trim()
    .resize(180, 180, {fit: 'contain', background: {r: 0, g: 0, b: 0, alpha: 0}})
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Generated public/apple-touch-icon.png (180x180)');

  // 6. Favicon 192x192
  await sharp(srcPath)
    .trim()
    .resize(192, 192, {fit: 'contain', background: {r: 0, g: 0, b: 0, alpha: 0}})
    .png()
    .toFile(path.join(publicDir, 'favicon-192.png'));
  console.log('Generated public/favicon-192.png');
}

convert().catch(console.error);
