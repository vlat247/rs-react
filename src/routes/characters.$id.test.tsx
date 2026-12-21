import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderAt, jsonResponse, mockCharacter } from '../test-utils';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Character detail route', () => {
  it('shows loading state while detail fetches, then renders details beside the list', async () => {
    let resolveDetail!: (response: Response) => void;

    const detailPromise = new Promise<Response>((resolve) => {
      resolveDetail = resolve;
    });

    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        jsonResponse({
          info: { count: 1, pages: 1, next: null, prev: null },
          results: [mockCharacter],
        }),
      )
      .mockReturnValueOnce(detailPromise);

    const user = userEvent.setup();

    renderAt('/characters?page=1');

    // Wait until the parent route has loaded.
    await screen.findByRole('heading', {
      name: 'Rick & Morty Characters',
    });

    // Open the character detail route.
    await user.click(screen.getByRole('link', { name: /rick sanchez/i }));

    // The parent is already loaded, so child loading is visible.
    expect(await screen.findByText('Loading character details...')).toBeInTheDocument();

    resolveDetail(jsonResponse(mockCharacter));

    const detail = await screen.findByRole('complementary');

    expect(
      screen.getAllByRole('heading', {
        name: mockCharacter.name,
      }),
    ).toHaveLength(2);

    expect(within(detail).getByText(`Status: ${mockCharacter.status}`)).toBeInTheDocument();
    expect(within(detail).getByText(`Species: ${mockCharacter.species}`)).toBeInTheDocument();
    expect(within(detail).getByText(`Gender: ${mockCharacter.gender}`)).toBeInTheDocument();
  });

  it('hides detail view on Close while keeping page and search in the URL', async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 1, pages: 3, next: 'next', prev: 'prev' },
        results: [mockCharacter],
      }),
    );

    const { router } = renderAt('/characters?page=2&search=rick');

    await screen.findByRole('heading', {
      name: 'Rick & Morty Characters',
    });

    await user.click(screen.getByRole('link', { name: /rick sanchez/i }));

    expect(await screen.findByRole('complementary')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Close' }));

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/characters');
      expect(router.state.location.search).toEqual({
        page: 2,
        search: 'rick',
      });
    });

    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('shows error UI with a Close link when detail fetch fails (404)', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        jsonResponse({
          info: { count: 1, pages: 1, next: null, prev: null },
          results: [mockCharacter],
        }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 404 }));

    renderAt('/characters/999?page=1&search=rick');

    expect(
      await screen.findByRole('heading', {
        name: 'Something went wrong',
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('Character not found')).toBeInTheDocument();

    const closeLink = screen.getByRole('link', { name: 'Close' });

    expect(closeLink).toBeInTheDocument();

    expect(closeLink).toHaveAttribute('href', '/characters?page=1&search=rick');
  });
});
