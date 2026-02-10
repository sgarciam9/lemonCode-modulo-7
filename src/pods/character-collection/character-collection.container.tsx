import React, { useEffect, useState } from 'react';
import { Character } from '../../core/models/character.model';
import { characterApi } from '../../core/api/character.api';
import { CharacterList } from './components/character-list.component';
import { SearchBar } from './components/search-bar.component';
import { Pagination } from './components/pagination.component';

export const CharacterCollectionContainer: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const loadCharacters = async (page: number, name: string) => {
    try {
      setLoading(true);
      const data = await characterApi.getCharacters({ page, name });
      setCharacters(data.results);
      setTotalPages(data.info.pages);
      setError(null);
    } catch (err) {
      setError('Error loading characters. Make sure the server is running.');
      console.error('Error loading characters:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCharacters(currentPage, searchTerm);
  }, [currentPage, searchTerm]);

  const handleSearch = (name: string) => {
    setSearchTerm(name);
    setCurrentPage(1); // Reset to first page on search
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <div className="loading">Loading characters...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
      {characters.length === 0 ? (
        <div className="no-results">No characters found. Try a different search.</div>
      ) : (
        <>
          <CharacterList characters={characters} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};
