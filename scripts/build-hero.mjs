// Builds responsive AVIF + WebP versions of the homepage hero image (transparent PNG source).
// Source (kept as the backup original): brand-source/hero/edugrowth-hero-transparent-original.png
// Output: public/assets/hero/edugrowth-hero-{width}.{avif,webp}  (alpha channel preserved)
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';

const src = 'brand-source/hero/edugrowth-hero-transparent-original.png';
const out = 'public/assets/hero';
const widths = [640, 960, 1280, 1672]; // 1672 = original width, never upscaled
await mkdir(out, { recursive: true });

for (const w of widths) {
  const base = sharp(src).resize({ width: w, withoutEnlargement: true });
  await base.clone().avif({ quality: 80, effort: 6, chromaSubsampling: '4:4:4' }).toFile(`${out}/edugrowth-hero-${w}.avif`);
  await base.clone().webp({ quality: 85, alphaQuality: 100, effort: 6, smartSubsample: true }).toFile(`${out}/edugrowth-hero-${w}.webp`);
}
for (const w of widths) {
  for (const ext of ['avif', 'webp']) {
    const s = await stat(`${out}/edugrowth-hero-${w}.${ext}`);
    const m = await sharp(`${out}/edugrowth-hero-${w}.${ext}`).metadata();
    console.log(`${w}.${ext}`.padEnd(10), String(m.width + 'x' + m.height).padEnd(10), 'alpha:' + m.hasAlpha, (s.size / 1024).toFixed(0), 'KB');
  }
}
