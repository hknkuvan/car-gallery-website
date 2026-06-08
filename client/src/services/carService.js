import api from './api';

export const carService = {
  getCars: (params) => api.get('/cars', { params }),
  getFeaturedCars: () => api.get('/cars/featured'),
  getLatestCars: () => api.get('/cars/latest'),
  getCarById: (id) => api.get(`/cars/${id}`),
  createCar: (data) => api.post('/cars', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  updateCar: (id, data) => api.put(`/cars/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  deleteCar: (id) => api.delete(`/cars/${id}`),
  updateStatus: (id, status) => api.patch(`/cars/${id}/status`, { status }),
  toggleFeatured: (id) => api.patch(`/cars/${id}/featured`),
  getStats: () => api.get('/cars/stats'),
};

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
};

export const contactService = {
  submit: (data) => api.post('/contact', data),
  getAll: () => api.get('/contact'),
  getUnreadCount: () => api.get('/contact/unread-count'),
  markAsRead: (id) => api.patch(`/contact/${id}/read`),
  delete: (id) => api.delete(`/contact/${id}`),
};

export const sellRequestService = {
  submit: (data) => api.post('/sell-requests', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getAll: () => api.get('/sell-requests'),
  updateStatus: (id, status) => api.patch(`/sell-requests/${id}/status`, { status }),
  delete: (id) => api.delete(`/sell-requests/${id}`),
};
