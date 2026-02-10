import React from 'react';
import { Location } from '../../../core/models/character.model';
import { LocationCard } from './location-card.component';

interface Props {
  locations: Location[];
}

export const LocationList: React.FC<Props> = ({ locations }) => {
  return (
    <div className="character-grid">
      {locations.map((location) => (
        <LocationCard key={location.id} location={location} />
      ))}
    </div>
  );
};
