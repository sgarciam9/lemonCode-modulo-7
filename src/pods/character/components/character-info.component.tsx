import React from 'react';
import { Character } from '../../../core/models/character.model';

interface Props {
  character: Character;
}

export const CharacterInfo: React.FC<Props> = ({ character }) => {
  const getStatusBadgeClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'badge badge-alive';
      case 'dead':
        return 'badge badge-dead';
      default:
        return 'badge badge-unknown';
    }
  };

  return (
    <div className="character-detail-header">
      <img src={character.image} alt={character.name} />
      <div className="character-detail-info">
        <h2>{character.name}</h2>
        <div className="info-item">
          <span className="info-label">Status:</span>
          <span className={getStatusBadgeClass(character.status)}>
            {character.status}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Species:</span>
          <span className="info-value">{character.species}</span>
        </div>
        {character.type && (
          <div className="info-item">
            <span className="info-label">Type:</span>
            <span className="info-value">{character.type}</span>
          </div>
        )}
        <div className="info-item">
          <span className="info-label">Gender:</span>
          <span className="info-value">{character.gender}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Origin:</span>
          <span className="info-value">{character.origin.name}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Location:</span>
          <span className="info-value">{character.location.name}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Episodes:</span>
          <span className="info-value">{character.episode.length}</span>
        </div>
      </div>
    </div>
  );
};
