const BASE_URL = 'https://rickandmortyapi.com/api/character';

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
  episode: string[];
}

export interface CharactersResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

interface FetchCharactersParams {
  page: number;
  search?: string;
  signal?: AbortSignal;
}

export async function fetchCharacters({
  page,
  search,
  signal,
}: FetchCharactersParams): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('name', search);
  }

  const response = await fetch(`${BASE_URL}?${params.toString()}`, {
    signal,
  });

  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Failed to load characters (${response.status})`);
  }

  return (await response.json()) as CharactersResponse;
}

export async function fetchCharacterById(id: string, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, { signal });

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'Character not found'
        : `Failed to load character (${response.status})`,
    );
  }

  return (await response.json()) as Character;
}
