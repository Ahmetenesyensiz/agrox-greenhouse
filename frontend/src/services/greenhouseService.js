import api from './api';

export const greenhouseService = {
  getAll: async () => {
    const response = await api.get('/api/greenhouses');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/greenhouses/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/api/greenhouses', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/api/greenhouses/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/api/greenhouses/${id}`);
    return response.data;
  },
};
