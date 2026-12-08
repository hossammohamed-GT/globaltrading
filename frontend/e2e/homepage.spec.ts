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
      await expect(page.locator('h1')).toHaveText('Beyondthe surface.');
      const identity = await canvas.evaluate(el => { (el as HTMLCanvasElement & { testIdentity?: boolean }).testIdentity = true; return true; });
      for (const [index, id] of ['perspective', 'materials', 'collections', 'brands', 'project'].entries()) {
        await page.locator(`#${id}`).evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await expect.poll(async () => Number(await canvas.getAttribute('data-world-progress'))).toBeCloseTo(index, 1);
        await expect(page.locator(`#${id} h1, #${id} h2`).first()).toBeVisible();
      }
      expect(identity && await canvas.evaluate(el => (el as HTMLCanvasElement & { testIdentity?: boolean }).testIdentity)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.locator('h1').count()).toBe(1);
      await page.getByRole('button', { name: '02 DEANTE' }).click();
      await expect(page.locator('.brand-status')).toHaveText('DEANTE / SELECTED PERSPECTIVE');
      await page.getByRole('button', { name: 'Preview champagne finish' }).click();
      await expect(page.getByRole('button', { name: 'Preview champagne finish' })).toHaveAttribute('aria-pressed', 'true');
      await page.getByRole('button', { name: 'Explore the assembly' }).click();
      await expect(page.getByRole('button', { name: 'Reassemble the concept' })).toHaveAttribute('aria-pressed', 'true');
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
  await expect.poll(async () => Number(await canvas.getAttribute('data-world-progress'))).toBeCloseTo(2, 1);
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
