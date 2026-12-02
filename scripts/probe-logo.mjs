import sharp from 'sharp';

const SRC = 'brand-source/2x/Asset 2@2x.png';
const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
const px = (x, y) => [...data.slice((y * info.width + x) * 4, (y * info.width + x) * 4 + 4)];
console.log(info.width, info.height, 'channels', info.channels);
console.log('corner', px(5, 5), 'mark', px(300, 850), 'word', px(700, 850));

const box = (test) => {
  const b = [1e9, 1e9, 0, 0];
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      if (test(data[i], data[i + 1], data[i + 2], data[i + 3])) {
        b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y);
        b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y);
      }
    }
  return b;
};
console.log('alpha>8 bbox', box((r, g, b, a) => a > 8));
console.log('ink bbox', box((r, g, b, a) => a > 8 && (r < 235 || g < 235 || b < 235)));
// split between mark and wordmark: find the purple (#6A0DE4-ish) extent
console.log('purple bbox', box((r, g, b, a) => a > 8 && b > 180 && r < 140 && g < 60));
