import React, { useEffect, useState } from 'react';
import { Episode } from '../../core/models/character.model';
import { episodeApi } from '../../core/api/character.api';
import { EpisodeList } from './components/episode-list.component';
import { SearchBar } from '../character-collection/components/search-bar.component';
import { Pagination } from '../character-collection/components/pagination.component';

export const EpisodeCollectionContainer: React.FC = () => {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const loadEpisodes = async (page: number, name: string) => {
    try {
      setLoading(true);
      const data = await episodeApi.getEpisodes({ page, name });
      setEpisodes(data.results);
      setTotalPages(data.info.pages);
      setError(null);
    } catch (err) {
      setError('Error loading episodes.');
      console.error('Error loading episodes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEpisodes(currentPage, searchTerm);
  }, [currentPage, searchTerm]);

  const handleSearch = (name: string) => {
    setSearchTerm(name);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <div className="loading">Loading episodes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
      {episodes.length === 0 ? (
        <div className="no-results">No episodes found. Try a different search.</div>
      ) : (
        <>
          <EpisodeList episodes={episodes} />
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
