import { test, expect } from '@playwright/test';

test('resume PDF downloads with the expected filename', async ({ page }) => {
  await page.goto('/');

  // Go to Contact section
  await page.getByRole('navigation').getByText('Contact', { exact: true }).click();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download resume PDF' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('BrennaClark_Resume_2026.pdf');
});
