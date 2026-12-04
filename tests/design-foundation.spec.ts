import { test, expect } from '@playwright/test';

const theme = (page: import('@playwright/test').Page) => page.locator('html');

test('system themes, responsive layout, contrast and screenshots', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(theme(page)).toHaveAttribute('data-theme', colorScheme);
    await expect(page.locator('#theme')).toHaveAttribute('aria-label', colorScheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const columns = await page.locator('.hero').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(info.project.name === 'desktop' ? 2 : 1);
    const ratios = await page.evaluate(() => {
      const luminance = (color: string) => {
        const rgb = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(v => {
          const s = v / 255;
          return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        });
        return rgb[0]! * 0.2126 + rgb[1]! * 0.7152 + rgb[2]! * 0.0722;
      };
      const ratio = (a: string, b: string) => {
        const x = luminance(a), y = luminance(b);
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      };
      const body = getComputedStyle(document.body);
      const muted = getComputedStyle(document.querySelector('.muted')!);
      const panel = getComputedStyle(document.querySelector('.portrait-placeholder')!);
      const button = getComputedStyle(document.querySelector('.button-primary')!);
      const link = getComputedStyle(document.querySelector('.hero-links a[href="#contact"]')!);
      return [ratio(body.color, body.backgroundColor), ratio(muted.color, body.backgroundColor),
        ratio(muted.color, panel.backgroundColor), ratio(button.color, button.backgroundColor), ratio(link.color, body.backgroundColor)];
    });
    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
    await page.screenshot({ path: `test-results/screenshots/${info.project.name}-${colorScheme}.png`, fullPage: true });
  }
  expect(errors).toEqual([]);
});

test('device changes are followed until a click; choice persists and overrides system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
  expect(await page.evaluate(() => localStorage.getItem('portfolio-theme'))).toBe('light');
  await page.reload();
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.reload();
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
});

test('preferences synchronize between tabs', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const other = await context.newPage();
  await other.goto('/');
  await page.locator('#theme').click();
  await expect(other.locator('#theme')).toHaveAttribute('aria-label', 'Switch to light theme');
  await page.locator('#theme').click();
  await expect(other.locator('#theme')).toHaveAttribute('aria-label', 'Switch to dark theme');
});

test('blocked storage still allows switching', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
  });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.locator('#theme').click();
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await page.locator('#theme').click();
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
});

test('invalid saved preference falls back to system', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'invalid'));
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('#theme')).toHaveAttribute('aria-label', 'Switch to light theme');
});

test('keyboard focus, skip link and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.locator('#theme').focus();
  expect(await page.locator('#theme').evaluate(el => getComputedStyle(el).outlineWidth)).toBe('3px');
  await page.keyboard.press('Enter');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await page.keyboard.press('Space');
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
  for (const selector of ['.theme-icon', '.sun-disc', '.moon-cutout', '.sun-rays', '.work-arrow']) {
    expect(await page.locator(selector).evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
  }
  expect(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior)).toBe('auto');
  await page.getByRole('link', { name: 'View work' }).hover();
  await expect(page.locator('.work-arrow')).toHaveCSS('transform', 'none');
});

test('no JavaScript still renders system dark theme and hides inactive control', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark', viewport: { width: 375, height: 812 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4322');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#theme')).toBeHidden();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(17, 17, 19)');
  await context.close();
});

test('narrow viewport and enlarged text reflow without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test('theme icon transforms smoothly and stays within its target', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Switch to dark theme' });
  const before = (await button.boundingBox())!;
  expect(before.width).toBeGreaterThanOrEqual(44);
  expect(before.height).toBeGreaterThanOrEqual(44);
  await button.click();
  await expect(page.locator('.sun-rays')).toHaveCSS('opacity', '0');
  await expect(page.locator('.sun-disc')).toHaveCSS('transform', 'matrix(1.6, 0, 0, 1.6, 0, 0)');
  expect(await page.locator('.theme-icon').evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0.24s');
  expect(await page.locator('#theme').boundingBox()).toEqual(before);
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('.sun-rays')).toHaveCSS('opacity', '1');
  await expect(page.locator('.sun-disc')).toHaveCSS('transform', 'none');
});

test('View work arrow moves 3px on hover and scrolls to Projects', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const cta = page.getByRole('link', { name: 'View work', exact: true });
  await expect(cta.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  expect(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior)).toBe('smooth');
  if (info.project.name === 'desktop') {
    await cta.hover();
    await expect(page.locator('.work-arrow')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 3)');
  }
  await cta.click();
  await expect(page).toHaveURL(/#projects$/);
  await expect.poll(async () => {
    const heading = (await page.getByRole('heading', { name: 'Projects', exact: true }).boundingBox())!;
    const header = (await page.locator('.site-header').boundingBox())!;
    return heading.y >= header.height && heading.y < header.height + 160;
  }).toBe(true);
});
