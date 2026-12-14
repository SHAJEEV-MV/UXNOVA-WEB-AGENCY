/**
 * Builds the social share image (Open Graph / Twitter card), 1200x630.
 *
 *   npm run assets:og
 *
 * Uses the existing logo artwork on the brand's soft lavender background.
 */
import sharp from 'sharp';

const W = 1200;
const H = 630;
const LOGO = 'public/assets/logo/uxnova-logo-1194.png';
const OUT = 'public/assets/og-image.png';

const logo = await sharp(LOGO).resize({ width: 760 }).toBuffer();
const logoMeta = await sharp(logo).metadata();

const bg = Buffer.from(`
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7f3ff"/>
      <stop offset="1" stop-color="#ebe1fa"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="#793edb"/>
  <text x="${W / 2}" y="372" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif"
        font-size="30" font-weight="700" letter-spacing="8" fill="#793edb">DESIGN. DEVELOP. AUTOMATE.</text>
  <text x="${W / 2}" y="450" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif"
        font-size="34" font-weight="700" fill="#080f25">Website Design &amp; Development in Kerala</text>
  <text x="${W / 2}" y="498" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif"
        font-size="26" fill="#515875">Websites, web apps and business automation</text>
</svg>`);

await sharp(bg)
  .composite([{ input: logo, left: Math.round((W - logoMeta.width) / 2), top: 160 }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log('Wrote', OUT);
