import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

test.setTimeout(90000);

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`${colorScheme} ${width}: continuous architectural atmosphere, semantic chapters and accessibility`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/');
      const stage = page.locator('app-home');
      await expect(page.locator('.atmosphere-image')).toBeVisible();
      await expect(page.locator('canvas')).toHaveCount(0);
      await expect(page.locator('h1')).toHaveText('Spaces,considered.');
      const image = await page.locator('.atmosphere-image').elementHandle();
      for (const [index, id] of ['perspective', 'brands', 'categories', 'collections', 'materials', 'project'].entries()) {
        await page.locator(`#${id}`).evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await expect.poll(async () => Number(await stage.getAttribute('data-scene-progress')), { timeout: 15000 }).toBeCloseTo(index, 1);
        await expect(page.locator(`#${id} h1, #${id} h2`).first()).toBeVisible();
      }
      expect(await image!.evaluate(el => el.isConnected)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.locator('h1').count()).toBe(1);
      await expect(page.locator('.reference-card')).toHaveCount(4);
      await expect(page.locator('app-reference-image img')).toHaveCount(4);
      expect(await page.locator('app-reference-image img').evaluateAll(images => images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
      await page.getByRole('group', { name: 'Filter selection by brand' }).getByRole('button', { name: 'DEANTE', exact: true }).click();
      await expect(page.locator('.reference-card')).toHaveCount(2);
      await expect(page.locator('.reference-card').first()).toContainText('DEANTE');
      await page.getByRole('button', { name: 'Both brands', exact: true }).click();
      const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(report.violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test('project brief is a local-only accessible download', async ({ page }) => {
  const methods: string[] = [];
  page.on('request', request => methods.push(request.method()));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Prepare your project brief' }).click();
  await page.getByLabel('Project name').fill('Courtyard renovation');
  await page.getByLabel('Project type').selectOption('Hospitality');
  await page.getByLabel('What do you have in mind?').fill('Stone surfaces and minimal fittings.');
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(report.violations).toEqual([]);
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download brief draft' }).click();
  const download = await downloadEvent;
  const content = await readFile((await download.path())!, 'utf8');
  expect(content).toContain('Courtyard renovation');
  expect(content).toContain('Not submitted or received by Global Trading.');
  expect(methods.every(method => method === 'GET')).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Prepare your project brief' })).toBeFocused();
});

test('motion is scroll-bound, stops when paused and never loads WebGL', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-showroom-intro')).toHaveCount(0, { timeout: 11000 });
  const scene = page.locator('.atmosphere-picture');
  const initial = await scene.evaluate(el => getComputedStyle(el).transform);
  await page.locator('#categories').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await expect.poll(() => scene.evaluate(el => getComputedStyle(el).transform)).not.toBe(initial);
  const idle = await scene.evaluate(el => getComputedStyle(el).transform);
  await page.waitForTimeout(400);
  expect(await scene.evaluate(el => getComputedStyle(el).transform)).toBe(idle);
  await page.getByRole('button', { name: 'Pause scene motion' }).click();
  await expect(scene).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  const still = await scene.evaluate(el => getComputedStyle(el).transform);
  await page.locator('#project').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(100);
  expect(await scene.evaluate(el => getComputedStyle(el).transform)).toBe(still);
  await page.getByRole('button', { name: 'Enable scene motion' }).click();
  await expect(page.getByRole('button', { name: 'Pause scene motion' })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('save-data starts still and uses a static image, not a video or renderer', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Enable scene motion' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('canvas, video')).toHaveCount(0);
  await page.getByRole('button', { name: 'Enable scene motion' }).click();
  await expect(page.getByRole('button', { name: 'Pause scene motion' })).toHaveAttribute('aria-pressed', 'false');
});

test('reduced motion keeps the photographic composition completely still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Reduced motion enabled' })).toBeDisabled();
  await expect(page.locator('.atmosphere-picture')).toHaveCSS('transform', 'none');
  await page.locator('#project').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await expect(page.locator('.atmosphere-picture')).toHaveCSS('transform', 'none');
});

for (const width of [320, 768]) {
  test(`${width}px navigation and overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    if (width < 760) {
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await page.getByRole('link', { name: 'Our brands', exact: true }).click();
      await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute('aria-expanded', 'false');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('missing atmosphere preserves readable content, discovery and the local brief', async ({ page }) => {
  await page.route('**/images/atmosphere/**', route => route.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.world-stage')).toHaveClass(/media-failed/);
  await expect(page.locator('h1')).toBeVisible();
  await page.getByRole('button', { name: 'Prepare your project brief' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('brands and categories drive a useful selection and honest empty state', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Browse DEANTE', exact: true }).click();
  await expect(page.getByRole('group', { name: 'Filter selection by brand' }).getByRole('button', { name: 'DEANTE', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.category-choice')).toHaveCount(3);
  await page.getByRole('button', { name: 'Both brands', exact: true }).click();
  await page.locator('.category-select select').selectOption('basins');
  await expect(page.locator('.reference-card')).toHaveCount(1);
  await expect(page.locator('.reference-card')).toContainText('1610-0202');
  await page.getByRole('group', { name: 'Filter selection by brand' }).getByRole('button', { name: 'DEANTE', exact: true }).click();
  await expect(page.locator('.category-select select')).toHaveValue('all');
  await page.getByRole('group', { name: 'Filter selection by brand' }).getByRole('button', { name: 'LUFLY', exact: true }).click();
  await page.locator('.category-select select').selectOption('kitchen');
  await expect(page.locator('.selection-empty')).toContainText('not a statement of product availability');
  await expect(page.getByRole('link', { name: 'Explore LUFLY on its website' })).toHaveAttribute('href', 'https://lufly.tr/en/products?category=kitchen');
  await page.getByRole('button', { name: 'Return to all categories' }).click();
  await expect(page.locator('.reference-card')).toHaveCount(2);
});

test('source reference can be saved, removed and exported in a local brief', async ({ page }) => {
  const external: string[] = [];
  page.on('request', request => { if (new URL(request.url()).origin !== new URL(test.info().project.use.baseURL!).origin) external.push(request.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'View LUFLY Above Counter Wash Basin', exact: true });
  await trigger.click();
  await expect(page.getByRole('dialog', { name: 'Above Counter Wash Basin' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View on LUFLY website' })).toHaveAttribute('href', 'https://lufly.tr/en/products/1610-0202');
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(report.violations).toEqual([]);
  await page.getByRole('button', { name: 'Save to your brief', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.getByRole('button', { name: 'Prepare your project brief' }).click();
  await expect(page.locator('.chosen-concept')).toContainText('1610-0202');
  await page.getByLabel('Project name').fill('Material study');
  const event = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download brief draft' }).click();
  const download = await event;
  const content = await readFile((await download.path())!, 'utf8');
  expect(content).toContain('LUFLY — Above Counter Wash Basin / 1610-0202');
  expect(content).toContain('https://lufly.tr/en/products/1610-0202');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Remove saved Above Counter Wash Basin', exact: true }).click();
  await expect(page.locator('.saved-selection')).toHaveCount(0);
  expect(external).toEqual([]);
});

test('unavailable reference media remains honest and actionable', async ({ page }) => {
  await page.route('**/images/showroom/products/**', route => route.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#collections').scrollIntoViewIfNeeded();
  await expect(page.locator('app-reference-image .image-note')).toHaveCount(4);
  await page.getByRole('button', { name: 'View LUFLY Above Counter Wash Basin', exact: true }).click();
  await expect(page.getByRole('link', { name: 'View on LUFLY website' })).toBeVisible();
});
