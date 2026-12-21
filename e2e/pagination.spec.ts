import { expect, test } from '@playwright/test';

test('paginates characters and updates the URL', async ({ page }) => {
  const mockCharacters = {
    info: {
      count: 60,
      pages: 3,
      next: 'https://rickandmortyapi.com/api/character?page=2',
      prev: null,
    },
    results: [
      {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        origin: { name: 'Earth', url: '' },
        location: { name: 'Earth', url: '' },
        image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
        episode: [],
        url: '',
        created: '',
      },
    ],
  };

  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const pageNumber = Number(url.searchParams.get('page') ?? 1);

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ...mockCharacters,
        info: {
          ...mockCharacters.info,
          next: pageNumber < 3 ? 'next' : null,
          prev: pageNumber > 1 ? 'prev' : null,
        },
      }),
    });
  });
  await page.goto('/');

  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(page.getByRole('heading', { name: 'Rick & Morty Characters' })).toBeVisible();
  await expect(page.getByText(/Page 1 of \d+/u)).toBeVisible();

  await page.getByRole('link', { name: 'Next' }).click();

  await expect(page).toHaveURL(/\/characters\?page=2/u);
  await expect(page.getByText(/Page 2 of \d+/u)).toBeVisible();

  await page.getByRole('link', { name: 'Previous' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(page.getByText(/Page 1 of \d+/u)).toBeVisible();
});
