import { createFileRoute, Link } from '@tanstack/react-router';
import type { ErrorComponentProps } from '@tanstack/react-router';

import { fetchCharacterById } from '../api/characters';

export const Route = createFileRoute('/characters/$id')({
  loader: ({ params, abortController }) => fetchCharacterById(params.id, abortController.signal),

  pendingMs: 0,

  pendingComponent: () => <p>Loading character details...</p>,

  errorComponent: CharacterError,

  component: CharacterDetail,
});

function CharacterError({ error }: ErrorComponentProps) {
  const message = error instanceof Error ? error.message : 'Unexpected error';

  return (
    <aside>
      <h2>Something went wrong</h2>
      <p>{message}</p>

      <Link from="/characters/$id" to="/characters" search={(prev) => prev}>
        Close
      </Link>
    </aside>
  );
}

function CharacterDetail() {
  const character = Route.useLoaderData();

  return (
    <aside className="character-detail">
      <Link from="/characters/$id" to="/characters" search={(prev) => prev}>
        Close
      </Link>

      <img src={character.image} alt={character.name} width={250} />

      <h2>{character.name}</h2>

      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Location: {character.location.name}</p>
      <p>Episodes: {character.episode.length}</p>
    </aside>
  );
}
