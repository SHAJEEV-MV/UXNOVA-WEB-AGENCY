// Builds responsive AVIF + WebP versions of the current homepage hero image
// (woman + desktop monitor + phone), supplied as a transparent PNG (1705x922).
// Source (original, kept as backup): brand-source/hero/uxnova-hero-people-original.png
// Transparent background: no blend mode or edge mask needed on the page.
// Output: public/assets/hero/uxnova-hero-people-{width}.{avif,webp}
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const src = 'brand-source/hero/uxnova-hero-people-original.png';
const out = 'public/assets/hero';
// Close crop: tighter on her and the monitor (right edge of the monitor trimmed). Never upscaled.
const crop = { left: 50, top: 0, width: 1625, height: 922 };
const widths = [640, 960, 1280, 1625];
await mkdir(out, { recursive: true });
for (const w of widths) {
  const base = sharp(src).extract(crop).resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' });
  await base.clone().avif({ quality: 62, effort: 6, chromaSubsampling: '4:4:4' }).toFile(`${out}/uxnova-hero-people-close-${w}.avif`);
  await base.clone().webp({ quality: 84, effort: 6, alphaQuality: 90 }).toFile(`${out}/uxnova-hero-people-close-${w}.webp`);
}
console.log('done');
