import { test, expect } from '@playwright/test';

const baseUrl =
  process.env.QA_PLAYGROUND_URL || 'https://qaplayground.dev';

test('QA Playground homepage loads successfully', async ({ page }) => {
  await page.goto(baseUrl);

  await expect(page).toHaveTitle(
    /Playground for the QA automation engineers/i
  );
})