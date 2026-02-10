import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Episode } from '../../core/models/character.model';
import { episodeApi } from '../../core/api/character.api';
import { EpisodeInfo } from './components/episode-info.component';

export const EpisodeContainer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEpisode = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await episodeApi.getEpisode(id);
        setEpisode(data);
        setError(null);
      } catch (err) {
        setError('Error loading episode.');
        console.error('Error loading episode:', err);
      } finally {
        setLoading(false);
      }
    };

    loadEpisode();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading episode...</div>;
  }

  if (error || !episode) {
    return <div className="error">{error || 'Episode not found'}</div>;
  }

  return (
    <div>
      <Link to="/episode-collection" className="back-button">
        ← Back to Episodes
      </Link>
      <EpisodeInfo episode={episode} />
    </div>
  );
};
