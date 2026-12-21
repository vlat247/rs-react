import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';

import { renderAt, jsonResponse, mockCharacter } from '../test-utils';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CharacterList', () => {
  it('shows an empty message when there are no characters', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      }),
    );

    renderAt('/characters?page=1');

    expect(await screen.findByText('No characters found.')).toBeInTheDocument();
  });

  it('renders character details and links to /characters/$id', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [mockCharacter],
      }),
    );

    renderAt('/characters?page=1');

    expect(await screen.findByRole('heading', { name: mockCharacter.name })).toBeInTheDocument();

    expect(screen.getByText(`Status: ${mockCharacter.status}`)).toBeInTheDocument();
    expect(screen.getByText(`Species: ${mockCharacter.species}`)).toBeInTheDocument();

    expect(screen.getByRole('link', { name: new RegExp(mockCharacter.name) })).toHaveAttribute(
      'href',
      '/characters/1?page=1',
    );
  });
});
