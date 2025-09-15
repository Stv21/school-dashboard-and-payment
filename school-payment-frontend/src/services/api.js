import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const transactionsAPI = {
  getAll: (params) => api.get('/transactions', { params }),
  getById: (id) => api.get(`/transactions/${id}`),
  getBySchool: (schoolId, params) => api.get(`/transactions/school/${schoolId}`, { params }),
  getStats: () => api.get('/transactions/stats'),
  checkStatus: (customOrderId) => api.get(`/transaction-status/${customOrderId}`),
};

export default api;
