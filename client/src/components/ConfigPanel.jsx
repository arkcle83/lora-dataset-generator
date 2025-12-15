import { useState, useEffect } from 'react';
import { checkHealth } from '../services/api';

export const ConfigPanel = ({ config, onConfigChange, imageCount }) => {
  const [llmStatus, setLlmStatus] = useState(null);

  useEffect(() => {
    const checkLLMStatus = async () => {
      try {
        const health = await checkHealth();
        setLlmStatus(health.llmStudio);
      } catch (error) {
        setLlmStatus(false);
      }
    };

    checkLLMStatus();
    const interval = setInterval(checkLLMStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-4">Configuration</h2>

        {/* LLM Studio Status */}
        <div className="mb-6 p-3 rounded-lg bg-bg-secondary border border-border-color">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${llmStatus ? 'bg-success' : 'bg-error'}`} />
            <span className="text-sm text-text-secondary">
              LLM Studio: {llmStatus ? 'Connecté' : 'Déconnecté'}
            </span>
          </div>
          {llmStatus === false && (
            <p className="text-xs text-error mt-2">
              Assurez-vous que LLM Studio tourne sur localhost:1234
            </p>
          )}
        </div>
      </div>

      {/* Trigger Word */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Trigger Word
        </label>
        <input
          type="text"
          value={config.triggerWord}
          onChange={(e) => onConfigChange({ ...config, triggerWord: e.target.value })}
          placeholder="Ex: fluxArt, myStyle..."
          className="input-field"
        />
        <p className="text-xs text-text-secondary mt-1">
          Mot-clé qui débutera chaque caption
        </p>
      </div>

      {/* Dataset Type */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Type de Dataset
        </label>
        <select
          value={config.datasetType}
          onChange={(e) => onConfigChange({ ...config, datasetType: e.target.value })}
          className="input-field"
        >
          <option value="style">Style (artistique, couleurs, éclairage)</option>
          <option value="object">Objet (apparence, matériaux, contexte)</option>
          <option value="character">Personnage (apparence, vêtements, pose)</option>
        </select>
      </div>

      {/* Stats */}
      <div className="pt-4 border-t border-border-color">
        <h3 className="text-sm font-medium text-text-primary mb-3">Statistiques</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Images chargées:</span>
            <span className="text-text-primary font-medium">{imageCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
