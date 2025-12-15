import axios from 'axios';

const API_ENDPOINT = 'http://localhost:1234/v1/chat/completions';

const PROMPT_TEMPLATES = {
  style: (triggerWord) => `Write a concise caption starting with "${triggerWord}" describing this image's artistic style, colors, lighting, and mood. Keep it under 100 tokens. Output ONLY the caption, nothing else.`,

  object: (triggerWord) => `Write a concise caption starting with "${triggerWord}" describing the main object, its appearance, materials, and context. Keep it under 100 tokens. Output ONLY the caption, nothing else.`,

  character: (triggerWord) => `Write a concise caption starting with "${triggerWord}" describing the character's appearance, clothing, pose, and expression. Keep it under 100 tokens. Output ONLY the caption, nothing else.`
};

// Post-traitement pour nettoyer les légendes
const cleanCaption = (rawCaption) => {
  let caption = rawCaption.trim();

  // Supprimer les marqueurs communs de prompt leakage
  const unwantedPrefixes = [
    /^Caption:\s*/i,
    /^Legend:\s*/i,
    /^Description:\s*/i,
    /^\*\*Legend:\*\*\s*/i,
    /^\*\*Caption:\*\*\s*/i,
    /^Here's the caption:\s*/i,
    /^Here is the caption:\s*/i,
    /^The caption is:\s*/i,
    /^To generate.*?:\s*/i,
    /^I will.*?:\s*/i,
    /^Based on.*?:\s*/i
  ];

  for (const pattern of unwantedPrefixes) {
    caption = caption.replace(pattern, '');
  }

  // Supprimer les guillemets enveloppants
  caption = caption.replace(/^["']|["']$/g, '');

  // Supprimer les doubles astérisques markdown
  caption = caption.replace(/\*\*/g, '');

  // Supprimer les lignes après "Caption:" ou similaires si présentes en milieu de texte
  const lines = caption.split('\n');
  const captionLineIndex = lines.findIndex(line =>
    /^(Caption|Legend|Description):/i.test(line.trim())
  );

  if (captionLineIndex > 0) {
    caption = lines.slice(0, captionLineIndex).join('\n');
  }

  return caption.trim();
};

export const generateCaption = async ({ imageBase64, datasetType, triggerWord }) => {
  try {
    const prompt = PROMPT_TEMPLATES[datasetType](triggerWord);

    const response = await axios.post(
      API_ENDPOINT,
      {
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageBase64
                }
              }
            ]
          }
        ],
        temperature: 0.7,
        max_tokens: 120
      },
      {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data && response.data.choices && response.data.choices[0]) {
      const rawCaption = response.data.choices[0].message.content;
      let cleanedCaption = cleanCaption(rawCaption);

      // Garantir que le trigger word est toujours au début
      if (!cleanedCaption.toLowerCase().startsWith(triggerWord.toLowerCase())) {
        cleanedCaption = `${triggerWord}, ${cleanedCaption}`;
      }

      return cleanedCaption;
    }

    throw new Error('Format de réponse API invalide');
  } catch (error) {
    if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      throw new Error('LLMStudio non disponible sur localhost:1234. Assurez-vous que le serveur est démarré.');
    }

    if (error.code === 'ETIMEDOUT' || error.message.includes('timeout')) {
      throw new Error('Délai d\'attente dépassé. Le serveur LLMStudio ne répond pas.');
    }

    if (error.response) {
      throw new Error(`Erreur API: ${error.response.status} - ${error.response.data?.message || 'Erreur inconnue'}`);
    }

    throw new Error(`Erreur lors de la génération: ${error.message}`);
  }
};

export default {
  generateCaption
};
