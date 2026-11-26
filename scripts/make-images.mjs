// Generates public/og/default.png (1200x630), public/favicon-32.png and public/apple-touch-icon.png.
// Run with: node scripts/make-images.mjs  (needs Playwright's Chromium: npx playwright install chromium)
import { chromium } from '@playwright/test';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (p) => path.join(root, 'public', p);
const favicon = await readFile(pub('favicon.svg'), 'utf8');
const fontData = async (name, file) =>
  `data:font/woff2;base64,${(await readFile(path.join(root, 'node_modules', '@fontsource-variable', name, 'files', file))).toString('base64')}`;
const inter = await fontData('inter', 'inter-latin-wght-normal.woff2');
const mono = await fontData('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2');

const og = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url('${inter}') format('woff2');font-weight:100 900}
@font-face{font-family:Mono;src:url('${mono}') format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0b0d10;color:#eceef0;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(236,238,240,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(236,238,240,.05) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(ellipse 80% 80% at 20% 0%,#000 35%,transparent 100%)}
.wrap{position:absolute;inset:72px 80px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:18px;font-family:Mono;font-size:22px;letter-spacing:.06em;text-transform:uppercase;color:#8a929c}
.top svg{width:56px;height:56px}
h1{margin-top:64px;font-size:76px;line-height:1.04;letter-spacing:-.035em;font-weight:650;max-width:980px}
h1 span{color:#f0b429;white-space:nowrap}
.foot{margin-top:auto;display:flex;gap:14px;flex-wrap:wrap}
.tag{font-family:Mono;font-size:21px;color:#a3abb5;border:1px solid #2e353e;background:#12151a;border-radius:8px;padding:8px 14px}
</style></head><body><div class="grid"></div><div class="wrap">
<div class="top">${favicon}<span>Caio César · Senior Full Stack Engineer</span></div>
<h1>Reliable software, <span>AI-powered products</span> and developer tooling.</h1>
<div class="foot"><span class="tag">CatScribe Translate</span><span class="tag">8 merged OSS PRs</span><span class="tag">TypeScript · PHP · Python · C#</span></div>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await mkdir(pub('og'), { recursive: true });
await page.setContent(og, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: pub('og/default.png') });

for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${favicon.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`,
  );
  await page.screenshot({ path: pub(file), omitBackground: true });
}
await browser.close();
console.log('images written');
