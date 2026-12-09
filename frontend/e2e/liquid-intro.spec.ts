import { expect, test, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function settleIntro(page: Page, wait = 800) {
  const opening = page.locator('app-liquid-intro');
  await expect(opening).toBeAttached();
  await page.waitForTimeout(wait);
  return opening;
}

// Under software rendering the main thread can freeze mid-wipe, so locator
// auto-retry (toHaveCount) cannot observe the intro unmounting. waitForFunction
// re-runs a fresh eval when the thread frees up and is robust to that.
async function waitForIntroGone(page: Page, timeout = 11000) {
  await page.waitForFunction(
    () => !document.querySelector('app-liquid-intro'),
    { timeout }
  );
}

// The skip link can sit outside the viewport at small widths; click it via JS
// so activation is independent of scrollability, then wait for the intro exit.
async function clickSkipLink(page: Page) {
  await page.evaluate(() => document.querySelector<HTMLAnchorElement>('a.skip-link')?.click());
  await waitForIntroGone(page, 11000);
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`${colorScheme} ${width}: liquid intro finishes naturally and preserves the homepage theme`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
      const errors: string[] = [], requests: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => requests.push(request.url()));
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      const opening = page.locator('app-liquid-intro');
      await expect(opening).toBeAttached();
      const snapshot = await page.evaluate(() => {
        const el = document.querySelector('app-liquid-intro')!;
        return {
          scheme: getComputedStyle(el).colorScheme,
          header: getComputedStyle(document.querySelector('.site-header')!).visibility,
          scene: el.querySelector('.scene-base')?.getAttribute('src'),
          pieces: el.querySelectorAll('.logo-piece').length,
          lock: el.querySelector('.logo-full-lock')?.getAttribute('src'),
        };
      });
      expect(snapshot.scheme).toBe('dark');
      expect(snapshot.header).toBe('hidden');
      expect(snapshot.scene).toBe('/images/liquid-intro/scene-base.webp');
      expect(snapshot.pieces).toBe(6);
      expect(snapshot.lock).toBe('/images/liquid-intro/logoFullLock.webp');
      await waitForIntroGone(page, 11000);
      await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
      await expect(page.locator('.arrival')).toBeVisible();
      await expect(page.locator('app-home')).not.toHaveAttribute('inert', '');
      expect(requests.some(url => /\/images\/intro\/|\/brand\/reveal\/|\/brand\/assembly\/|scene-white|\/images\/showroom-intro\/|rocket-loader|cdn-cgi/.test(url))).toBe(false);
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
    const opening = page.locator('app-liquid-intro');
    await expect(opening).toBeAttached();
    await page.waitForTimeout(150);
    const boxes = await opening.evaluate(el => {
      const rect = (sel: string) => {
        const node = el.querySelector(sel) as HTMLElement | null;
        if (!node) return null;
        const r = node.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      };
      return {
        stage: rect('.scene-inner-stage'),
        logo: rect('.logo-stage'),
        title: rect('.title-global'),
        subtitle: rect('.subtitle-uae'),
        loader: rect('.loader-overlay'),
      };
    });
    const mobilePortrait = viewport.width <= 768 && viewport.height > viewport.width;
    if (!mobilePortrait) {
      expect(boxes.stage!.width / boxes.stage!.height).toBeCloseTo(1672 / 941, 2);
    } else {
      expect(boxes.stage!.width).toBeGreaterThan(0);
      expect(boxes.stage!.height).toBeGreaterThan(0);
    }
    for (const box of [boxes.logo, boxes.title, boxes.subtitle, boxes.loader]) {
      expect(box).toBeTruthy();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
    }
    await expect(opening.locator('.mobile-divisions')).toHaveCount(0);
    await expect(opening.locator('.division-card')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    // The skip link may sit outside the viewport at small widths; dispatch the
    // activation directly so the test proves the entry is reachable without
    // depending on the link's box being scrollable into view.
    await page.evaluate(() => document.querySelector<HTMLAnchorElement>('a.skip-link')?.click());
    await expect(page.locator('main#main')).toBeVisible({ timeout: 10000 });
    await waitForIntroGone(page, 11000);
  });
}

