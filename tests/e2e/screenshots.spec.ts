import { test } from '@playwright/test';
import { allPaths } from './pages';

// Full-page screenshots for visual review, written to screenshots/<project>/<theme>/.
// Only runs when SCREENSHOTS=1 so the normal suite stays fast.
test.skip(!process.env.SCREENSHOTS, 'set SCREENSHOTS=1 to capture');

for (const theme of ['dark', 'light'] as const) {
  for (const path of allPaths) {
    test(`${theme} ${path}`, async ({ page }, info) => {
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
      await page.goto(path, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState('networkidle');
      const name = path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '_');
      await page.screenshot({ path: `screenshots/${info.project.name}/${theme}/${name}.png`, fullPage: true });
    });
  }
}
