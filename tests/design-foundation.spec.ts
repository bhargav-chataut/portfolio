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
    await expect(page.getByLabel('Appearance')).toHaveValue('system');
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

test('manual selection persists, overrides system and can return to system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByLabel('Appearance').selectOption('dark');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.getByLabel('Appearance')).toHaveValue('dark');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await page.getByLabel('Appearance').selectOption('light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
  await page.getByLabel('Appearance').selectOption('system');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => localStorage.getItem('portfolio-theme'))).toBeNull();
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
});

test('preferences synchronize between tabs', async ({ page, context }) => {
  await page.goto('/');
  const other = await context.newPage();
  await other.goto('/');
  await page.getByLabel('Appearance').selectOption('dark');
  await expect(other.getByLabel('Appearance')).toHaveValue('dark');
  await page.getByLabel('Appearance').selectOption('system');
  await expect(other.getByLabel('Appearance')).toHaveValue('system');
});

test('blocked storage still allows switching', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
  });
  await page.goto('/');
  await page.getByLabel('Appearance').selectOption('dark');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await page.getByLabel('Appearance').selectOption('light');
  await expect(theme(page)).toHaveAttribute('data-theme', 'light');
});

test('invalid saved preference falls back to system', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'invalid'));
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(theme(page)).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByLabel('Appearance')).toHaveValue('system');
});

test('keyboard focus, skip link and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.getByLabel('Appearance').focus();
  expect(await page.getByLabel('Appearance').evaluate(el => getComputedStyle(el).outlineWidth)).toBe('3px');
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByLabel('Appearance')).toHaveValue('light');
  expect(await page.locator('.button').first().evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
});

test('no JavaScript still renders system dark theme and hides inactive control', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark', viewport: { width: 375, height: 812 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4322');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByLabel('Appearance')).toBeHidden();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(17, 17, 19)');
  await context.close();
});

test('narrow viewport and enlarged text reflow without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});
