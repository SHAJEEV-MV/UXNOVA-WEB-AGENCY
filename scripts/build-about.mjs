// Builds About-page images (AVIF + WebP) from brand-source/about. Originals are resized only, never edited.
// Usage: node scripts/build-about.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('public/assets/about', { recursive: true });
const jobs = [
  { src: 'brand-source/about/shajeev-profile-circle.png', name: 'shajeev-profile', widths: [320, 640, 1000] },
  { src: 'brand-source/about/cert-mycaptain-source.png', name: 'cert-mycaptain', widths: [480, 960, 1800] },
  { src: 'brand-source/about/cert-msquare-source.png', name: 'cert-msquare', widths: [480, 798] },
];
for (const { src, name, widths } of jobs) {
  for (const w of widths) {
    const img = sharp(src).resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' });
    await img.clone().avif({ quality: 62 }).toFile(`public/assets/about/${name}-${w}.avif`);
    await img.clone().webp({ quality: 84 }).toFile(`public/assets/about/${name}-${w}.webp`);
  }
}
console.log('done');
