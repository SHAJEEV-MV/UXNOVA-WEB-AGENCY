// Builds responsive AVIF + WebP versions of the homepage hero image
// (woman + desktop monitor + phone showing the responsive site).
// Source (original, kept as backup): brand-source/hero/uxnova-hero-devices-original.png (1448x1086, 4:3, opaque near-white background).
// The page blends it onto the lavender hero with CSS `mix-blend-mode: multiply`, so no cut-out is needed.
// Output: public/assets/hero/uxnova-hero-devices-{width}.{avif,webp}
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';

const src = 'brand-source/hero/uxnova-hero-devices-original.png';
const out = 'public/assets/hero';
const widths = [640, 960, 1280, 1448]; // 1448 = original width, never upscaled
await mkdir(out, { recursive: true });

for (const w of widths) {
  const base = sharp(src).resize({ width: w, withoutEnlargement: true });
  await base.clone().avif({ quality: 62, effort: 6, chromaSubsampling: '4:4:4' }).toFile(`${out}/uxnova-hero-devices-${w}.avif`);
  await base.clone().webp({ quality: 82, effort: 6, smartSubsample: true }).toFile(`${out}/uxnova-hero-devices-${w}.webp`);
}
for (const w of widths) {
  for (const ext of ['avif', 'webp']) {
    const f = `${out}/uxnova-hero-devices-${w}.${ext}`;
    const s = await stat(f);
    const m = await sharp(f).metadata();
    console.log(`${w}.${ext}`.padEnd(10), `${m.width}x${m.height}`.padEnd(10), (s.size / 1024).toFixed(0), 'KB');
  }
}