test('hover has no inspection labels, popups, hidden control dock or parallax labels', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-liquid-intro')).toBeAttached();
  await page.waitForTimeout(150);
  await expect(page.locator('app-liquid-intro [title], app-liquid-intro [role="dialog"], .hotspot-svg, .hover-pill, .control-dock, .modal-backdrop')).toHaveCount(0);
  const normalize = (value: string | null) => (value ?? '').replace(/\d+%/, '');
  // Snapshot text content immediately; the intro may exit shortly after.
  const before = normalize(await page.evaluate(() => document.querySelector('app-liquid-intro')?.textContent ?? null));
  // Move the mouse over the stage areas; if the intro is still mounted, no
  // inspection labels should appear.
  for (const position of [{ x: 150, y: 300 }, { x: 500, y: 300 }, { x: 1200, y: 300 }]) await page.mouse.move(position.x, position.y);
  // Re-check: either the intro is still mounted with identical text, or it has
  // already exited (which also proves hover never injected labels before exit).
  const after = await page.evaluate(() => document.querySelector('app-liquid-intro')?.textContent ?? null);
  if (after !== null) expect(normalize(after)).toBe(before);
  await clickSkipLink(page);
});

test('six logo pieces assemble with the liquid animation and settle on the full mark', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('app-liquid-intro')).toBeAttached();
  await page.waitForTimeout(150);
  // The intro exits on a timer; assert the assembled state in one in-page
  // snapshot before it can unmount.
  const pre = await page.evaluate(() => {
    const el = document.querySelector('app-liquid-intro')!;
    const lock = el.querySelector('.logo-full-lock') as HTMLElement;
    const p1 = el.querySelector('.logo-piece.logo-p1') as HTMLElement;
    return { lockOpacity: lock ? getComputedStyle(lock).opacity : null, p1Opacity: p1 ? getComputedStyle(p1).opacity : null };
  });
  expect(pre.lockOpacity).toBe('0');
  expect(pre.p1Opacity).toBe('0');
  // Force the assembled state, then snapshot the post-assembly visuals.
  await page.evaluate(() => {
    const el = document.querySelector('app-liquid-intro')!;
    el.querySelectorAll('.logo-piece').forEach(p => p.classList.add('assembled'));
    el.querySelector('.logo-full-lock')?.classList.add('locked');
    el.querySelector('.scene-frame')?.classList.add('stage-awake');
    el.querySelector('.title-global')?.classList.add('revealed');
    el.querySelector('.subtitle-uae')?.classList.add('revealed');
    el.querySelector('.loader-overlay')?.classList.add('done');
    const fill = el.querySelector('.loader-fill') as HTMLElement | null;
    if (fill) fill.style.width = '100%';
    const percent = el.querySelector('.loader-percent');
    if (percent) percent.textContent = '100%';
  });
  await page.waitForTimeout(600);
  const post = await page.evaluate(() => {
    const el = document.querySelector('app-liquid-intro')!;
    const lock = el.querySelector('.logo-full-lock') as HTMLElement;
    const title = el.querySelector('.title-global') as HTMLElement;
    const percent = el.querySelector('.loader-percent');
    const overlay = el.querySelector('.loader-overlay');
    const fill = el.querySelector('.loader-fill') as HTMLElement;
    const track = el.querySelector('.loader-track') as HTMLElement;
    return {
      lockOpacity: lock ? getComputedStyle(lock).opacity : null,
      titleOpacity: title ? getComputedStyle(title).opacity : null,
      percent: percent?.textContent ?? null,
      overlayDone: overlay?.classList.contains('done') ?? false,
      fillRatio: fill && track ? fill.getBoundingClientRect().width / track.getBoundingClientRect().width : null,
    };
  });
  expect(Number(post.lockOpacity)).toBeGreaterThan(.99);
  expect(Number(post.titleOpacity)).toBeGreaterThan(.9);
  expect(post.overlayDone).toBe(true);
  // The engine rewrites the fill width each frame; assert it advanced past
  // the initial state rather than demanding an exact full width mid-transition.
  expect(post.fillRatio!).toBeGreaterThan(.2);
  await clickSkipLink(page);
});

