import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { ImageUploader } from './components/ImageUploader';
import { ConfigPanel } from './components/ConfigPanel';
import { PreviewGrid } from './components/PreviewGrid';
import { ExportPanel } from './components/ExportPanel';
import { ProgressBar } from './components/ProgressBar';
import { useImageUpload } from './hooks/useImageUpload';
import { useCaptionGeneration } from './hooks/useCaptionGeneration';
import { useExport } from './hooks/useExport';

function App() {
  const [config, setConfig] = useState({
    triggerWord: 'fluxArt',
    datasetType: 'style'
  });

  const {
    images,
    addImages,
    removeImage,
    updateCaption,
    updateImageStatus,
    clearAll
  } = useImageUpload();

  const { isGenerating, progress, generateAllCaptions } = useCaptionGeneration(
    updateImageStatus,
    updateCaption
  );

  const { isExporting, exportZip } = useExport();

  return (
    <div className="min-h-screen bg-bg-primary">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1a1f2e',
            color: '#e2e8f0',
            border: '1px solid #334155'
          }
        }}
      />

      {/* Header */}
      <header className="bg-bg-secondary border-b border-border-color">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">
                LoRA Dataset Generator
              </h1>
              <p className="text-text-secondary mt-1">
                Génération automatique de captions avec LLM Studio
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-text-secondary">
                {images.length} image{images.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Config */}
          <div className="lg:col-span-3">
            <ConfigPanel
              config={config}
              onConfigChange={setConfig}
              imageCount={images.length}
            />
          </div>

          {/* Center - Main Content */}
          <div className="lg:col-span-6 space-y-6">
            {/* Image Uploader */}
            <ImageUploader onFilesAdded={addImages} />

            {/* Progress Bar */}
            {isGenerating && (
              <ProgressBar current={progress.current} total={progress.total} />
            )}

            {/* Generate Button */}
            {images.length > 0 && (
              <button
                onClick={() => generateAllCaptions(images, config)}
                disabled={isGenerating || !config.triggerWord}
                className="btn-primary w-full"
              >
                {isGenerating
                  ? 'Génération en cours...'
                  : 'Générer toutes les captions'
                }
              </button>
            )}

            {/* Preview Grid */}
            <PreviewGrid
              images={images}
              onCaptionChange={updateCaption}
              onRemove={removeImage}
            />
          </div>

          {/* Right Sidebar - Export */}
          <div className="lg:col-span-3">
            <ExportPanel
              images={images}
              onExport={() => exportZip(images)}
              isExporting={isExporting}
              onClearAll={clearAll}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-bg-secondary border-t border-border-color mt-12">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-text-secondary">
            LoRA Dataset Generator - Propulsé par LLM Studio
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
