
import { expect, test } from '@playwright/test';

test('opens and closes character details beside the list', async ({ page }) => {
  await page.goto('/characters?page=1');

  const detail = page.getByRole('complementary');
  const heading = page.getByRole('heading', {
    name: 'Rick & Morty Characters',
  });

  await expect(heading).toBeVisible();
  await expect(detail).toBeHidden();

  await page.getByRole('list').getByRole('link').first().click();

  await expect(page).toHaveURL(/\/characters\/\d+\?page=1/u);
  await expect(detail).toBeVisible();
  await expect(heading).toBeVisible();

  await page.getByRole('link', { name: 'Close' }).click();

  await expect(detail).toBeHidden();
  await expect(page).toHaveURL(/\/characters\?page=1/u);
});
