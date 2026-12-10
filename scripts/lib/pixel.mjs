// Draws the pixel-art sprites from src/pixels.js as crisp inline SVG, one <rect> per run of same-colour pixels.
import { PAL, SPRITES } from '../../src/pixels.js';

export function pixel(name, { size = 48, cls = '', label = '' } = {}) {
  const rows = SPRITES[name];
  if (!rows) throw new Error(`unknown sprite ${name}`);
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  let rects = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const k = row[x];
      let run = 1;
      while (row[x + run] === k) run += 1;
      if (k !== '.' && PAL[k]) rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${PAL[k]}"/>`;
      x += run;
    }
  });
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  const height = Math.round((size * h) / w);
  return `<svg class="px ${cls}" viewBox="0 0 ${w} ${h}" width="${size}" height="${height}" shape-rendering="crispEdges" ${a11y}>${rects}</svg>`;
}
