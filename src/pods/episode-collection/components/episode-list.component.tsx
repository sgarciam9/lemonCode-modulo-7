import React from 'react';
import { Episode } from '../../../core/models/character.model';
import { EpisodeCard } from './episode-card.component';

interface Props {
  episodes: Episode[];
}

export const EpisodeList: React.FC<Props> = ({ episodes }) => {
  return (
    <div className="character-grid">
      {episodes.map((episode) => (
        <EpisodeCard key={episode.id} episode={episode} />
      ))}
    </div>
  );
};
