import { expect, test, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function freezeIntro(page: Page, time = 4250) {
  const opening = page.locator('app-showroom-intro');
  await expect.poll(() => opening.evaluate(el => el.getAnimations({ subtree: true }).length)).toBeGreaterThan(12);
  await opening.evaluate((el, time) => el.getAnimations({ subtree: true }).forEach(animation => {
    animation.pause(); animation.currentTime = time;
  }), time);
  return opening;
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`${colorScheme} ${width}: original dark owner showroom finishes naturally and preserves the homepage theme`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
      const errors: string[] = [], requests: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => requests.push(request.url()));
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      const opening = page.locator('app-showroom-intro');
      await expect(opening).toHaveCSS('color-scheme', 'dark');
      await expect(opening.locator('.scene-base')).toHaveAttribute('src', '/images/showroom-intro/scene-original.webp');
      await expect(opening.locator('[data-logo-part]')).toHaveCount(6);
      await expect(opening.locator('.symbol-lock')).toHaveAttribute('src', '/brand/intro-mark/symbol.webp');
      await expect(opening.locator('.wordmark-lock')).toHaveAttribute('src', '/brand/intro-mark/wordmark.webp');
      await expect(page.locator('.site-header')).toHaveCSS('visibility', 'hidden');
      await expect(opening).toHaveCount(0, { timeout: 11000 });
      await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
      await expect(page.locator('.arrival')).toHaveCSS('opacity', '1');
      await expect(page.locator('app-home')).not.toHaveAttribute('inert', '');
      expect(requests.some(url => /\/images\/intro\/|\/brand\/reveal\/|\/brand\/assembly\/|scene-white|\/images\/showroom-intro\/piece-|rocket-loader|cdn-cgi/.test(url))).toBe(false);
      expect(errors).toEqual([]);
      const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(report.violations).toEqual([]);
    });
  }
}

for (const viewport of [
  { width: 320, height: 568 }, { width: 360, height: 640 }, { width: 390, height: 844 },
  { width: 600, height: 800 }, { width: 768, height: 1024 }, { width: 1024, height: 768 },
  { width: 667, height: 375 }, { width: 844, height: 390 }, { width: 1672, height: 941 },
]) {
  test(`${viewport.width}x${viewport.height}: correct scene ratio, readable composition and reachable entry`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const opening = await freezeIntro(page);
    const stage = await opening.locator('.scene-inner-stage').boundingBox();
    expect(stage!.width / stage!.height).toBeCloseTo(1672 / 941, 2);
    for (const selector of ['.text-title-stage', '.text-uae', '.text-tagline', '.enter-website']) {
      const box = await opening.locator(selector).boundingBox();
      expect(box).toBeTruthy();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
    }
    if (await opening.locator('.mobile-divisions').isVisible()) {
      const cards = await opening.locator('.mobile-divisions').boundingBox();
      const enter = await opening.locator('.enter-website').boundingBox();
      expect(cards!.y + cards!.height + 12).toBeLessThan(enter!.y);
      await expect(opening.locator('.division-card')).toHaveCount(4);
      await expect(opening.locator('.division-card button')).toHaveCount(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Skip intro' }).click();
  });
}

test('hover has no inspection labels, popups, hidden control dock or parallax', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const opening = await freezeIntro(page);
  await expect(opening.locator('button')).toHaveCount(1);
  await expect(opening.locator('[title], [role="dialog"], .hotspot-svg, .hover-pill, .control-dock, .modal-backdrop')).toHaveCount(0);
  const normalize = (value: string | null) => (value ?? '').replace(/\d+%/, '');
  const before = normalize(await opening.textContent());
  for (const position of [{ x: 150, y: 300 }, { x: 500, y: 300 }, { x: 1200, y: 300 }]) await page.mouse.move(position.x, position.y);
  expect(normalize(await opening.textContent())).toBe(before);
  await expect(opening.locator('.scene-frame')).toHaveCSS('transform', 'none');
  await page.getByRole('button', { name: 'Skip intro' }).click();
});

test('six prior-logo pieces assemble with the prior animation and settle on the prior mark', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const opening = await freezeIntro(page, 1000);
  await expect(opening.locator('.symbol-lock')).toHaveCSS('opacity', '0');
  await expect(opening.locator('.wordmark-lock')).toHaveCSS('opacity', '0');
  await expect(opening.locator('[data-logo-part="trading"]')).toHaveCSS('opacity', '0');
  await expect(opening.locator('[data-logo-part="architecture"]')).not.toHaveCSS('transform', 'none');
  await opening.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => { animation.currentTime = 4250; }));
  await expect(opening.locator('.symbol-lock')).toHaveCSS('opacity', '1');
  await expect(opening.locator('.wordmark-lock')).toHaveCSS('opacity', '1');
  await expect(opening.locator('.logo-pieces')).toHaveCSS('opacity', '0');
  await expect(opening.locator('.text-uae')).toHaveCSS('opacity', '1');
  await expect(opening.locator('.loader-percent')).toHaveText('100%', { timeout: 7000 });
  await expect(opening.locator('.loader-overlay')).toHaveClass(/done/, { timeout: 7000 });
  const fill = await opening.locator('.loader-fill').boundingBox();
  const track = await opening.locator('.loader-track').boundingBox();
  expect(fill!.width / track!.width).toBeGreaterThan(.99);
  await page.getByRole('button', { name: 'Skip intro' }).click();
});

