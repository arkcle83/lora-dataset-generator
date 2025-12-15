import { useState, useCallback } from 'react';
import { exportDataset } from '../services/api';
import toast from 'react-hot-toast';

export const useExport = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportZip = useCallback(async (images) => {
    const validImages = images.filter(img => img.caption && img.status === 'done');

    if (validImages.length === 0) {
      toast.error('Aucune caption à exporter');
      return;
    }

    setIsExporting(true);

    try {
      const files = validImages.map(img => ({
        filename: img.name,
        caption: img.caption
      }));

      const blob = await exportDataset(files);

      // Télécharger le ZIP
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      link.download = `dataset_${timestamp}.zip`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success(`${validImages.length} fichier(s) exporté(s) avec succès`);
    } catch (error) {
      toast.error(`Erreur lors de l'export: ${error.message}`);
    } finally {
      setIsExporting(false);
    }
  }, []);

  return {
    isExporting,
    exportZip
  };
};
