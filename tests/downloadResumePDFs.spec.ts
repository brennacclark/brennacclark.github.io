import { test, expect } from '@playwright/test';

test('resume PDFs download with the expected filenames', async ({ page }) => {
  await page.goto('/');

  // Go to Contact section
  await page.getByText('Contact', { exact: true }).click();

  // Software Developer (SD) resume is selected by default
  const sdDownloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download resume PDF' }).click();
  const sdDownload = await sdDownloadPromise;
  expect(sdDownload.suggestedFilename()).toBe('BrennaClark_SD_Resume_2023.pdf');

  // Switch to the UX Designer resume
  await page.getByRole('button', { name: 'UX Designer' }).click();
  const uxDownloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download resume PDF' }).click();
  const uxDownload = await uxDownloadPromise;
  expect(uxDownload.suggestedFilename()).toBe('BrennaClark_UX_Resume_2023.pdf');
});
