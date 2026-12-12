// 生成本地占位封面图（纯 SVG，无外部依赖、无网络请求）
// 用法: node scripts/gen-placeholders.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'public/covers');

/** 六组配色，两两组合避免同色相邻 */
const palettes = [
  ['#0f172a', '#1e3a8a', '#38bdf8'],
  ['#1c1917', '#7c2d12', '#f97316'],
  ['#111827', '#065f46', '#34d399'],
  ['#18181b', '#3f3f46', '#a1a1aa'],
  ['#1e1b4b', '#4c1d95', '#c4b5fd'],
  ['#0c0a09', '#27272a', '#fafafa'],
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** 确定性伪随机，保证每次生成结果一致 */
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function cover(slug) {
  const seed = hash(slug);
  const rand = rng(seed);
  const p = palettes[seed % palettes.length];
  const [bg, mid, accent] = p;

  // 抽象网格线 + 两个渐变圆斑，构图稳定但有随机性
  const lines = [];
  const step = 56;
  for (let x = step; x < 1200; x += step) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="630" />`);
  }
  for (let y = step; y < 630; y += step) {
    lines.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" />`);
  }

  const c1x = 180 + Math.round(rand() * 300);
  const c1y = 120 + Math.round(rand() * 380);
  const c2x = 700 + Math.round(rand() * 320);
  const c2y = 90 + Math.round(rand() * 400);
  const r1 = 170 + Math.round(rand() * 110);
  const r2 = 140 + Math.round(rand() * 120);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${slug}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}" />
      <stop offset="60%" stop-color="${mid}" />
      <stop offset="100%" stop-color="${bg}" />
    </linearGradient>
    <radialGradient id="b1" cx="${c1x}" cy="${c1y}" r="${r1}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.42" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="b2" cx="${c2x}" cy="${c2y}" r="${r2}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.26" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)" />
  <g stroke="${accent}" stroke-opacity="0.07" stroke-width="1">${lines.join('')}</g>
  <rect width="1200" height="630" fill="url(#b1)" />
  <rect width="1200" height="630" fill="url(#b2)" />
  <rect x="0" y="0" width="1200" height="630" fill="none" stroke="${accent}" stroke-opacity="0.16" stroke-width="2" />
</svg>
`;
}

const slugs = [
  'atlas-grid',
  'loop-lens',
  'mono-router',
  'patchwork',
  'quiet-feed',
  'sigil-cli',
  'tidebox',
  'vault-notes',
];

await mkdir(outDir, { recursive: true });
for (const slug of slugs) {
  const file = resolve(outDir, `${slug}.svg`);
  await writeFile(file, cover(slug), 'utf8');
  console.log('generated', file);
}
