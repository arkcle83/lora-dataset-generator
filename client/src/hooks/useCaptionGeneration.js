import { useState, useCallback } from 'react';
import { generateCaption } from '../services/api';
import toast from 'react-hot-toast';

const toBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });
};

export const useCaptionGeneration = (updateImageStatus, updateCaption) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const generateSingleCaption = useCallback(async (image, config, retryCount = 0) => {
    try {
      updateImageStatus(image.id, 'generating');

      const imageBase64 = await toBase64(image.file);
      const caption = await generateCaption({
        imageBase64,
        datasetType: config.datasetType,
        triggerWord: config.triggerWord
      });

      updateCaption(image.id, caption);
      return { success: true };
    } catch (error) {
      if (retryCount < 1 && error.message.includes('timeout')) {
        toast.error(`Timeout pour ${image.name}, nouvelle tentative...`);
        return generateSingleCaption(image, config, retryCount + 1);
      }

      updateImageStatus(image.id, 'error', error.message);
      toast.error(`Erreur pour ${image.name}: ${error.message}`);
      return { success: false, error: error.message };
    }
  }, [updateImageStatus, updateCaption]);

  const generateAllCaptions = useCallback(async (images, config) => {
    if (!config.triggerWord || !config.datasetType) {
      toast.error('Veuillez configurer le trigger word et le type de dataset');
      return;
    }

    const pendingImages = images.filter(img =>
      img.status === 'pending' || img.status === 'error'
    );

    if (pendingImages.length === 0) {
      toast.error('Aucune image à traiter');
      return;
    }

    setIsGenerating(true);
    setProgress({ current: 0, total: pendingImages.length });

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < pendingImages.length; i++) {
      const result = await generateSingleCaption(pendingImages[i], config);

      if (result.success) {
        successCount++;
      } else {
        errorCount++;
      }

      setProgress({ current: i + 1, total: pendingImages.length });
    }

    setIsGenerating(false);
    setProgress({ current: 0, total: 0 });

    if (successCount > 0) {
      toast.success(`${successCount} caption(s) générée(s) avec succès`);
    }
    if (errorCount > 0) {
      toast.error(`${errorCount} erreur(s) lors de la génération`);
    }
  }, [generateSingleCaption]);

  return {
    isGenerating,
    progress,
    generateAllCaptions,
    generateSingleCaption
  };
};
