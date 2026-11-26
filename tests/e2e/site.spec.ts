import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { allPaths, neutralPaths } from './pages';

/** Collects console errors and failed requests while a page loads. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('requestfailed', (req) => errors.push(`request failed: ${req.url()}`));
  page.on('response', (res) => res.status() >= 400 && errors.push(`${res.status()} ${res.url()}`));
  return errors;
}

for (const path of allPaths) {
  test.describe(path, () => {
    test('loads without errors, overflow or broken images', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(path, { waitUntil: 'networkidle' });

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/pt') ? 'pt-BR' : 'en');

      // Scroll through so lazy images load, then check every image decoded.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
      });
      await page.locator('img').evaluateAll((imgs) =>
        Promise.all(
          (imgs as HTMLImageElement[]).map((i) => {
            i.loading = 'eager';
            return i.decode().catch(() => undefined);
          }),
        ),
      );
      await page.waitForLoadState('networkidle');
      const broken = await page.locator('img').evaluateAll((imgs) =>
        (imgs as HTMLImageElement[]).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      );
      expect(broken).toEqual([]);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);

      expect(errors).toEqual([]);
    });

    test('has SEO metadata and reciprocal hreflang', async ({ page }) => {
      await page.goto(path);
      const neutral = path.replace(/^\/pt/, '') || '/';
      const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
      expect(canonical).toBe(`https://caioocesar.github.io${path}`);
      await expect(page.locator('link[rel=alternate][hreflang=en]')).toHaveAttribute('href', `https://caioocesar.github.io${neutral}`);
      await expect(page.locator('link[rel=alternate][hreflang=pt-BR]')).toHaveAttribute('href', `https://caioocesar.github.io/pt${neutral}`);
      await expect(page.locator('link[rel=alternate][hreflang=x-default]')).toHaveCount(1);
      const description = await page.locator('meta[name=description]').getAttribute('content');
      expect(description?.length ?? 0).toBeGreaterThan(50);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/default\.png$/);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
      expect(() => JSON.parse(ld ?? '')).not.toThrow();
    });

    for (const theme of ['dark', 'light'] as const) {
      test(`has no serious accessibility violations (${theme})`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
        await page.goto(path);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
      });
    }
  });
}

test('every internal link resolves', async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const path of allPaths) {
    await page.goto(path);
    const links = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
    links.forEach((l) => hrefs.add(l.split('#')[0]));
  }
  for (const href of hrefs) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test('language switch keeps the equivalent page', async ({ page }) => {
  for (const path of neutralPaths) {
    await page.goto(path);
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(new RegExp(`/pt${path.replace(/\//g, '\\/')}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(new RegExp(`${path.replace(/\//g, '\\/')}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  }
});

test('theme toggle switches and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('open source page separates merged and under review', async ({ page }) => {
  await page.goto('/open-source/');
  const merged = page.getByTestId('merged-list').locator('article');
  const review = page.getByTestId('review-list').locator('article');
  await expect(merged).toHaveCount(8);
  await expect(review).toHaveCount(2);
  for (const article of await merged.all()) await expect(article).toHaveAttribute('data-status', 'merged');
  for (const article of await review.all()) await expect(article).toHaveAttribute('data-status', 'review');
  // luma.gl wording must stay accurate: five tests, 117-line file, no own Safari benchmark.
  const luma = page.locator('[data-pr="visgl/luma.gl#3790"]');
  await expect(luma).toContainText('Five regression tests');
  await expect(luma).toContainText('117-line');
  await expect(luma).toContainText('did not run a Safari benchmark');
  // Subtitle Edit #17027: the "Align by" option is credited to the maintainer.
  await expect(page.locator('[data-pr="SubtitleEdit/subtitleedit#17027"]')).toContainText('is the maintainer');
});

test('mobile menu opens, closes with Escape and navigates', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  const nav = page.locator('#mobile-nav');
  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await nav.getByRole('link', { name: 'Open source' }).click();
  await expect(page).toHaveURL(/\/open-source\/$/);
});

test('keyboard users can skip to content', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'keyboard flow on desktop/tablet');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});
