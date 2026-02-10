import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Episode } from '../../../core/models/character.model';

interface Props {
  episode: Episode;
}

export const EpisodeCard: React.FC<Props> = ({ episode }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/episode/${episode.id}`);
  };

  return (
    <div className="episode-card" onClick={handleClick}>
      <h3>{episode.name}</h3>
      <p>
        <strong>Episode:</strong> {episode.episode}
      </p>
      <p>
        <strong>Air Date:</strong> {episode.air_date}
      </p>
      <p>
        <strong>Characters:</strong> {episode.characters.length}
      </p>
    </div>
  );
};
