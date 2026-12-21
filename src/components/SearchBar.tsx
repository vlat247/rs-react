import { useState } from 'react';
import type { FormEvent } from 'react';

interface SearchBarProps {
  initialQuery?: string;
  onSearch: (query: string) => void;
}

export function SearchBar({
  initialQuery = '',
  onSearch,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query.trim());
  }

  function handleClear() {
    setQuery('');
    onSearch('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="character-search">
        Search characters
      </label>

      <input
        id="character-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Enter character name..."
      />

      <button type="submit">Search</button>

      {query && (
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      )}
    </form>
  );
}