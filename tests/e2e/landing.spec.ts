import { test, expect } from '@playwright/test';

test.describe('Landing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
  });

  test('Hero section is visible with tagline', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2500); // Wait for typewriter animation
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Your AI Gaming Companion');
  });

  test('GameCarousel renders game cards', async ({ page }) => {
    await page.goto('/');
    // Scroll to carousel to trigger animation
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);
    await expect(page.getByText('Dark Souls', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Popular Games')).toBeVisible();
  });

  test('FeatureCards renders 3 cards', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(500);
    await expect(page.getByText('Tips & Advice')).toBeVisible();
    await expect(page.getByText('Build Optimizer')).toBeVisible();
    await expect(page.getByText('Walkthrough Mode')).toBeVisible();
  });

  test('CTA button navigates to chat page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Start Chatting' }).click();
    await expect(page).toHaveURL('/g/default');
  });

  test('responsive layout at 375px has no horizontal scroll', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const hasHorizontalScroll = await page.evaluate(() =>
      document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalScroll).toBe(false);
  });
});
