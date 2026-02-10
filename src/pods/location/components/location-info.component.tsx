import React from 'react';
import { Location } from '../../../core/models/character.model';

interface Props {
  location: Location;
}

export const LocationInfo: React.FC<Props> = ({ location }) => {
  return (
    <div className="location-detail">
      <h2>{location.name}</h2>
      <div className="info-item">
        <span className="info-label">Type:</span>
        <span className="info-value">{location.type}</span>
      </div>
      <div className="info-item">
        <span className="info-label">Dimension:</span>
        <span className="info-value">{location.dimension}</span>
      </div>
      <div className="info-item">
        <span className="info-label">Residents:</span>
        <span className="info-value">{location.residents.length} characters</span>
      </div>
    </div>
  );
};
