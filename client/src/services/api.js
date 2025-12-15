import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const checkHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export const generateCaption = async ({ imageBase64, datasetType, triggerWord }) => {
  const response = await api.post('/captions/generate', {
    imageBase64,
    datasetType,
    triggerWord
  });
  return response.data.caption;
};

export const exportDataset = async (files) => {
  const response = await api.post('/export', { files }, {
    responseType: 'blob'
  });
  return response.data;
};

export default api;
