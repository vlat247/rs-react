
import { expect, test } from '@playwright/test';

test('paginates characters and updates the URL', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(
    page.getByRole('heading', { name: 'Rick & Morty Characters' }),
  ).toBeVisible();
  await expect(page.getByText(/Page 1 of \d+/u)).toBeVisible();

  await page.getByRole('link', { name: 'Next' }).click();

  await expect(page).toHaveURL(/\/characters\?page=2/u);
  await expect(page.getByText(/Page 2 of \d+/u)).toBeVisible();

  await page.getByRole('link', { name: 'Previous' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(page.getByText(/Page 1 of \d+/u)).toBeVisible();
});
