import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Navigation } from './common/components/navigation.component'
import { CharacterCollectionScene } from './scenes/character-collection.scene'
import { CharacterScene } from './scenes/character.scene'
import { LocationCollectionScene } from './scenes/location-collection.scene'
import { LocationScene } from './scenes/location.scene'
import { EpisodeCollectionScene } from './scenes/episode-collection.scene'
import { EpisodeScene } from './scenes/episode.scene'

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="app-header">
        <div className="container">
          <h1 className="app-title">Rick & Morty Explorer</h1>
          <Navigation />
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Navigate to="/character-collection" replace />} />
        <Route path="/character-collection" element={<CharacterCollectionScene />} />
        <Route path="/character/:id" element={<CharacterScene />} />
        <Route path="/location-collection" element={<LocationCollectionScene />} />
        <Route path="/location/:id" element={<LocationScene />} />
        <Route path="/episode-collection" element={<EpisodeCollectionScene />} />
        <Route path="/episode/:id" element={<EpisodeScene />} />
      </Routes>
    </BrowserRouter>
  )
}
