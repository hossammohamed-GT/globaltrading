import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

test.setTimeout(90000);

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`${colorScheme} ${width}: persistent 3D world, semantic chapters and accessibility`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/');
      const canvas = page.locator('.world-canvas');
      await expect(canvas).toHaveAttribute('data-render-count', /\d+/, { timeout: 20000 });
      await expect(page.locator('h1')).toHaveText('Spaces,considered.');
      const identity = await canvas.evaluate(el => { (el as HTMLCanvasElement & { testIdentity?: boolean }).testIdentity = true; return true; });
      for (const [index, id] of ['perspective', 'brands', 'categories', 'collections', 'materials', 'project'].entries()) {
        await page.locator(`#${id}`).evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await expect.poll(async () => Number(await canvas.getAttribute('data-world-progress')), { timeout: 15000 }).toBeCloseTo(index, 1);
        await expect(page.locator(`#${id} h1, #${id} h2`).first()).toBeVisible();
      }
      expect(identity && await canvas.evaluate(el => (el as HTMLCanvasElement & { testIdentity?: boolean }).testIdentity)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.locator('h1').count()).toBe(1);
      await expect(page.locator('.reference-card')).toHaveCount(4);
      await expect(page.locator('app-reference-image img')).toHaveCount(4);
      expect(await page.locator('app-reference-image img').evaluateAll(images => images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
      await page.getByRole('group', { name: 'Filter selection by brand' }).getByRole('button', { name: 'DEANTE', exact: true }).click();
      await expect(page.locator('.reference-card')).toHaveCount(2);
      await expect(page.locator('.reference-card').first()).toContainText('DEANTE');
      await page.getByRole('button', { name: 'Both brands', exact: true }).click();
      await page.getByRole('button', { name: 'Preview champagne concept finish' }).click();
      await expect(page.getByRole('button', { name: 'Preview champagne concept finish' })).toHaveAttribute('aria-pressed', 'true');
      await page.getByRole('button', { name: 'Explore spatial assembly' }).click();
      await expect(page.getByRole('button', { name: 'Reassemble spatial study' })).toHaveAttribute('aria-pressed', 'true');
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

test('idle rendering stops; pause locks camera; simple mode resumes the same canvas', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(0, { timeout: 7000 });
  const canvas = page.locator('.world-canvas');
  await expect(canvas).toHaveAttribute('data-render-count', /\d+/, { timeout: 20000 });
  await page.waitForTimeout(1800);
  const idle = await canvas.getAttribute('data-render-count');
  await page.waitForTimeout(500);
  expect(await canvas.getAttribute('data-render-count')).toBe(idle);
  await page.getByRole('button', { name: 'Pause camera' }).click();
  const progress = await canvas.getAttribute('data-world-progress');
  await page.locator('#collections').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(500);
  expect(await canvas.getAttribute('data-world-progress')).toBe(progress);
  await page.getByRole('button', { name: 'Resume camera' }).click();
  await expect.poll(async () => Number(await canvas.getAttribute('data-world-progress'))).toBeCloseTo(3, 1);
  await page.getByRole('button', { name: 'Simplified view', exact: true }).click();
  await expect(canvas).toBeHidden();
  await page.getByRole('button', { name: 'Try 3D view' }).click();
  await expect(canvas).toBeVisible();
});

test('save-data starts with a useful fallback and loads 3D only on request', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  await page.goto('/');
  await expect(page.locator('.world-poster')).toBeVisible();
  await expect(page.locator('.world-canvas')).not.toHaveAttribute('data-render-count', /\d+/);
  await page.getByRole('button', { name: 'Try 3D view' }).click();
  await expect(page.locator('.world-canvas')).toHaveAttribute('data-render-count', /\d+/, { timeout: 20000 });
});

test('WebGL failure preserves content and context loss can recover', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const canvas = page.locator('.world-canvas');
  await expect(canvas).toHaveAttribute('data-render-count', /\d+/, { timeout: 20000 });
  await canvas.evaluate(el => el.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));
  await expect(page.locator('.world-poster')).toBeVisible();
  await expect(page.locator('h1')).toBeVisible();
  await canvas.evaluate(el => el.dispatchEvent(new Event('webglcontextrestored')));
  await expect(page.locator('.render-status')).toHaveText('3D WORLD / READY', { timeout: 20000 });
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

test('unavailable WebGL never blocks the semantic homepage or local brief', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (/^webgl/.test(type)) return null;
      return original.apply(this, [type, ...args] as Parameters<typeof original>);
    } as typeof original;
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.render-status')).toHaveText('SIMPLIFIED VIEW', { timeout: 20000 });
  await expect(page.locator('.world-poster')).toBeVisible();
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
