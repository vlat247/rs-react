import { describe, expect, it } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderAt } from './test-utils';

describe('App', () => {
  it('redirects / to /characters?page=1', async () => {
    const { router } = renderAt('/');

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/characters');
      expect(router.state.location.search).toEqual({ page: 1 });
    });

    expect(
      await screen.findByRole('heading', {
        name: 'Rick & Morty Characters',
      }),
    ).toBeInTheDocument();
  });

  it('navigates to /about from the shared header nav', async () => {
    const user = userEvent.setup();
    const { router } = renderAt('/characters?page=1');

    await screen.findByRole('heading', {
      name: 'Rick & Morty Characters',
    });

    await user.click(screen.getByRole('link', { name: 'About' }));

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/about');
    });

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });

  it('renders the 404 page for an unknown route and links back to characters', async () => {
    renderAt('/this-route-does-not-exist');

    expect(
      await screen.findByRole('heading', {
        name: '404 - Page Not Found',
      }),
    ).toBeInTheDocument();

    const backLink = screen.getByRole('link', {
      name: 'Back to characters',
    });

    expect(backLink).toHaveAttribute('href', '/characters?page=1');
  });
});
