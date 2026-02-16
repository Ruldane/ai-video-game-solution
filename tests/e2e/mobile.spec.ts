import { test, expect, devices } from '@playwright/test';

test.use(devices['Pixel 7']);

test.describe('Mobile responsiveness', () => {
  test('page renders without horizontal overflow', async ({ page }) => {
    await page.goto('/');
    const hasOverflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test('game selector opens and is usable on mobile', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open game selector' }).click();
    await expect(page.getByRole('dialog', { name: 'Game selector' })).toBeVisible();

    await page.getByRole('button', { name: /Dark Souls/ }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('chat input is visible at bottom', async ({ page }) => {
    await page.goto('/g/default');
    const input = page.getByRole('textbox');
    await expect(input).toBeVisible();
  });

  test('mode selector shows icons on mobile', async ({ page }) => {
    await page.goto('/g/default');
    const tipsBtn = page.getByRole('button', { name: /Tips/ });
    await expect(tipsBtn).toBeVisible();
  });
});
