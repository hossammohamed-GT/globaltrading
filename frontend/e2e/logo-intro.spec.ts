import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const colorScheme of ['light', 'dark'] as const) {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    test(`${colorScheme} ${viewport.width}: semantic logo assembly, material handoff, replay and accessibility`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
      await page.setViewportSize(viewport);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('button', { name: 'Skip intro' })).toBeVisible();
      await expect(page.locator('.theme-switch')).toBeVisible();
      await expect(page.locator('.logo-original')).toHaveAttribute('src', `/brand/reveal/mark${colorScheme === 'light' ? '-light' : ''}.webp`);
      await expect(page.locator('.logo-part')).toHaveCount(6);
      expect(await page.locator('.intro-setting img').getAttribute('src')).toContain(`reveal-${colorScheme}.webp`);
      await expect(page.locator('.logo-facet, .letter, .sequence-number')).toHaveCount(0);
      await expect(page.locator('.logo-original')).toHaveCSS('transform', 'none');
      await expect(page.locator('app-logo-intro')).toHaveCount(0, { timeout: 10000 });
      await expect(page.locator('.brand-mark')).toHaveCSS('opacity', '1');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('.arrival')).toHaveCSS('opacity', '1');
      await expect(page.locator('.brand-name')).toHaveCSS('opacity', '1');
      const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(report.violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`${colorScheme} ${width}: keyboard replay and skip restore main focus`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/');
      await expect(page.locator('app-logo-intro')).toHaveCount(0);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.getByRole('button', { name: 'Replay introduction' }).click();
      await page.getByRole('button', { name: 'Skip intro' }).focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('app-logo-intro')).toHaveCount(0);
      await expect(page.locator('main')).toBeFocused();
    });
  }
}

test('theme switches during the opening and persists on refresh', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('app-logo-intro')).toHaveCount(0, { timeout: 11000 });
});

test('reduced motion and a preference change skip the animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await expect(page.locator('app-logo-intro')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
});

test('resize safely completes the opening', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-logo-intro')).toHaveCount(1);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
});

test('missing image and unavailable storage cannot trap the visitor', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', { value: () => { throw new Error('Blocked'); } });
    Object.defineProperty(Storage.prototype, 'setItem', { value: () => { throw new Error('Blocked'); } });
  });
  await page.route('**/brand/{global-trading.webp,reveal/mark*.webp}', route => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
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
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-logo-intro')).toHaveCount(0, { timeout: 11000 });
});

test('save-data disables opening animation and glass blur', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } });
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await expect(page.locator('.theme-switch')).toHaveCSS('backdrop-filter', 'none');
});

test('320px layout and keyboard skip-to-content', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('the opening assembles source-shape material layers, settles and cleans up', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const opening = page.locator('app-logo-intro');
  await expect.poll(() => opening.evaluate(el => el.getAnimations({ subtree: true }).length)).toBeGreaterThan(12);
  await opening.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = 1600; }));
  await expect(opening.locator('.logo-original')).toHaveCSS('opacity', '0');
  await expect(opening.locator('[data-logo-part="architecture"]')).toHaveCSS('visibility', 'visible');
  await expect(opening.locator('[data-logo-part="trading"]')).toHaveCSS('opacity', '0');
  const moving = await opening.locator('[data-logo-part="blue-orbit"]').evaluate(el => getComputedStyle(el).transform);
  expect(moving).not.toBe('none');
  await opening.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => { animation.currentTime = 4200; }));
  await expect(opening.locator('.logo-original')).toHaveCSS('opacity', '1');
  await expect(opening.locator('.logo-pieces')).toHaveCSS('opacity', '0');
  await expect(opening.locator('.intro-signature')).toContainText('Considered Materials.');
  await expect(opening.locator('.intro-veil')).toHaveAttribute('aria-hidden', 'true');
  await expect(opening.locator('[role="progressbar"], .sequence-number, canvas')).toHaveCount(0);
  await opening.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => animation.finish()));
  await expect(opening).toHaveCount(0, { timeout: 11000 });
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('skip cancels the assembly and no animations remain', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(page.locator('.intro-veil')).toHaveCount(0);
  await page.waitForTimeout(1000);
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
});