for (const method of ['keyboard', 'escape', 'button'] as const) {
  test(`${method} skips cleanly and the intro canvas stops painting`, async ({ page }) => {
    await page.addInitScript(() => {
      const original = CanvasRenderingContext2D.prototype.clearRect;
      (window as Window & { introPaints: number }).introPaints = 0;
      CanvasRenderingContext2D.prototype.clearRect = function(...args) {
        if (this.canvas.classList.contains('globe-canvas')) (window as Window & { introPaints: number }).introPaints++;
        return original.apply(this, args);
      };
    });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await freezeIntro(page);
    const button = page.getByRole('button', { name: 'Skip intro' });
    await button.focus();
    if (method === 'keyboard') await page.keyboard.press('Enter');
    else if (method === 'escape') await page.keyboard.press('Escape');
    else await button.click();
    await expect(page.locator('app-showroom-intro')).toHaveCount(0);
    await expect(page.locator('main')).toBeFocused();
    const paints = await page.evaluate(() => (window as Window & { introPaints: number }).introPaints);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => (window as Window & { introPaints: number }).introPaints)).toBe(paints);
  });
}

test('replay uses the new showroom and keyboard skip returns focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('app-showroom-intro')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await expect(page.locator('app-showroom-intro')).toHaveCount(1);
  await page.getByRole('button', { name: 'Skip intro' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('reduced motion initially and while running bypasses the intro', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('app-showroom-intro')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('app-showroom-intro')).toHaveCount(0);
});

test('save-data skips the showroom and leaves minimal effects', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  await page.goto('/');
  await expect(page.locator('app-showroom-intro')).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('data-effects', 'minimal');
});

for (const asset of ['scene-original.webp', 'symbol.webp', 'architecture.webp']) {
  test(`missing ${asset} cannot trap the visitor`, async ({ page }) => {
    await page.route(`**/${asset}`, route => route.abort());
    await page.goto('/');
    await expect(page.locator('app-showroom-intro')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

test('stalled decoding has an eight-second safety exit', async ({ page }) => {
  await page.addInitScript(() => { HTMLImageElement.prototype.decode = () => new Promise(() => {}); });
  await page.goto('/');
  await expect(page.locator('app-showroom-intro')).toHaveCount(0, { timeout: 11000 });
});

test('resize and blocked storage do not trap the visitor', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('Blocked'); };
    Storage.prototype.setItem = () => { throw new Error('Blocked'); };
  });
  await page.goto('/');
  await expect(page.locator('app-showroom-intro')).toHaveCount(1);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('app-showroom-intro')).toHaveCount(0);
});

test('skip-to-content works before the animation is prepared', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('app-showroom-intro')).toHaveCount(0);
  await expect(page.locator('main')).toBeFocused();
});

test('the finite circular handoff reveals the actual inert homepage, not a full-scene fade', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const opening = await freezeIntro(page);
  await opening.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => {
    animation.currentTime = 5150;
    if (Number(animation.effect!.getComputedTiming().endTime) <= 5150) animation.finish();
  }));
  await expect(page.locator('.experience')).toHaveClass(/is-revealing/);
  await expect(page.locator('main')).toHaveCSS('visibility', 'visible');
  await expect(page.locator('app-home')).toHaveAttribute('inert', '');
  await expect(opening.locator('.showroom-visual')).toHaveCSS('opacity', '1');
  expect(await opening.locator('.showroom-visual').evaluate(el => parseFloat(getComputedStyle(el).getPropertyValue('--showroom-iris')))).toBeGreaterThan(100);
  await opening.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => animation.finish()));
  await expect(opening).toHaveCount(0);
  await expect(page.locator('app-home')).not.toHaveAttribute('inert', '');
});

test('the branded browser icon remains available', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="icon"][sizes="32x32"]')).toHaveAttribute('href', '/brand/favicon-32.png');
  const icon = await page.request.get('/brand/favicon-32.png');
  expect(icon.ok()).toBe(true);
  expect(icon.headers()['content-type']).toContain('image/png');
  await page.getByRole('button', { name: 'Skip intro' }).click();
});
