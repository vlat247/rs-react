import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

import { fetchCharacters } from '../api/characters';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import type { ErrorComponentProps } from '@tanstack/react-router';
import { useNavigate } from '@tanstack/react-router';
import { SearchBar } from '../components/SearchBar';

export const Route = createFileRoute('/characters')({
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    page: number;
    search?: string;
  } => {
    const page = Number(search.page);

    return {
      page: Number.isInteger(page) && page > 0 ? page : 1,

      ...(typeof search.search === 'string' && search.search.trim()
        ? { search: search.search.trim() }
        : {}),
    };
  },

  beforeLoad: ({ location, search }) => {
    const rawPage = new URLSearchParams(location.searchStr).get('page');

    if (rawPage !== String(search.page)) {
      throw redirect({
        to: '/characters',
        search,
        replace: true,
      });
    }
  },

  loaderDeps: ({ search: { page, search } }) => ({
    page,
    search,
  }),

  loader: ({ deps, abortController }) =>
    fetchCharacters({
      ...deps,
      signal: abortController.signal,
    }),

  pendingMs: 0,

  pendingComponent: Loading,

  errorComponent: ErrorDisplay,

  component: CharactersLayout,
});

function Loading() {
  return <p>Loading characters...</p>;
}

function ErrorDisplay({ error }: ErrorComponentProps) {
  const message = error instanceof Error ? error.message : 'Unexpected error';
  return (
    <div>
      <h2>Something went wrong</h2>
      <p>{message}</p>
    </div>
  );
}


function CharactersLayout() {
  const { page, search } = Route.useSearch();
  const { info, results } = Route.useLoaderData();

  const navigate = useNavigate({ from: '/characters' });

  function handleSearch(query: string) {
    const trimmed = query.trim();

    void navigate({
      to: '/characters',
      search: {
        page: 1,
        ...(trimmed ? { search: trimmed } : {}),
      },
    });
  }

  return (
    <div>
      <h1>Rick & Morty Characters</h1>

      <SearchBar
        initialQuery={search}
        onSearch={handleSearch}
      />

      <div className="characters-layout">
        <section className="characters-list">
          <CharacterList characters={results} />

          <Pagination
            currentPage={page}
            totalPages={info.pages}
            search={search}
          />
        </section>

        <Outlet />
      </div>
    </div>
  );
}

