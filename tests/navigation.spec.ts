import { test, expect } from '@playwright/test';

test('anchors clear the sticky header in both themes', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const name of ['Projects', 'Experience', 'Writing', 'Contact']) {
      if (info.project.name === 'mobile') await page.getByRole('button', { name: 'Menu' }).click();
      await nav.getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`));
      const heading = page.getByRole('heading', { name, exact: true });
      await expect(heading).toBeInViewport();
      await expect.poll(async () => {
        const box = await heading.boundingBox();
        const header = await page.locator('.site-header').boundingBox();
        return box!.y >= header!.y + header!.height;
      }).toBe(true);
      expect((await page.locator('.site-header').boundingBox())!.y).toBe(0);
      if (info.project.name === 'mobile') await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
    }
  }
});

test('mobile menu keyboard behavior and resize reset', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'Mobile disclosure behavior');
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await menu.click();
    await page.screenshot({ path: `test-results/screenshots/mobile-menu-${colorScheme}.png`, scale: 'css' });
    await page.keyboard.press('Escape');
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(menu).toBeHidden();
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Writing' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 664 });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('desktop hero is compact and exposes Projects', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Desktop hero sizing');
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 1280, height: 720 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const hero = (await page.locator('.hero').boundingBox())!;
    expect(hero.height / viewport.height).toBeGreaterThanOrEqual(0.65);
    expect(hero.height / viewport.height).toBeLessThanOrEqual(0.75);
    await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeInViewport();
  }
});

test('navigation works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4322');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
  const contact = page.getByRole('navigation').getByRole('link', { name: 'Contact', exact: true });
  await expect(contact).toBeVisible();
  await contact.click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByRole('heading', { name: 'Contact', exact: true })).toBeInViewport();
  await context.close();
});

test('direct anchors and active section indication', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#experience');
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeInViewport();
  await expect(page.locator('.nav-links a[href="#experience"]')).toHaveAttribute('aria-current', 'location');
  await page.locator('#introduction').scrollIntoViewIfNeeded();
  await expect(page.locator('.nav-links a[aria-current]')).toHaveCount(0);
});
