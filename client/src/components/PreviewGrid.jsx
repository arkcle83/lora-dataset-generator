import { ImageCard } from './ImageCard';

export const PreviewGrid = ({ images, onCaptionChange, onRemove }) => {
  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-text-secondary">
        <p>Aucune image chargée. Utilisez la zone de dépôt ci-dessus.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          image={image}
          onCaptionChange={onCaptionChange}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};
