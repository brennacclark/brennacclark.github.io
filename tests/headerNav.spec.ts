import { test, expect } from '@playwright/test';

const sections = ['About', 'Projects', 'Contact'];

test('header links are real links that point at their sections', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('.site-header');

  await expect(nav.getByRole('link', { name: 'Brenna Clark' })).toHaveAttribute('href', '#home');
  for (const name of sections) {
    const link = nav.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', `#${name.toLowerCase()}`);
    await expect(page.locator(`#${name.toLowerCase()}`)).toHaveCount(1);
  }
});

test('Tab reaches the header links and Enter scrolls to the section', async ({ page, browserName }) => {
  // Safari only tabs to links when the visitor turns that on, so WebKit
  // skips the Tab part of this check.
  test.skip(browserName === 'webkit', 'WebKit does not Tab to links by default');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const nav = page.locator('.site-header');
  const reached: string[] = [];
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab');
    const text = await page.evaluate(() =>
      document.activeElement?.closest('.site-header') ? document.activeElement.textContent?.trim() : null,
    );
    if (text) reached.push(text);
  }
  expect(reached).toEqual(expect.arrayContaining(['Brenna Clark', ...sections]));

  await nav.getByRole('link', { name: 'Contact' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Contact Me' })).toBeInViewport();
});
