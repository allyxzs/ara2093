// grafico.ts — deterministic SVG chart from the demo league.
import type { Result } from "./core.ts";
export function chartSvg(r: Result): string {
  const h = 90 + r.items.length * 54;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 ${h}" font-family="system-ui,sans-serif">`;
  out += `<rect width="860" height="${h}" rx="24" fill="#160a12"/>`;
  out += `<text x="36" y="48" fill="#f472b6" font-size="26" font-weight="700">Future Sports with Robots Lab — league scores</text>`;
  r.items.forEach((it, i) => {
    const y = 86 + i * 54;
    out += `<text x="36" y="${y + 18}" fill="#f4f4f5" font-size="17">${it.name}</text>`;
    out += `<rect x="260" y="${y}" width="500" height="22" rx="11" fill="#ffffff1a"/>`;
    out += `<rect x="260" y="${y}" width="${(it.score * 5).toFixed(1)}" height="22" rx="11" fill="#f472b6"/>`;
    out += `<text x="772" y="${y + 18}" fill="#f472b6" font-size="17" font-weight="700">${it.score.toFixed(1)}</text>`;
  });
  return out + "</svg>\n";
}
