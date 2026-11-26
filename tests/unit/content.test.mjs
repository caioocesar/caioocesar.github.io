// Content and build-output checks. Run after `npm run build`: node --test tests/unit/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', '..');
const dist = path.join(root, 'dist');

async function walk(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const full = path.join(dir, name);
    if ((await stat(full)).isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

test('contributions: exactly 8 merged and 2 under review, unique and on GitHub', async () => {
  const prs = JSON.parse(await readFile(path.join(root, 'src/data/contributions.json'), 'utf8'));
  const merged = prs.filter((p) => p.status === 'merged');
  assert.equal(merged.length, 8);
  assert.equal(prs.filter((p) => p.status === 'review').length, 2);
  assert.equal(new Set(prs.map((p) => p.url)).size, prs.length);
  for (const p of prs) {
    assert.match(p.url, /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+$/);
    assert.ok(p.url.endsWith(`/pull/${p.number}`), p.url);
    for (const field of ['problem', 'solution', 'tests']) {
      assert.ok(p[field].en && p[field].pt, `${p.id} ${field} must be bilingual`);
    }
    if (p.status === 'merged') assert.ok(p.mergedBy, `${p.id} needs mergedBy`);
  }
});

test('contributions: luma.gl #3790 is described accurately', async () => {
  const prs = JSON.parse(await readFile(path.join(root, 'src/data/contributions.json'), 'utf8'));
  const luma = prs.find((p) => p.id === 'lumagl-3790');
  const text = JSON.stringify(luma);
  assert.match(luma.tests.en, /Five regression tests/);
  assert.match(luma.tests.en, /117-line/);
  assert.doesNotMatch(text, /117 tests|117 testes/);
  assert.match(luma.maintainer.en, /stateless/);
});

test('every page exists in both languages', async () => {
  const files = (await walk(dist)).filter((f) => f.endsWith('index.html')).map((f) => path.relative(dist, f).replaceAll('\\', '/'));
  const en = files.filter((f) => !f.startsWith('pt/'));
  for (const f of en) assert.ok(files.includes(`pt/${f}`), `missing pt/${f}`);
  assert.ok(en.length >= 5, 'expected at least 5 pages per language');
});

test('sitemap lists every page', async () => {
  const sitemap = await readFile(path.join(dist, 'sitemap-0.xml'), 'utf8');
  const files = (await walk(dist)).filter((f) => f.endsWith('index.html'));
  for (const f of files) {
    const rel = path.relative(dist, path.dirname(f)).replaceAll('\\', '/');
    const url = `https://caioocesar.github.io/${rel ? `${rel}/` : ''}`;
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap missing ${url}`);
  }
});

// Privacy guard: nothing that identifies private infrastructure, credentials,
// unreleased game content or third-party IP may reach the published site.
const forbidden = [
  /workers\.dev/i,
  /pages\.dev/i,
  /r2\.cloudflarestorage/i,
  /runpod\.(io|net)/i,
  /\bstaging\.[a-z0-9-]+\.[a-z]{2,}/i,
  /localhost:\d{4}/i,
  /\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{8,}/,
  /\bgh[pousr]_[A-Za-z0-9]{20,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\bdp\.st\.[A-Za-z0-9_]+/,
  /[A-Za-z]:\\(Users|GameDev|SEON|OpenSource)/,
  /@hotmail\.|@gmail\.|brilliantmachine/i,
  /\b(Aiel|Forsaken|Wheel of Time|Saci|Boitat[aá]|Curupira|Pipoca)\b/,
  /seon-agent|asset-pipeline\.git|catscribe-translate-app/i,
];

test('published files contain no private data, secrets or third-party IP', async () => {
  const files = (await walk(dist)).filter((f) => /\.(html|xml|txt|js|css|json|svg)$/.test(f));
  for (const f of files) {
    const text = await readFile(f, 'utf8');
    for (const re of forbidden) assert.doesNotMatch(text, re, `${path.relative(dist, f)} matches ${re}`);
  }
});
