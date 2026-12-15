import { test, expect } from '@playwright/test';

test('resume PDF downloads with the expected filename', async ({ page }) => {
  await page.goto('/');

  // Click the link directly (Playwright scrolls it into view). Going through
  // the nav first started a smooth scroll that could move the page mid-click,
  // so the click sometimes landed on "View resume" instead.
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download resume' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('BrennaClark_Resume_2026.pdf');
});