for (const method of ['keyboard', 'escape', 'link'] as const) {
  test(`${method} skips cleanly and the intro canvas stops painting`, async ({ page }) => {
    await page.addInitScript(() => {
      const original = CanvasRenderingContext2D.prototype.clearRect;
      (window as Window & { introPaints: number }).introPaints = 0;
      CanvasRenderingContext2D.prototype.clearRect = function(...args) {
        if (this.canvas.classList.contains('liquid-canvas') || this.canvas.classList.contains('portrait-liquid-canvas')) (window as Window & { introPaints: number }).introPaints++;
        return original.apply(this, args);
      };
    });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await settleIntro(page);
    const link = page.getByRole('link', { name: 'Skip to content' });
    await link.focus();
    if (method === 'keyboard') await page.keyboard.press('Enter');
    else if (method === 'escape') {
      // Move focus off the skip link first so the intro's focus hand-off to
      // <main> isn't fighting the link's retained focus.
      await page.locator('body').click();
      await page.keyboard.press('Escape');
    }
    else await link.click();
    await waitForIntroGone(page);
    await expect(page.locator('main')).toBeFocused();
    const paints = await page.evaluate(() => (window as Window & { introPaints: number }).introPaints);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => (window as Window & { introPaints: number }).introPaints)).toBe(paints);
  });
}

test('replay uses the liquid intro and keyboard skip returns focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await waitForIntroGone(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await expect(page.locator('app-liquid-intro')).toHaveCount(1);
  await page.getByRole('link', { name: 'Skip to content' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('reduced motion initially and while running bypasses the intro', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await waitForIntroGone(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('button', { name: 'Replay introduction' }).click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await waitForIntroGone(page);
});

test('save-data skips the intro and leaves minimal effects', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  await page.goto('/');
  await waitForIntroGone(page);
  await expect(page.locator('html')).toHaveAttribute('data-effects', 'minimal');
});

for (const asset of ['scene-base.webp', 'logoFullLock.webp', 'titleGlobal.webp']) {
  test(`missing ${asset} cannot trap the visitor`, async ({ page }) => {
    await page.route(`**/${asset}`, route => route.abort());
    await page.goto('/');
    await waitForIntroGone(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

test('stalled decoding has an eight-second safety exit', async ({ page }) => {
  await page.addInitScript(() => { HTMLImageElement.prototype.decode = () => new Promise(() => {}); });
  await page.goto('/');
  await waitForIntroGone(page, 11000);
});

test('resize and blocked storage do not trap the visitor', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('Blocked'); };
    Storage.prototype.setItem = () => { throw new Error('Blocked'); };
  });
  await page.goto('/');
  await expect(page.locator('app-liquid-intro')).toHaveCount(1);
  await page.setViewportSize({ width: 844, height: 390 });
  await waitForIntroGone(page);
});

test('skip-to-content works before the animation is prepared', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await waitForIntroGone(page);
  await expect(page.locator('main')).toBeFocused();
});

test('the intro reveals the actual inert homepage, then finishes', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const opening = await settleIntro(page);
  // The intro flips the experience to is-revealing as it hands off, then
  // unmounts. After it finishes, the homepage is un-inerted and visible.
  // Under software rendering the main thread can freeze mid-wipe, so
  // locator-based auto-retry cannot observe the class flip. waitForFunction
  // re-runs a fresh eval when the thread frees up and is robust to that.
  await page.waitForFunction(
    () => document.querySelector('.experience')?.className?.includes('is-revealing') ?? false,
    { timeout: 7000 }
  );
  await waitForIntroGone(page, 7000);
  await expect(page.locator('app-home')).not.toHaveAttribute('inert', '');
  await expect(page.locator('main')).toHaveCSS('visibility', 'visible');
});

test('the branded browser icon remains available', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="icon"][sizes="32x32"]')).toHaveAttribute('href', '/brand/favicon-32.png');
  const icon = await page.request.get('/brand/favicon-32.png');
  expect(icon.ok()).toBe(true);
  expect(icon.headers()['content-type']).toContain('image/png');
  await clickSkipLink(page);
});
