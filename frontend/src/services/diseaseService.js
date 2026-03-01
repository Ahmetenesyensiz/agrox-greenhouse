import api from './api';
import axios from 'axios';

export const diseaseService = {
  detect: async (formData) => {
    const response = await api.post('/api/disease/detect', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/api/disease/history');
    return response.data;
  },

  getByGreenhouse: async (id) => {
    const response = await api.get(`/api/disease/greenhouse/${id}`);
    return response.data;
  },

  demoTest: async () => {
    const response = await axios.get('http://localhost:8000/predict/demo');
    return response.data;
  },
};
