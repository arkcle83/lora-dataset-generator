import { useState, useEffect } from 'react';

export const ImageCard = ({ image, onCaptionChange, onRemove }) => {
  const [caption, setCaption] = useState(image.caption || '');

  useEffect(() => {
    setCaption(image.caption || '');
  }, [image.caption]);

  const handleBlur = () => {
    if (caption !== image.caption) {
      onCaptionChange(image.id, caption);
    }
  };

  const getStatusColor = () => {
    switch (image.status) {
      case 'generating': return 'border-accent-blue';
      case 'done': return 'border-success';
      case 'error': return 'border-error';
      default: return 'border-border-color';
    }
  };

  const getStatusText = () => {
    switch (image.status) {
      case 'generating': return 'Génération...';
      case 'done': return 'Terminé';
      case 'error': return 'Erreur';
      default: return 'En attente';
    }
  };

  return (
    <div className={`card border-2 ${getStatusColor()} transition-colors p-3`}>
      <div className="flex gap-3">
        {/* Image Preview - Compact */}
        <div className="relative flex-shrink-0">
          <img
            src={image.preview}
            alt={image.name}
            className="w-32 h-32 object-cover rounded-lg"
          />
          <button
            onClick={() => onRemove(image.id)}
            className="absolute -top-2 -right-2 w-6 h-6 bg-error hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
            title="Supprimer"
          >
            ×
          </button>
        </div>

        {/* Caption Section */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Image Name & Status */}
          <div className="mb-2">
            <p className="text-sm font-medium text-text-primary truncate" title={image.name}>
              {image.name}
            </p>
            <p className="text-xs text-text-secondary">{getStatusText()}</p>
          </div>

          {/* Caption Textarea */}
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            onBlur={handleBlur}
            placeholder="Caption générée apparaîtra ici..."
            disabled={image.status === 'generating'}
            className="input-field flex-1 text-sm resize-none disabled:opacity-50"
            rows="4"
          />

          {/* Error Message */}
          {image.error && (
            <p className="text-xs text-error mt-1">{image.error}</p>
          )}
        </div>
      </div>
    </div>
  );
};
