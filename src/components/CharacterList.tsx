import { Link } from '@tanstack/react-router';
import type { Character } from '../api/characters';

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <ul>
      {characters.map((character) => (
        <li key={character.id}>
          <Link
            from="/characters"
            to="/characters/$id"
            params={{ id: String(character.id) }}
            search={(prev) => prev}
          >
            <img src={character.image} alt={character.name} width={150} />

            <h2>{character.name}</h2>
            <p>Status: {character.status}</p>
            <p>Species: {character.species}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
