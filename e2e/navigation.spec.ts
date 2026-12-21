
import { expect, test } from '@playwright/test';

test('navigates between About and Characters', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'About' }).click();

  await expect(page).toHaveURL(/\/about$/u);
  await expect(page.getByRole('heading', { name: /about/i })).toBeVisible();

  await expect(page.getByRole('link', { name: /RS School/i })).toBeVisible();

  await page.getByRole('link', { name: 'Explore characters' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
});

test('shows 404 page and navigates back to characters', async ({ page }) => {
  await page.goto('/this-page-does-not-exist');

  await expect(
    page.getByRole('heading', { name: /404|not found/i }),
  ).toBeVisible();

  await page.getByRole('link', { name: 'Back to characters' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
});
