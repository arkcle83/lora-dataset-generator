export const ProgressBar = ({ current, total }) => {
  if (total === 0) return null;

  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm text-text-secondary mb-2">
        <span>Génération en cours...</span>
        <span>{current}/{total} ({percentage}%)</span>
      </div>
      <div className="w-full h-2 bg-bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-accent-blue transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
