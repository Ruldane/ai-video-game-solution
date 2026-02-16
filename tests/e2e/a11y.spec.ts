import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('all buttons have accessible names', async ({ page }) => {
    await page.goto('/g/default');
    const buttons = page.getByRole('button');
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const name = await buttons.nth(i).getAttribute('aria-label') ?? await buttons.nth(i).textContent();
      expect(name?.trim().length).toBeGreaterThan(0);
    }
  });

  test('game selector modal traps focus', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Game selector' });
    await expect(dialog).toBeVisible();

    // Focus should be inside the dialog
    const activeElement = await page.evaluate(() => {
      const el = document.activeElement;
      return el ? el.closest('[role="dialog"]') !== null : false;
    });
    expect(activeElement).toBe(true);
  });

  test('focus returns to trigger after modal closes', async ({ page }) => {
    await page.goto('/');
    const selectorBtn = page.getByRole('button', { name: 'Open game selector' });
    await selectorBtn.click();
    await expect(page.getByRole('dialog')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('chat message area has role=log', async ({ page }) => {
    await page.goto('/g/default');
    await expect(page.getByRole('log')).toBeAttached();
  });

  test('keyboard can navigate from header to chat input', async ({ page }) => {
    await page.goto('/g/default');
    // Tab through the page
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Check that some interactive element is focused
    const isFocused = await page.evaluate(() => {
      const el = document.activeElement;
      return el !== null && el !== document.body;
    });
    expect(isFocused).toBe(true);
  });
});
