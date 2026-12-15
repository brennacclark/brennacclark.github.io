import { test, expect } from '@playwright/test';

test('timeline filters stops by kind', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const filters = page.getByRole('group', { name: 'Filter the timeline' });
  const stops = page.locator('.journey > li');

  await expect(filters.getByRole('button', { name: 'Everything' })).toHaveAttribute('aria-pressed', 'true');
  await expect(stops).toHaveCount(14);

  await filters.getByRole('button', { name: 'Education' }).click();
  await expect(filters.getByRole('button', { name: 'Education' })).toHaveAttribute('aria-pressed', 'true');
  await expect(filters.getByRole('button', { name: 'Everything' })).toHaveAttribute('aria-pressed', 'false');
  await expect(stops).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Google UX Design Certificate' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Software Engineer', exact: true })).toHaveCount(0);
  await expect(page.locator('.journey').getByText('FusionIQ')).toHaveCount(0);
  await expect(page.getByText('Showing 2 stops')).toBeAttached();

  await filters.getByRole('button', { name: 'Awards' }).click();
  await expect(stops).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Outstanding Technical Achievement Award' })).toBeVisible();

  await filters.getByRole('button', { name: 'Everything' }).click();
  await expect(stops).toHaveCount(14);
  await expect(page.getByRole('heading', { name: "What's next" })).toBeVisible();
});

test('"What\'s next" button scrolls to the contact section', async ({ page }) => {
  await page.goto('/');
  const whatsNext = page.locator('.journey__stop--end');
  await whatsNext.scrollIntoViewIfNeeded();
  await whatsNext.getByRole('button', { name: 'Get in touch' }).click();
  await expect(page.getByRole('heading', { name: 'Contact Me' })).toBeInViewport();
});
