import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Character } from '../../../core/models/character.model';

interface Props {
  character: Character;
}

export const CharacterCard: React.FC<Props> = ({ character }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/character/${character.id}`);
  };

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
    <div className="character-card" onClick={handleClick}>
      <img src={character.image} alt={character.name} />
      <div className="character-card-content">
        <h3>{character.name}</h3>
        <p>
          <span className={getStatusBadgeClass(character.status)}>
            {character.status}
          </span>
        </p>
        <p>
          <strong>Species:</strong> {character.species}
        </p>
        <p>
          <strong>Gender:</strong> {character.gender}
        </p>
      </div>
    </div>
  );
};
