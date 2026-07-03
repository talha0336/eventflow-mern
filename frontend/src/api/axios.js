import axios from 'axios';

const API = axios.create({ 
  baseURL: process.env.REACT_APP_API_URL || '/api' 
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

export const eventAPI = {
  getEvents: (params) => API.get('/events', { params }),
  getEvent: (id) => API.get(`/events/${id}`),
  createEvent: (data) => API.post('/events', data),
  updateEvent: (id, data) => API.put(`/events/${id}`, data),
  deleteEvent: (id) => API.delete(`/events/${id}`),
  getMyEvents: () => API.get('/events/my-events'),
  getDashboardStats: () => API.get('/events/dashboard-stats'),
};

export const registrationAPI = {
  register: (eventId) => API.post('/registrations', { eventId }),
  getMyRegistrations: () => API.get('/registrations/my'),
  getEventRegistrations: (eventId) => API.get(`/registrations/event/${eventId}`),
  checkIn: (registrationId) => API.post('/registrations/check-in', { registrationId }),
};

export default API;
