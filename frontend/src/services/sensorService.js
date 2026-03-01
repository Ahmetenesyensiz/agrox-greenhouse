import api from './api';

export const sensorService = {
  getLatest: async () => {
    const response = await api.get('/api/sensors/latest');
    return response.data;
  },

  getByGreenhouse: async (greenhouseId) => {
    const response = await api.get(`/api/sensors/${greenhouseId}`);
    return response.data;
  },

  addReading: async (data) => {
    const response = await api.post('/api/sensors', data);
    return response.data;
  },

  simulate: async () => {
    const response = await api.post('/api/sensors/simulate');
    return response.data;
  },
};
