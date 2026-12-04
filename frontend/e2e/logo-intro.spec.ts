import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const colorScheme of ['light', 'dark'] as const) {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    test(`${colorScheme} ${viewport.width}: reveal, continuous docking, replay, accessibility`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
      await page.setViewportSize(viewport);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/');
      await expect(page.getByRole('button', { name: 'Skip intro' })).toBeVisible();
      await expect(page.locator('.theme-switch')).toBeVisible();
      await page.waitForTimeout(1050);
      expect(await page.locator('app-logo-intro').evaluate(el => el.getAnimations({ subtree: true }).length)).toBeGreaterThan(0);
      // Freeze at the actual end of the flight, before the seamless DOM handoff.
      const alignment = await page.locator('app-logo-intro').evaluate(el => {
        const flight = el.querySelector('.logo-flight') as HTMLElement;
        const dock = flight.getAnimations()[0];
        dock.pause();
        dock.currentTime = Number(dock.effect!.getComputedTiming().endTime) - 1;
        const actual = flight.getBoundingClientRect();
        const target = document.querySelector('.brand-mark')!.getBoundingClientRect();
        return { x: Math.abs(actual.left - target.left), y: Math.abs(actual.top - target.top), width: Math.abs(actual.width - target.width) };
      });
      expect(alignment.x).toBeLessThan(1);
      expect(alignment.y).toBeLessThan(1);
      expect(alignment.width).toBeLessThan(1);
      await page.locator('app-logo-intro').evaluate(el => {
        const dock = el.querySelector('.logo-flight')!.getAnimations()[0];
        dock.finish();
      });
      await expect(page.locator('app-logo-intro')).toHaveCount(0);
      await expect(page.locator('.brand-mark')).toHaveCSS('opacity', '1');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('.arrival')).toHaveCSS('opacity', '1');
      await expect(page.locator('.brand-name')).toHaveCSS('opacity', '1');
      const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(report.violations).toEqual([]);
      await page.getByRole('button', { name: 'Replay introduction' }).click();
      await page.getByRole('button', { name: 'Skip intro' }).focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('app-logo-intro')).toHaveCount(0);
      await expect(page.locator('main')).toBeFocused();
      expect(errors).toEqual([]);
    });
  }
}

test('theme switches during the opening and persists on refresh', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('app-logo-intro')).toHaveCount(0, { timeout: 5500 });
});

test('reduced motion and a preference change skip the animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await expect(page.locator('app-logo-intro')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
});

test('resize exits safely instead of docking to stale coordinates', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(1);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
});

test('missing image and unavailable storage cannot trap the visitor', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', { value: () => { throw new Error('Blocked'); } });
    Object.defineProperty(Storage.prototype, 'setItem', { value: () => { throw new Error('Blocked'); } });
  });
  await page.route('**/brand/global-trading.webp', route => route.abort());
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await expect(page.locator('.brand-name')).toBeVisible();
  await expect(page.locator('.brand-mark')).toBeHidden();
  await page.locator('.theme-switch').click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('stalled decoding has a hard timeout', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLImageElement.prototype.decode = () => new Promise(() => {});
  });
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(0, { timeout: 6000 });
});

test('save-data disables opening animation and glass blur', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } });
  });
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await expect(page.locator('.theme-switch')).toHaveCSS('backdrop-filter', 'none');
});

test('320px layout and keyboard skip-to-content', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('identity letters and percent are driven by the actual sequence, then stop', async ({ page }) => {
  await page.goto('/');
  const opening = page.locator('app-logo-intro');
  await expect(opening.locator('.letter')).toHaveCount(13);
  await expect(opening.locator('.console-meta')).toContainText('INTRO SEQUENCE');
  // Pause only the master clock: the readout must follow it, not an independent fake increment.
  await opening.locator('.logo-flight').evaluate(el => {
    const clock = el.getAnimations()[0];
    clock.pause();
    clock.currentTime = 2000;
  });
  await expect(opening.locator('.sequence-number')).toHaveText('050');
  await expect(opening.locator('.console-meta')).toContainText('02 / IDENTITY');
  await page.waitForTimeout(200);
  await expect(opening.locator('.sequence-number')).toHaveText('050');
  await opening.locator('.logo-flight').evaluate(el => el.getAnimations()[0].finish());
  await expect(opening.locator('.sequence-number')).toHaveText('100');
  await expect(opening).toHaveCount(0);
  await page.waitForTimeout(1000);
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('skip cancels the expanded sequence and no animations remain', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(page.locator('.sequence-console')).toHaveCount(0);
  await page.waitForTimeout(1000);
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
});