for (const viewport of [{ width: 320, height: 568 }, { width: 1280, height: 800 }, { width: 844, height: 390 }]) {
  test(`${viewport.width}x${viewport.height}: assembled logo, caption and skip fit the screen`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const intro = page.locator('app-logo-intro');
    await expect.poll(() => intro.evaluate(el => el.getAnimations({ subtree: true }).length)).toBeGreaterThan(12);
    await intro.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = 4200; }));
    for (const selector of ['.logo-plinth', '.intro-signature', '.skip-intro']) {
      const bounds = await intro.locator(selector).boundingBox();
      expect(bounds).toBeTruthy();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.y).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(viewport.width);
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height);
    }
    const caption = await intro.locator('.intro-signature').boundingBox();
    const skip = await intro.locator('.skip-intro').boundingBox();
    expect(caption!.y + caption!.height).toBeLessThan(skip!.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Skip intro' }).click();
    await expect(intro).toHaveCount(0);
  });
}

test('a missing assembly layer exits safely instead of displaying a broken mark', async ({ page }) => {
  await page.route('**/brand/reveal/blue-orbit.webp', route => route.abort());
  await page.goto('/');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await expect(page.locator('.brand-mark img')).toBeVisible();
});

test('missing architectural plates cannot block logo assembly or the skip control', async ({ page }) => {
  await page.route('**/images/intro/**', route => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('button', { name: 'Skip intro' })).toBeVisible();
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
});

test('Escape completes the introduction without trapping the page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-logo-intro')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('app-logo-intro')).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`${colorScheme}: warm curved architectural glass has no expensive live blur`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const intro = page.locator('app-logo-intro');
    await expect(intro.locator('.intro-setting img')).toHaveAttribute('src', `/images/intro/reveal-${colorScheme}.webp`);
    await expect(intro.locator('.intro-veil')).toHaveCSS('backdrop-filter', 'none');
    await expect(intro.locator('.intro-category')).toHaveCount(4);
    await expect(intro.locator('.skip-intro')).toHaveCSS('box-shadow', /rgba\(255, 191, 108, 0\.5\)/);
    await page.getByRole('button', { name: 'Skip intro' }).click();
  });
}

test('reduced transparency keeps readable product plates without live blur', async ({ page }) => {
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.product-glass').first()).toHaveCSS('background-color', 'rgb(18, 35, 50)');
  await expect(page.locator('.intro-veil')).toHaveCSS('backdrop-filter', 'none');
  await page.getByRole('button', { name: 'Skip intro' }).click();
});

test('logo sits directly on the glass without a white disc and has branded tab icons', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.skip-intro')).toHaveAccessibleName('Enter Website — Skip intro');
  const surface = page.locator('app-logo-intro .logo-plinth');
  await expect(surface).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(surface).toHaveCSS('background-image', 'none');
  await expect(surface).toHaveCSS('box-shadow', 'none');
  await expect(page.locator('.plinth-edge, .plinth-reflection')).toHaveCount(0);
  for (const path of ['/favicon.ico', '/brand/favicon-32.png', '/brand/apple-touch-icon.png']) {
    const response = await page.request.get(path);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/image\//);
  }
  await expect(page.locator('link[rel="icon"][sizes="32x32"]')).toHaveAttribute('href', '/brand/favicon-32.png');
  await page.getByRole('button', { name: 'Skip intro' }).click();
});


test('expanding gold aperture reveals the real inert homepage, not a full-scene opacity fade', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const intro = page.locator('app-logo-intro');
  await expect.poll(() => intro.evaluate(el => el.getAnimations({ subtree: true }).length)).toBeGreaterThan(20);
  await intro.evaluate(el => {
    el.getAnimations({ subtree: true }).forEach(animation => {
      animation.pause();
      animation.currentTime = 5200;
      const timing = animation.effect!.getComputedTiming();
      if (Number(timing.endTime) <= 5200) animation.finish();
    });
  });
  await expect(page.locator('.experience')).toHaveClass(/is-revealing/);
  await expect(page.locator('main')).toHaveCSS('visibility', 'visible');
  await expect(page.locator('app-home')).toHaveAttribute('inert', '');
  await expect(intro.locator('.intro-veil')).toHaveCSS('opacity', '1');
  const radius = await intro.locator('.intro-veil').evaluate(el => parseFloat(getComputedStyle(el).getPropertyValue('--portal-radius')));
  expect(radius).toBeGreaterThan(100);
  const edgeRadius = await intro.locator('.portal-edge').evaluate(el => parseFloat(getComputedStyle(el).getPropertyValue('--portal-radius')));
  expect(Math.abs(edgeRadius - radius)).toBeLessThan(1);
  await intro.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => animation.finish()));
  await expect(intro).toHaveCount(0);
  await expect(page.locator('app-home')).not.toHaveAttribute('inert', '');
});
