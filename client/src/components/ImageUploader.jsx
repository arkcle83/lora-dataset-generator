import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

export const ImageUploader = ({ onFilesAdded }) => {
  const onDrop = useCallback((acceptedFiles) => {
    onFilesAdded(acceptedFiles);
  }, [onFilesAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg']
    },
    multiple: true
  });

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all
        ${isDragActive
          ? 'border-accent-blue bg-accent-blue/10'
          : 'border-border-color hover:border-accent-blue/50 hover:bg-bg-secondary'
        }
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3">
        <svg
          className="w-12 h-12 text-text-secondary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        <div>
          <p className="text-text-primary font-medium">
            {isDragActive
              ? 'Déposez vos images ici...'
              : 'Glissez-déposez vos images ici'
            }
          </p>
          <p className="text-text-secondary text-sm mt-1">
            ou cliquez pour sélectionner (PNG, JPG - max 10MB)
          </p>
        </div>
      </div>
    </div>
  );
};
