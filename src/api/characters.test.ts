import { afterEach, describe, expect, it, vi } from 'vitest';

import { fetchCharacterById, fetchCharacters } from './characters';

describe('characters API', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches a page of characters and includes name param when search is provided', async () => {
    const mockData = {
      info: {
        count: 2,
        pages: 1,
        next: null,
        prev: null,
      },
      results: [
        { id: 1, name: 'Rick Sanchez' },
        { id: 2, name: 'Morty Smith' },
      ],
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(mockData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const result = await fetchCharacters({ page: 2, search: 'rick' });

    expect(fetchSpy).toHaveBeenCalledOnce();

    const requestedUrl = new URL(fetchSpy.mock.calls[0][0] as string);

    expect(requestedUrl.searchParams.get('page')).toBe('2');
    expect(requestedUrl.searchParams.get('name')).toBe('rick');
    expect(result).toEqual(mockData);
  });

  it('returns an empty list when fetchCharacters receives 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 404 }));

    const result = await fetchCharacters({ page: 1 });

    expect(result).toEqual({
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    });
  });

  it('throws on non-404 error responses in fetchCharacters', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 500 }));

    await expect(fetchCharacters({ page: 1 })).rejects.toThrow('Failed to load characters (500)');
  });

  it('fetches a single character by id and throws on 404 / 500', async () => {
    const mockCharacter = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'Earth' },
      location: { name: 'Earth' },
      image: 'https://example.com/rick.png',
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(mockCharacter), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const result = await fetchCharacterById('1');

    expect(fetchSpy).toHaveBeenCalledOnce();
    expect(result).toEqual(mockCharacter);

    fetchSpy.mockResolvedValueOnce(new Response(null, { status: 404 }));

    await expect(fetchCharacterById('999')).rejects.toThrow('Character not found');

    fetchSpy.mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(fetchCharacterById('1')).rejects.toThrow();
  });
});
