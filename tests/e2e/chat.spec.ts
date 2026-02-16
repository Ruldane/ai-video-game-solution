import { test, expect } from '@playwright/test';

test.describe('Chat interaction', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
    // Mock the /api/chat endpoint to return a predictable SSE response
    await page.route('**/api/chat', async (route) => {
      const body = 'Here are some tips for the game!';
      await route.fulfill({
        status: 200,
        contentType: 'text/event-stream',
        body,
      });
    });
  });

  test('typing and sending a message shows user message in chat', async ({ page }) => {
    await page.goto('/g/default');
    const input = page.getByRole('textbox', { name: /Ask for tips/ });
    await input.fill('What are some tips?');
    await page.getByRole('button', { name: 'Send message' }).click();

    // User message should appear in the log
    const log = page.getByRole('log');
    await expect(log).toContainText('What are some tips?');
  });

  test('AI response area appears after sending', async ({ page }) => {
    await page.goto('/g/default');
    const input = page.getByRole('textbox', { name: /Ask for tips/ });
    await input.fill('Hello');
    await page.getByRole('button', { name: 'Send message' }).click();
    await page.waitForTimeout(1000);

    const log = page.getByRole('log');
    await expect(log).toContainText('Here are some tips');
  });

  test('mode selector buttons change active state', async ({ page }) => {
    await page.goto('/g/default');
    const buildBtn = page.getByRole('button', { name: 'Build Optimizer' });
    await buildBtn.click();
    await expect(buildBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('chat input placeholder changes when switching modes', async ({ page }) => {
    await page.goto('/g/default');
    await expect(page.getByRole('textbox')).toHaveAttribute('placeholder', 'Ask for tips...');

    await page.getByRole('button', { name: 'Build Optimizer' }).click();
    await expect(page.getByRole('textbox')).toHaveAttribute('placeholder', 'Describe your build...');

    await page.getByRole('button', { name: 'Walkthrough' }).click();
    await expect(page.getByRole('textbox')).toHaveAttribute('placeholder', 'Where are you stuck?');
  });

  test('messages persist in localStorage after reload', async ({ context }) => {
    // Use a fresh page without addInitScript to test persistence
    const page = await context.newPage();
    await page.route('**/api/chat', async (route) => {
      await route.fulfill({ status: 200, contentType: 'text/event-stream', body: 'Response to test' });
    });
    await page.goto('/g/default');
    await page.evaluate(() => localStorage.clear());
    await page.waitForTimeout(500);

    const input = page.getByRole('textbox');
    await input.fill('Test persistence');
    await page.getByRole('button', { name: 'Send message' }).click();
    await page.waitForTimeout(1000);

    // Re-mock for after reload
    await page.route('**/api/chat', async (route) => {
      await route.fulfill({ status: 200, contentType: 'text/event-stream', body: 'ok' });
    });
    await page.reload();
    await page.waitForTimeout(1000);

    const log = page.getByRole('log');
    await expect(log).toContainText('Test persistence');
    await page.close();
  });
});
