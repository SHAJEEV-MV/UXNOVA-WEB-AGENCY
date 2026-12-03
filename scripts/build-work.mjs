// Builds the Selected Work concept images (AVIF + WebP) from brand-source/work.
// Usage: node scripts/build-work.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const names = ['education', 'business', 'automation'];
await mkdir('public/assets/work', { recursive: true });
for (const n of names) {
  const src = `brand-source/work/uxnova-concept-${n}-source.png`;
  const base = sharp(src).resize({ width: 906, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 });
  for (const w of [453, 906]) {
    const img = base.clone().resize({ width: w, kernel: 'lanczos3' });
    await img.clone().avif({ quality: 60 }).toFile(`public/assets/work/uxnova-concept-${n}-${w}.avif`);
    await img.clone().webp({ quality: 82 }).toFile(`public/assets/work/uxnova-concept-${n}-${w}.webp`);
  }
}
console.log('done');
