// Builds the Selected Projects card images from brand-source/projects/*.jpg.
// 16:9 case-study covers are padded to 4:3 with their own edge colour so every card is the same shape.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const names = ['tradescope', 'snitch-audit', 'fernly', 'mobile-banking'];
const W = 640, H = 480;
mkdirSync('public/assets/work', { recursive: true });

for (const n of names) {
  const src = `brand-source/projects/${n}.jpg`;
  const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => { const i = (y * info.width + x) * info.channels; return { r: data[i], g: data[i + 1], b: data[i + 2] }; };
  const padTotal = n === 'mobile-banking' ? 0 : H - info.height;
  const top = Math.floor(padTotal / 2), bottom = padTotal - top;
  let base = sharp(src);
  // The mobile-banking cover has its own caption cut off at the bottom, so crop that strip away.
  if (n === 'mobile-banking') base = sharp(await sharp(src).extract({ left: 50, top: 0, width: 540, height: 405 }).resize(W, H).png().toBuffer());
  if (padTotal > 0) {
    // Top and bottom bars take the colour of the nearest image edge.
    const t = px(4, 2), b = px(4, info.height - 3);
    const mid = await sharp(src).toBuffer();
    const bar = (c, h) => sharp({ create: { width: W, height: h, channels: 3, background: c } }).jpeg().toBuffer();
    const [tb, bb] = await Promise.all([bar(t, top), bar(b, bottom)]);
    base = sharp({ create: { width: W, height: H, channels: 3, background: t } }).composite([
      { input: tb, top: 0, left: 0 }, { input: mid, top, left: 0 }, { input: bb, top: top + info.height, left: 0 },
    ]);
  }
  const buf = await base.png().toBuffer();
  for (const w of [320, 640]) {
    const img = sharp(buf).resize(w, Math.round((w * H) / W));
    await img.clone().webp({ quality: 82 }).toFile(`public/assets/work/project-${n}-${w}.webp`);
    await img.clone().avif({ quality: 55 }).toFile(`public/assets/work/project-${n}-${w}.avif`);
  }
}
console.log('done');
