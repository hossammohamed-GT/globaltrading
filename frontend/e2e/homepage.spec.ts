import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`${colorScheme} ${width}: complete homepage, navigation and accessible dialogs`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/');
      await expect(page.locator('app-logo-intro')).toHaveCount(0);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Spaces thatstay with you.');
      for (const id of ['materials', 'collections', 'brands', 'selection', 'project']) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        await expect(page.locator(`#${id} h2`)).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.locator('h1').count()).toBe(1);
      expect(await page.locator('img').evaluateAll(images => images.every(image => image.hasAttribute('alt')))).toBe(true);
      await page.getByRole('button', { name: '02 DEANTE' }).click();
      await expect(page.locator('.brand-active-label')).toHaveText('DEANTE / BRAND PREVIEW');
      await expect(page.locator('.brand-visual img.is-active')).toHaveAttribute('src', '/images/shower-scene.webp');
      await page.getByRole('button', { name: 'Mixers', exact: true }).click();
      await expect(page.locator('.product-card')).toHaveCount(1);
      await expect(page.locator('.result-count')).toHaveText('1 concept');
      await page.getByRole('button', { name: 'View concept: The considered mixer' }).click();
      await expect(page.getByRole('dialog', { name: 'The considered mixer' })).toBeVisible();
      const modalReport = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(modalReport.violations).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(page.locator('.concept-dialog')).not.toBeVisible();
      await expect(page.getByRole('button', { name: 'View concept: The considered mixer' })).toBeFocused();
      await page.getByRole('button', { name: 'All concepts', exact: true }).click();
      await expect(page.locator('.product-card')).toHaveCount(3);
      const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(report.violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test('concept to brief exports a local draft without sending a request', async ({ page }) => {
  const methods: string[] = [];
  const external: string[] = [];
  page.on('request', request => {
    methods.push(request.method());
    if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== new URL(test.info().project.use.baseURL!).origin) external.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'View concept: A quieter daily ritual' }).click();
  await page.getByRole('button', { name: 'Use as project inspiration' }).click();
  await expect(page.locator('.brief-dialog')).toBeVisible();
  await expect(page.locator('.chosen-concept')).toContainText('A quieter daily ritual');
  await page.getByLabel('Project name').fill('Courtyard renovation');
  await page.getByLabel('Project type').selectOption('Hospitality');
  await page.getByLabel('What do you have in mind?').fill('Stone surfaces and quiet, minimal fittings.');
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(report.violations).toEqual([]);
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download brief draft' }).click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe('global-trading-project-brief.txt');
  const content = await readFile((await download.path())!, 'utf8');
  expect(content).toContain('Courtyard renovation');
  expect(content).toContain('Hospitality');
  expect(content).toContain('A quieter daily ritual');
  expect(content).toContain('Not submitted or received by Global Trading.');
  await expect(page.locator('.download-status')).toContainText('not been sent');
  expect(methods.every(method => method === 'GET')).toBe(true);
  expect(external).toEqual([]);
});

for (const width of [320, 768]) {
  test(`${width}px responsive navigation and overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    if (width < 760) {
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
      await page.getByRole('link', { name: 'Our brands', exact: true }).click();
      await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute('aria-expanded', 'false');
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeFocused();
    }
    for (const id of ['collections', 'brands', 'selection', 'project']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });
}

test('desktop scroll scene responds to native scroll and disables for reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(page.locator('.hero-track')).toHaveClass(/is-scroll-scene/);
  await page.evaluate(() => window.scrollTo(0, 420));
  await expect.poll(() => page.locator('.hero-track').evaluate(element => Number.parseFloat((element as HTMLElement).style.getPropertyValue('--scene-progress')))).toBeGreaterThan(.4);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.hero-track')).not.toHaveClass(/is-scroll-scene/);
  await expect(page.locator('.hero-scene')).toHaveCSS('position', 'relative');
});

test('world links select the matching concept category', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore mixer concepts', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Mixers', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.product-card')).toHaveCount(1);
});
