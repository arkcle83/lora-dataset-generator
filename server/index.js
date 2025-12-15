import express from 'express';
import cors from 'cors';
import { generateCaption } from './services/llmStudioAPI.js';
import { createZip } from './utils/zipGenerator.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    // Tester la connexion à LLM Studio
    const axios = (await import('axios')).default;
    await axios.get('http://localhost:1234/v1/models', { timeout: 5000 });
    res.json({ status: 'ok', llmStudio: true });
  } catch (error) {
    res.json({ status: 'ok', llmStudio: false });
  }
});

// Generate caption for a single image
app.post('/api/captions/generate', async (req, res) => {
  try {
    const { imageBase64, datasetType, triggerWord } = req.body;

    if (!imageBase64 || !datasetType || !triggerWord) {
      return res.status(400).json({
        error: 'Paramètres manquants: imageBase64, datasetType, triggerWord requis'
      });
    }

    const caption = await generateCaption({ imageBase64, datasetType, triggerWord });

    res.json({ caption });
  } catch (error) {
    console.error('Erreur génération caption:', error);
    res.status(500).json({ error: error.message });
  }
});

// Export captions as ZIP
app.post('/api/export', async (req, res) => {
  try {
    const { files } = req.body;

    if (!files || !Array.isArray(files)) {
      return res.status(400).json({ error: 'Paramètre "files" manquant ou invalide' });
    }

    const zipBuffer = await createZip(files);

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    const filename = `dataset_${timestamp}.zip`;

    res.set({
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': zipBuffer.length
    });

    res.send(zipBuffer);
  } catch (error) {
    console.error('Erreur export ZIP:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Serveur backend démarré sur http://localhost:${PORT}`);
  console.log(`📡 API Health check: http://localhost:${PORT}/api/health\n`);
});
