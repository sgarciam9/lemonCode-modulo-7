import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Location } from '../../../core/models/character.model';

interface Props {
  location: Location;
}

export const LocationCard: React.FC<Props> = ({ location }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/location/${location.id}`);
  };

  return (
    <div className="location-card" onClick={handleClick}>
      <h3>{location.name}</h3>
      <p>
        <strong>Type:</strong> {location.type}
      </p>
      <p>
        <strong>Dimension:</strong> {location.dimension}
      </p>
      <p>
        <strong>Residents:</strong> {location.residents.length}
      </p>
    </div>
  );
};
