import React, { useEffect, useState } from 'react';
import { Location } from '../../core/models/character.model';
import { locationApi } from '../../core/api/character.api';
import { LocationList } from './components/location-list.component';
import { SearchBar } from '../character-collection/components/search-bar.component';
import { Pagination } from '../character-collection/components/pagination.component';

export const LocationCollectionContainer: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const loadLocations = async (page: number, name: string) => {
    try {
      setLoading(true);
      const data = await locationApi.getLocations({ page, name });
      setLocations(data.results);
      setTotalPages(data.info.pages);
      setError(null);
    } catch (err) {
      setError('Error loading locations.');
      console.error('Error loading locations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocations(currentPage, searchTerm);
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
    return <div className="loading">Loading locations...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
      {locations.length === 0 ? (
        <div className="no-results">No locations found. Try a different search.</div>
      ) : (
        <>
          <LocationList locations={locations} />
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
