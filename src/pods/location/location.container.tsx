import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Location } from '../../core/models/character.model';
import { locationApi } from '../../core/api/character.api';
import { LocationInfo } from './components/location-info.component';

export const LocationContainer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadLocation = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await locationApi.getLocation(id);
        setLocation(data);
        setError(null);
      } catch (err) {
        setError('Error loading location.');
        console.error('Error loading location:', err);
      } finally {
        setLoading(false);
      }
    };

    loadLocation();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading location...</div>;
  }

  if (error || !location) {
    return <div className="error">{error || 'Location not found'}</div>;
  }

  return (
    <div>
      <Link to="/location-collection" className="back-button">
        ← Back to Locations
      </Link>
      <LocationInfo location={location} />
    </div>
  );
};
