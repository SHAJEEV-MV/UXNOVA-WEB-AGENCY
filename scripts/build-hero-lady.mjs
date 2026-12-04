// Builds AVIF + WebP versions of the homepage hero image (woman + monitor + phone, close crop).
// Source (original, kept as backup): brand-source/hero/uxnova-hero-lady-original.png (751x600).
// Never upscaled. The page blends it onto the lavender hero with CSS (multiply + soft edge mask).
// Output: public/assets/hero/uxnova-hero-lady-{width}.{avif,webp}
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const src = 'brand-source/hero/uxnova-hero-lady-original.png';
const out = 'public/assets/hero';
const widths = [480, 751];
await mkdir(out, { recursive: true });
for (const w of widths) {
  const base = sharp(src).flatten({ background: '#ffffff' }).resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' });
  await base.clone().avif({ quality: 70, effort: 6, chromaSubsampling: '4:4:4' }).toFile(`${out}/uxnova-hero-lady-${w}.avif`);
  await base.clone().webp({ quality: 90, effort: 6 }).toFile(`${out}/uxnova-hero-lady-${w}.webp`);
}
console.log('done');
