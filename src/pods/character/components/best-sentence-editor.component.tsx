import React, { useState } from 'react';

interface Props {
  initialValue: string;
  onSave: (value: string) => Promise<void>;
}

export const BestSentenceEditor: React.FC<Props> = ({ initialValue, onSave }) => {
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await onSave(value);
      setIsEditing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving best sentence:', error);
      alert('Error saving the best sentence');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setValue(initialValue);
    setIsEditing(false);
  };

  return (
    <div className="best-sentence-section">
      <h3>Best Sentence</h3>
      {showSuccess && (
        <div className="success-message">
          Best sentence saved successfully!
        </div>
      )}
      {isEditing ? (
        <div className="best-sentence-form">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter the character's best sentence..."
          />
          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p className="info-value" style={{ marginBottom: '15px' }}>
            {value || 'No best sentence yet. Click edit to add one.'}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
};
