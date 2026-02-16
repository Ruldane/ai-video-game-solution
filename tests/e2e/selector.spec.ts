import { test, expect } from '@playwright/test';

test.describe('Game selector', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
  });

  test('Ctrl+K opens game selector modal', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog', { name: 'Game selector' })).toBeVisible();
  });

  test('typing filters game results', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await page.getByRole('textbox', { name: 'Search games...' }).fill('minecraft');

    const buttons = page.getByRole('dialog').getByRole('button').filter({ hasText: /Minecraft/ });
    await expect(buttons).toHaveCount(1);
  });

  test('clicking a game closes modal and changes theme', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await page.getByRole('button', { name: /Hades/ }).click();

    await expect(page.getByRole('dialog')).not.toBeVisible();
    const accent = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim()
    );
    expect(accent.toLowerCase()).toBe('#ff5722');
  });

  test('Escape closes modal', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('arrow keys navigate and Enter selects', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    await page.getByRole('textbox', { name: 'Search games...' }).fill('zelda');
    await page.waitForTimeout(300);

    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await expect(page.getByRole('dialog')).not.toBeVisible();
  });
});
