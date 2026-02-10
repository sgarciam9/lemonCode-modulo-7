import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Character } from '../../core/models/character.model';
import { characterApi } from '../../core/api/character.api';
import { CharacterInfo } from './components/character-info.component';
import { BestSentenceEditor } from './components/best-sentence-editor.component';

export const CharacterContainer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCharacter = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await characterApi.getCharacter(id);
        setCharacter(data);
        setError(null);
      } catch (err) {
        setError('Error loading character. Make sure the server is running.');
        console.error('Error loading character:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCharacter();
  }, [id]);

  const handleSaveBestSentence = async (bestSentence: string) => {
    if (!character || !id) return;

    const updatedCharacter = await characterApi.updateCharacter(id, {
      bestSentence,
    });
    setCharacter(updatedCharacter);
  };

  if (loading) {
    return <div className="loading">Loading character...</div>;
  }

  if (error || !character) {
    return <div className="error">{error || 'Character not found'}</div>;
  }

  return (
    <div>
      <Link to="/character-collection" className="back-button">
        ← Back to List
      </Link>
      <div className="character-detail">
        <CharacterInfo character={character} />
        <BestSentenceEditor
          initialValue={character.bestSentence || ''}
          onSave={handleSaveBestSentence}
        />
      </div>
    </div>
  );
};
