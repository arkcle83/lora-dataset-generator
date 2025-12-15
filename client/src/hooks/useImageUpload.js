import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];

export const useImageUpload = () => {
  const [images, setImages] = useState([]);

  const addImages = useCallback((files) => {
    const validFiles = files.filter(file => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        toast.error(`${file.name}: Format non supporté (PNG/JPG uniquement)`);
        return false;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name}: Fichier trop volumineux (max 10MB)`);
        return false;
      }
      return true;
    });

    const newImages = validFiles.map(file => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
      caption: '',
      status: 'pending', // 'pending' | 'generating' | 'done' | 'error'
      error: null
    }));

    setImages(prev => [...prev, ...newImages]);
    toast.success(`${validFiles.length} image(s) ajoutée(s)`);
  }, []);

  const removeImage = useCallback((id) => {
    setImages(prev => {
      const image = prev.find(img => img.id === id);
      if (image?.preview) {
        URL.revokeObjectURL(image.preview);
      }
      return prev.filter(img => img.id !== id);
    });
  }, []);

  const updateCaption = useCallback((id, caption) => {
    setImages(prev => prev.map(img =>
      img.id === id ? { ...img, caption, status: 'done' } : img
    ));
  }, []);

  const updateImageStatus = useCallback((id, status, error = null) => {
    setImages(prev => prev.map(img =>
      img.id === id ? { ...img, status, error } : img
    ));
  }, []);

  const clearAll = useCallback(() => {
    images.forEach(img => {
      if (img.preview) URL.revokeObjectURL(img.preview);
    });
    setImages([]);
  }, [images]);

  return {
    images,
    addImages,
    removeImage,
    updateCaption,
    updateImageStatus,
    clearAll
  };
};
