import React from 'react';
import { Episode } from '../../../core/models/character.model';

interface Props {
  episode: Episode;
}

export const EpisodeInfo: React.FC<Props> = ({ episode }) => {
  return (
    <div className="episode-detail">
      <h2>{episode.name}</h2>
      <div className="info-item">
        <span className="info-label">Episode:</span>
        <span className="info-value">{episode.episode}</span>
      </div>
      <div className="info-item">
        <span className="info-label">Air Date:</span>
        <span className="info-value">{episode.air_date}</span>
      </div>
      <div className="info-item">
        <span className="info-label">Characters:</span>
        <span className="info-value">{episode.characters.length} characters</span>
      </div>
    </div>
  );
};
