export const ExportPanel = ({ images, onExport, isExporting, onClearAll }) => {
  const stats = {
    total: images.length,
    pending: images.filter(img => img.status === 'pending').length,
    done: images.filter(img => img.status === 'done').length,
    error: images.filter(img => img.status === 'error').length
  };

  return (
    <div className="card space-y-6">
      <h2 className="text-xl font-bold text-text-primary">Export</h2>

      {/* Statistics */}
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Total:</span>
          <span className="text-text-primary font-medium">{stats.total}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Terminées:</span>
          <span className="text-success font-medium">{stats.done}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">En attente:</span>
          <span className="text-text-secondary font-medium">{stats.pending}</span>
        </div>
        {stats.error > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Erreurs:</span>
            <span className="text-error font-medium">{stats.error}</span>
          </div>
        )}
      </div>

      {/* Export Info */}
      <div className="p-3 bg-bg-secondary rounded-lg border border-border-color">
        <p className="text-xs text-text-secondary">
          L'export créera un fichier .txt pour chaque image avec caption générée.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={onExport}
          disabled={isExporting || stats.done === 0}
          className="btn-primary w-full"
        >
          {isExporting ? 'Export en cours...' : `Exporter ${stats.done} caption(s)`}
        </button>

        <button
          onClick={onClearAll}
          disabled={stats.total === 0}
          className="btn-secondary w-full"
        >
          Tout effacer
        </button>
      </div>

      {/* Help Text */}
      <div className="pt-4 border-t border-border-color">
        <h3 className="text-sm font-medium text-text-primary mb-2">Format d'export</h3>
        <ul className="text-xs text-text-secondary space-y-1">
          <li>• Fichiers .txt avec le nom de l'image</li>
          <li>• Encodage UTF-8</li>
          <li>• Archive ZIP téléchargeable</li>
        </ul>
      </div>
    </div>
  );
};
