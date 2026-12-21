
import { expect, test } from '@playwright/test';

test('searches characters and resets pagination', async ({ page }) => {
  await page.goto('/characters?page=2');

  await expect(page.getByText(/Page 2 of \d+/u)).toBeVisible();

  await page.getByLabel('Search characters').fill('rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(
    /\/characters\?page=1&search=rick/u,
  );

  await expect(page.getByText(/Page 1 of \d+/u)).toBeVisible();
  await expect(
    page.getByRole('link', { name: /rick sanchez/i }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Clear' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
});
