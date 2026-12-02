/**
 * Builds the website logo + favicon files from the approved original artwork.
 *
 *   npm run assets:logo
 *
 * - Reads  brand-source/2x/Asset 2@2x.png  (never modified)
 * - The original has an opaque white background. Each region (mark / wordmark)
 *   is converted to its own exact solid colour with transparency in place of
 *   white, so edge anti-aliasing is preserved and brand colours are unchanged.
 * - No redrawing, recolouring or stretching: crop + resize only.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const SRC = 'brand-source/2x/Asset 2@2x.png';
const OUT = 'public/assets/logo';
const ICONS = 'public';

// Measured with scripts/probe-logo.mjs (ink bounds of the artwork in the source)
const INK = { left: 250, top: 777, right: 1427, bottom: 920 };
const MARK_RIGHT = 630; // mark spans x 251..614; wordmark starts after 640
const PAD = 8;

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;

// Most common non-white colour inside a region = the solid brand colour
function dominantColour(x0, x1) {
  const counts = new Map();
  for (let y = INK.top; y <= INK.bottom; y++)
    for (let x = x0; x <= x1; x++) {
      const i = (y * W + x) * 4;
      if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) continue;
      const k = `${data[i]},${data[i + 1]},${data[i + 2]}`;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
  const [k] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return k.split(',').map(Number);
}
const markRGB = dominantColour(INK.left, MARK_RIGHT);
const wordRGB = dominantColour(MARK_RIGHT + 1, INK.right);
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
console.log('Mark colour', hex(markRGB), '| Wordmark colour', hex(wordRGB));

const left = INK.left - PAD, top = INK.top - PAD;
const cw = INK.right - INK.left + 1 + PAD * 2;
const ch = INK.bottom - INK.top + 1 + PAD * 2;

function unmatte(x0, y0, w, h) {
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const sx = x0 + x, sy = y0 + y;
      if (sx < 0 || sy < 0 || sx >= W || sy >= info.height) continue;
      const i = (sy * W + sx) * 4;
      const T = sx <= MARK_RIGHT ? markRGB : wordRGB;
      const dr = 255 - T[0], dg = 255 - T[1], db = 255 - T[2];
      const denom = dr * dr + dg * dg + db * db;
      const num = (255 - data[i]) * dr + (255 - data[i + 1]) * dg + (255 - data[i + 2]) * db;
      const a = Math.max(0, Math.min(1, num / denom));
      const o = (y * w + x) * 4;
      out[o] = T[0]; out[o + 1] = T[1]; out[o + 2] = T[2];
      out[o + 3] = Math.round(a * 255);
    }
  return out;
}

await mkdir(OUT, { recursive: true });

// ---------- Full logo (mark + wordmark) ----------
const full = unmatte(left, top, cw, ch);
const fullImg = () => sharp(full, { raw: { width: cw, height: ch, channels: 4 } });
console.log('Full logo crop', cw, 'x', ch, 'aspect', (cw / ch).toFixed(3));

// 597:80 is the exact artwork proportion (1194x160), so these widths give whole-number heights
for (const w of [597, 1194]) {
  await fullImg().resize({ width: w, kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(`${OUT}/uxnova-logo-${w}.png`);
  await fullImg().resize({ width: w, kernel: 'lanczos3' }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/uxnova-logo-${w}.webp`);
}

// ---------- Mark only (favicons) ----------
const markTop = 781, markBottom = 918;
const mw = 614 - 251 + 1, mh = markBottom - markTop + 1;
const markBuf = unmatte(251, markTop, mw, mh);
const markImg = () => sharp(markBuf, { raw: { width: mw, height: mh, channels: 4 } });

async function squareIcon(size, { bg = null, fill = 0.9 } = {}) {
  const tw = Math.round(size * fill);
  const mark = await markImg().resize({ width: tw, kernel: 'lanczos3' }).png().toBuffer();
  const meta = await sharp(mark).metadata();
  return sharp({
    create: { width: size, height: size, channels: 4, background: bg ?? { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: mark, left: Math.round((size - meta.width) / 2), top: Math.round((size - meta.height) / 2) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

const white = { r: 255, g: 255, b: 255, alpha: 1 };
const f16 = await squareIcon(16, { fill: 0.94 });
const f32 = await squareIcon(32, { fill: 0.94 });
const f48 = await squareIcon(48, { fill: 0.94 });
await writeFile(`${ICONS}/favicon-16x16.png`, f16);
await writeFile(`${ICONS}/favicon-32x32.png`, f32);
await writeFile(`${ICONS}/apple-touch-icon.png`, await squareIcon(180, { bg: white, fill: 0.72 }));
await writeFile(`${ICONS}/icon-192.png`, await squareIcon(192, { bg: white, fill: 0.72 }));
await writeFile(`${ICONS}/icon-512.png`, await squareIcon(512, { bg: white, fill: 0.72 }));

// favicon.ico (PNG-compressed entries: 16, 32, 48)
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const dirs = [], bodies = [];
  for (const { size, buf } of images) {
    const d = Buffer.alloc(16);
    d[0] = size; d[1] = size; d[2] = 0; d[3] = 0;
    d.writeUInt16LE(1, 4); d.writeUInt16LE(32, 6);
    d.writeUInt32LE(buf.length, 8); d.writeUInt32LE(offset, 12);
    offset += buf.length; dirs.push(d); bodies.push(buf);
  }
  return Buffer.concat([header, ...dirs, ...bodies]);
}
await writeFile(`${ICONS}/favicon.ico`, ico([{ size: 16, buf: f16 }, { size: 32, buf: f32 }, { size: 48, buf: f48 }]));

// ---------- Verification: re-composite on white and compare to the original ----------
const onWhite = await fullImg().flatten({ background: '#ffffff' }).raw().toBuffer();
let maxDiff = 0, sumDiff = 0;
for (let y = 0; y < ch; y++)
  for (let x = 0; x < cw; x++) {
    const sx = left + x, sy = top + y;
    for (let c = 0; c < 3; c++) {
      const d = Math.abs(onWhite[(y * cw + x) * 3 + c] - data[(sy * W + sx) * 4 + c]);
      maxDiff = Math.max(maxDiff, d); sumDiff += d;
    }
  }
console.log('Check vs original on white: max channel diff', maxDiff, '| mean diff', (sumDiff / (cw * ch * 3)).toFixed(3));
