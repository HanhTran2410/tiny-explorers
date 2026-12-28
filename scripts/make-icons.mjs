// Draws the app icon (Momo's face) into PNG files without extra dependencies.
// Usage: npm run icons
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};

function png(size, pixel) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel((x + 0.5) / size, (y + 0.5) / size, 1 / size);
      const o = y * (size * 4 + 1) + 1 + x * 4;
      raw[o] = r;
      raw[o + 1] = g;
      raw[o + 2] = b;
      raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const ellipse = (cx, cy, rx, ry) => (x, y) => Math.hypot((x - cx) / rx, (y - cy) / ry) - 1;

// Layers from back to front, in units of the icon (0..1). Signed distance < 0 = inside.
const layers = [
  [() => -1, hex('#ffd9a8')],
  [ellipse(0.24, 0.27, 0.12, 0.12), hex('#fff4e6')],
  [ellipse(0.76, 0.27, 0.12, 0.12), hex('#fff4e6')],
  [ellipse(0.24, 0.27, 0.085, 0.085), hex('#e0703f')],
  [ellipse(0.76, 0.27, 0.085, 0.085), hex('#e0703f')],
  [ellipse(0.24, 0.27, 0.04, 0.04), hex('#5c2d1c')],
  [ellipse(0.76, 0.27, 0.04, 0.04), hex('#5c2d1c')],
  [ellipse(0.5, 0.56, 0.36, 0.33), hex('#e0703f')],
  [ellipse(0.38, 0.43, 0.05, 0.033), hex('#fff4e6')],
  [ellipse(0.62, 0.43, 0.05, 0.033), hex('#fff4e6')],
  [ellipse(0.5, 0.67, 0.19, 0.13), hex('#fff4e6')],
  [ellipse(0.39, 0.53, 0.045, 0.05), hex('#2b1810')],
  [ellipse(0.61, 0.53, 0.045, 0.05), hex('#2b1810')],
  [ellipse(0.405, 0.515, 0.015, 0.015), hex('#ffffff')],
  [ellipse(0.625, 0.515, 0.015, 0.015), hex('#ffffff')],
  [ellipse(0.5, 0.62, 0.05, 0.035), hex('#2b1810')],
];

function pixel(x, y, px) {
  let col = [0, 0, 0];
  for (const [sdf, c] of layers) {
    const d = sdf(x, y);
    // Soft edge about one pixel wide.
    const a = Math.min(1, Math.max(0, 0.5 - d / (px * 4)));
    col = col.map((v, i) => v * (1 - a) + c[i] * a);
  }
  return col.map(Math.round);
}

mkdirSync('public/icons', { recursive: true });
for (const [name, size] of [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  writeFileSync(`public/icons/${name}`, png(size, pixel));
  console.log(`public/icons/${name}`);
}
