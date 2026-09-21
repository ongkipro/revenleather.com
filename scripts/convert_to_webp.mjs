import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const BASE_DIR = path.resolve();
const IMAGES_DIR = path.join(BASE_DIR, 'images');

async function convertAllImages() {
  const entries = await fs.readdir(IMAGES_DIR, { withFileTypes: true });
  const prodDirs = entries.filter(e => e.isDirectory()).map(e => e.name);

  console.log(`Found ${prodDirs.length} product directories in ${IMAGES_DIR}.`);

  let totalJpg = 0;
  let totalWebp = 0;
  let failed = 0;

  const tasks = [];

  for (const dir of prodDirs) {
    const fullDir = path.join(IMAGES_DIR, dir);
    const files = await fs.readdir(fullDir);
    const jpgFiles = files.filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg'));

    for (const file of jpgFiles) {
      const srcPath = path.join(fullDir, file);
      const destPath = path.join(fullDir, file.replace(/\.jpe?g$/i, '.webp'));
      tasks.push({ src: srcPath, dest: destPath, name: `${dir}/${file}` });
    }
  }

  console.log(`Total JPEG files to convert: ${tasks.length}`);

  const BATCH_SIZE = 16;
  for (let i = 0; i < tasks.length; i += BATCH_SIZE) {
    const batch = tasks.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async ({ src, dest, name }) => {
        try {
          await sharp(src)
            .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 85, effort: 4 })
            .toFile(dest);
          totalWebp++;
        } catch (err) {
          failed++;
          console.error(`[FAIL] ${name}:`, err.message);
        }
      })
    );
    if ((i + BATCH_SIZE) % 160 === 0 || i + BATCH_SIZE >= tasks.length) {
      console.log(`Progress: ${Math.min(i + BATCH_SIZE, tasks.length)} / ${tasks.length} converted...`);
    }
  }

  console.log(`\nConversion complete!`);
  console.log(`Successfully generated: ${totalWebp} WebP images`);
  console.log(`Failed: ${failed}`);
}

convertAllImages();
