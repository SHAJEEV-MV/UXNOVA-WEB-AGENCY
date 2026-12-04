// Builds responsive AVIF + WebP of hero image v2 (woman + laptop + phone + mug).
// Source: brand-source/hero/uxnova-hero-people-v2-original.png (1671x941; background keyed out to transparent).
// Output: public/assets/hero/uxnova-hero-people-v2-{width}.{avif,webp}
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const src = 'brand-source/hero/uxnova-hero-people-v2-original.png';
const out = 'public/assets/hero';
const widths = [640, 960, 1280, 1671];
await mkdir(out, { recursive: true });
for (const w of widths) {
  const base = sharp(src).resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' });
  await base.clone().avif({ quality: 62, effort: 6, chromaSubsampling: '4:4:4' }).toFile(`${out}/uxnova-hero-people-v2-${w}.avif`);
  await base.clone().webp({ quality: 84, effort: 6, alphaQuality: 90 }).toFile(`${out}/uxnova-hero-people-v2-${w}.webp`);
}
console.log('done');
