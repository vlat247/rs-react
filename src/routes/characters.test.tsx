import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderAt, jsonResponse, mockCharacter } from '../test-utils';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Characters route', () => {
  it('normalizes missing or invalid page param to page 1 and renders loaded characters', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [mockCharacter],
      }),
    );

    const { router } = renderAt('/characters?page=abc');

    expect(await screen.findByRole('heading', { name: mockCharacter.name })).toBeInTheDocument();

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/characters');
      expect(router.state.location.search).toEqual({ page: 1 });
    });
  });

  it('updates the URL to page 2 when clicking Next', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 40, pages: 2, next: 'next', prev: null },
        results: [mockCharacter],
      }),
    );

    const user = userEvent.setup();

    renderAt('/characters?page=1');

    await screen.findByRole('heading', { name: mockCharacter.name });

    await user.click(screen.getByRole('link', { name: 'Next' }));

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledTimes(2);
    });

    expect(new URL(fetchSpy.mock.calls[1][0] as string).searchParams.get('page')).toBe('2');
  });

  it('resets page to 1 and sets search in the URL when searching from page 2', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 40, pages: 2, next: 'next', prev: 'prev' },
        results: [mockCharacter],
      }),
    );

    const user = userEvent.setup();

    renderAt('/characters?page=2');

    await screen.findByRole('heading', { name: mockCharacter.name });

    const searchbox = screen.getByRole('searchbox');

    await user.type(searchbox, 'rick');
    await user.click(screen.getByRole('button', { name: /search/i }));

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledTimes(2);
    });

    const requestedUrl = new URL(fetchSpy.mock.calls[1][0] as string);

    expect(requestedUrl.searchParams.get('page')).toBe('1');
    expect(requestedUrl.searchParams.get('name')).toBe('rick');
  });

  it('shows error state when the API returns 500', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 500 }));

    renderAt('/characters?page=1');

    expect(
      await screen.findByRole('heading', { name: 'Something went wrong' }),
    ).toBeInTheDocument();
  });
});
