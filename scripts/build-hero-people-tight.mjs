// Builds responsive AVIF + WebP versions of the current homepage hero image
// (woman + desktop monitor + phone), supplied as a transparent PNG (1705x922).
// Source (original, kept as backup): brand-source/hero/uxnova-hero-people-original.png
// Transparent background: no blend mode or edge mask needed on the page.
// Output: public/assets/hero/uxnova-hero-people-{width}.{avif,webp}
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const src = 'brand-source/hero/uxnova-hero-people-original.png';
const out = 'public/assets/hero';
// Tight crop: trims empty margin (top / bottom) so she and the monitor fill the frame. Never upscaled.
const crop = { left: 0, top: 8, width: 1705, height: 906 };
const widths = [640, 960, 1280, 1705];
await mkdir(out, { recursive: true });
for (const w of widths) {
  const base = sharp(src).extract(crop).resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' });
  await base.clone().avif({ quality: 62, effort: 6, chromaSubsampling: '4:4:4' }).toFile(`${out}/uxnova-hero-people-tight-${w}.avif`);
  await base.clone().webp({ quality: 84, effort: 6, alphaQuality: 90 }).toFile(`${out}/uxnova-hero-people-tight-${w}.webp`);
}
console.log('done');
