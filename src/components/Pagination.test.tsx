import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderAt, jsonResponse, mockCharacter } from '../test-utils';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Pagination', () => {
  it('renders nothing when totalPages is 0', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      }),
    );

    renderAt('/characters?page=1');

    expect(await screen.findByText('No characters found.')).toBeInTheDocument();

    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('disables Previous on page 1 and Next on the last page', async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, 'fetch').mockImplementation(async () =>
      jsonResponse({
        info: { count: 60, pages: 3, next: 'next', prev: 'prev' },
        results: [mockCharacter],
      }),
    );

    const { router } = renderAt('/characters?page=1');

    expect(await screen.findByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();

    expect(screen.getByText('Previous')).toHaveAttribute('aria-disabled', 'true');

    await user.click(screen.getByRole('link', { name: 'Next' }));

    expect(await screen.findByText('Page 2 of 3')).toBeInTheDocument();

    expect(router.state.location.search).toEqual({ page: 2 });

    await user.click(screen.getByRole('link', { name: 'Next' }));

    expect(await screen.findByText('Page 3 of 3')).toBeInTheDocument();

    expect(router.state.location.search).toEqual({ page: 3 });

    expect(screen.getByText('Next')).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('link', { name: 'Previous' })).toBeInTheDocument();
  });
  it('preserves the search query in Previous/Next links', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 60, pages: 3, next: 'next', prev: 'prev' },
        results: [mockCharacter],
      }),
    );

    renderAt('/characters?page=2&search=rick');

    expect(await screen.findByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Previous' })).toHaveAttribute(
      'href',
      '/characters?page=1&search=rick',
    );

    expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute(
      'href',
      '/characters?page=3&search=rick',
    );
  });
});
