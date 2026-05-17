import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || '/api';

const client = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  register: (data) => client.post('/auth/register', data),
  login: (data) => client.post('/auth/login', data),
  verify: () => client.get('/auth/verify'),
  logout: () => client.post('/auth/logout')
};

// Generation endpoints
export const generationAPI = {
  create: (data) => client.post('/generations', data),
  list: (page = 1, limit = 10) => 
    client.get(`/generations?page=${page}&limit=${limit}`),
  get: (id) => client.get(`/generations/${id}`),
  like: (id) => client.patch(`/generations/${id}/like`),
  delete: (id) => client.delete(`/generations/${id}`)
};

// Subscription endpoints
export const subscriptionAPI = {
  checkout: (plan) => client.post('/subscriptions/checkout', { plan }),
  getStatus: () => client.get('/subscriptions/status'),
  cancel: () => client.post('/subscriptions/cancel')
};

// User endpoints
export const userAPI = {
  getProfile: () => client.get('/users/profile'),
  updateProfile: (data) => client.patch('/users/profile', data),
  getCredits: () => client.get('/users/credits'),
  addCredits: (amount) => client.post('/users/credits/add', { amount })
};

export default client;
