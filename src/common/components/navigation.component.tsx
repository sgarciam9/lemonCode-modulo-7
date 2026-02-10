import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navigation: React.FC = () => {
  return (
    <nav className="nav-tabs">
      <NavLink 
        to="/character-collection" 
        className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
      >
        Characters
      </NavLink>
      <NavLink 
        to="/location-collection" 
        className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
      >
        Locations
      </NavLink>
      <NavLink 
        to="/episode-collection" 
        className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
      >
        Episodes
      </NavLink>
    </nav>
  );
};
