import { test, expect } from '@playwright/test';

test.describe('Theme switching', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
  });

  test('default theme CSS variables are set on landing page', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(500);
    const bg = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-background').trim()
    );
    expect(bg.toLowerCase()).toBe('#0a0a1a');
  });

  test('game selector opens with Ctrl+K and switching changes theme', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog', { name: 'Game selector' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Search games...' }).fill('dark souls');
    await page.getByRole('button', { name: /Dark Souls/ }).click();
    await page.waitForTimeout(500);

    const accent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim()
    );
    expect(accent.toLowerCase()).toBe('#e94560');
  });

  test('particle canvas element exists', async ({ page }) => {
    await page.goto('/');
    const canvas = page.locator('canvas');
    await expect(canvas).toBeAttached();
  });

  test('navigating to /g/dark-souls auto-applies theme', async ({ page }) => {
    await page.goto('/g/dark-souls');
    // Wait for useEffect to fire setTheme
    await page.waitForTimeout(1000);
    const accent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim()
    );
    expect(accent.toLowerCase()).toBe('#e94560');
  });

  test('theme persists after page reload via localStorage', async ({ context }) => {
    // Use a fresh page without addInitScript to test persistence
    const page = await context.newPage();
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForTimeout(500);

    await page.keyboard.press('Control+k');
    await page.getByRole('textbox', { name: 'Search games...' }).fill('zelda');
    await page.getByRole('button', { name: /Legend of Zelda/ }).click();
    await page.waitForTimeout(500);

    await page.reload();
    await page.waitForTimeout(1000);

    const accent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim()
    );
    expect(accent.toLowerCase()).toBe('#4caf50');
    await page.close();
  });
});
