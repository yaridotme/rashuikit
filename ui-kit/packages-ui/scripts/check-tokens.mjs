// Guard of the one token source (decision 036, RERP-3.28), run by `pnpm lint` of the kit:
// 1) every colour has a light and a dark value, 2) every text pair the kit draws has WCAG
// contrast ≥ 4.5 in both themes, 3) theme.ts carries no colour literal (every value comes
// from tokens.json). It fails loudly with the pair and its number; no dependency, plain Node.
import { readFileSync } from "node:fs";

const here = new URL("../src/theme/", import.meta.url);
const tokens = JSON.parse(readFileSync(new URL("tokens.json", here), "utf8"));
const themeSource = readFileSync(new URL("theme.ts", here), "utf8");
const errors = [];

// 1) light and dark together
const light = Object.keys(tokens.color.light).sort();
const dark = Object.keys(tokens.color.dark).sort();
for (const k of light) if (!dark.includes(k)) errors.push(`colour «${k}» has no dark value`);
for (const k of dark) if (!light.includes(k)) errors.push(`colour «${k}» has no light value`);
for (const k of ["shadow"]) {
  for (const s of Object.keys(tokens[k].light)) if (!(s in tokens[k].dark)) errors.push(`${k} «${s}» has no dark value`);
}

// 2) contrast
function luminance(hex) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
const WHITE = "#ffffff"; // the text on a filled red button, in both themes
const pairs = [];
for (const fg of ["ink-900", "ink-800", "ink-700", "ink-600", "ink-500", "brand-text", "danger-700"]) {
  for (const bg of ["ink-0", "ink-50"]) pairs.push([fg, bg]);
}
pairs.push(["ink-600", "ink-100"]);
for (const tone of ["success", "warning", "yellow", "info", "neutral", "danger"]) {
  pairs.push([`${tone}-700`, `${tone}-50`], [`${tone}-700`, "ink-0"]);
}
for (const mode of ["light", "dark"]) {
  const c = tokens.color[mode];
  const check = (fgName, fg, bgName, bg) => {
    const r = contrast(fg, bg);
    if (r < 4.5) errors.push(`${mode}: ${fgName} on ${bgName} = ${r.toFixed(2)} (< 4.5)`);
  };
  for (const [fg, bg] of pairs) check(fg, c[fg], bg, c[bg]);
  for (const bg of ["brand-500", "brand-600", "brand-700", "danger-500"]) check("white", WHITE, bg, c[bg]);
}

// 3) no colour literal in theme.ts (comments are allowed to name one)
const code = themeSource.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
const literal = code.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/);
if (literal) errors.push(`theme.ts has a colour literal «${literal[0]}» — put it in tokens.json`);

if (errors.length) {
  console.error(`✗ tokens.json / theme.ts:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ tokens: ${light.length} colours × 2 themes, ${pairs.length * 2 + 8} contrast pairs ≥ 4.5, theme.ts without literals`);
