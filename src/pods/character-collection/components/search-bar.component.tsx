import React, { useState } from 'react';

interface Props {
  onSearch: (searchTerm: string) => void;
  initialValue?: string;
}

export const SearchBar: React.FC<Props> = ({ onSearch, initialValue = '' }) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by name..."
        className="search-input"
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
      {searchTerm && (
        <button type="button" onClick={handleClear} className="btn btn-secondary">
          Clear
        </button>
      )}
    </form>
  );
};
