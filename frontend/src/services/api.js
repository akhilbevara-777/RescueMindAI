import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' }
});

export const analyzeEmergency = (data) => api.post('/emergency/analyze', data);
export const getDashboard = () => api.get('/dashboard');
export const getHistory = () => api.get('/history');
export const getPredictions = () => api.get('/predictions');
export const getResources = () => api.get('/resources');
export const getHospitals = () => api.get('/hospitals');
export const getAlerts = () => api.get('/alerts');
export const getAnalytics = () => api.get('/analytics');
export const getReport = (id) => api.get(`/reports/${id}`);
export const updateReportStatus = (id, status) =>
  api.patch(`/reports/${id}/status?status=${status}`);

export default api;
