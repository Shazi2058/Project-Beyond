import React from "react";

export interface SearchBoxProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  placeholder?: string;
}

export function SearchBox({
  query,
  onQueryChange,
  onSubmit,
  placeholder = "Search the universe...",
}: SearchBoxProps) {
  return (
    <form className="search-box" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="global-search">
        Search
      </label>
      <input
        id="global-search"
        type="search"
        value={query}
        placeholder={placeholder}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
}

export default SearchBox;
