import create from 'zustand';
import { authAPI, generationAPI, userAPI } from '../api/client';

const storedToken = localStorage.getItem('token') || sessionStorage.getItem('token') || null;
const storedUser = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user') || 'null');

const persistAuth = (token, user, remember) => {
  if (remember) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
  } else {
    sessionStorage.setItem('token', token);
    sessionStorage.setItem('user', JSON.stringify(user));
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

const clearAuthStorage = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('user');
};

export const useAuthStore = create((set) => ({
  user: storedUser,
  token: storedToken,
  isLoading: false,
  error: null,

  register: async (name, email, password, confirmPassword, remember = true) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authAPI.register({
        name,
        email,
        password,
        confirmPassword
      });
      const { token, user } = response.data;
      set({
        user,
        token,
        isLoading: false
      });
      persistAuth(token, user, remember);
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Registration failed',
        isLoading: false
      });
      throw error;
    }
  },

  login: async (email, password, remember = true) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;
      set({
        user,
        token,
        isLoading: false
      });
      persistAuth(token, user, remember);
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Login failed',
        isLoading: false
      });
      throw error;
    }
  },

  logout: () => {
    clearAuthStorage();
    set({ user: null, token: null });
  },

  refreshUser: async () => {
    try {
      const response = await userAPI.getProfile();
      set({ user: response.data });
      return response.data;
    } catch (error) {
      set({ error: error.response?.data?.error || 'Failed to refresh user' });
      throw error;
    }
  },

  verifyToken: async () => {
    try {
      const response = await authAPI.verify();
      set({ user: response.data.user });
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      if (token) {
        const remember = Boolean(localStorage.getItem('token'));
        persistAuth(token, response.data.user, remember);
      }
      return response.data.user;
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      set({ user: null, token: null });
      throw error;
    }
  }
}));

export const useGenerationStore = create((set, get) => ({
  generations: [],
  currentGeneration: null,
  isLoading: false,
  error: null,
  pagination: { page: 1, limit: 10, total: 0, pages: 0 },

  fetchGenerations: async (page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const response = await generationAPI.list(page, 10);
      set({
        generations: response.data.generations || [],
        pagination: response.data.pagination,
        isLoading: false
      });
    } catch (error) {
      set({ error: error.response?.data?.error || error.message, isLoading: false });
    }
  },

  createGeneration: async (prompt, model, resolution, style) => {
    set({ isLoading: true, error: null });
    try {
      const response = await generationAPI.create({ prompt, model, resolution, style });
      const generation = response.data.generation;

      set((state) => ({
        generations: [generation, ...state.generations],
        isLoading: false
      }));

      return generation;
    } catch (error) {
      set({ error: error.response?.data?.error || error.message, isLoading: false });
      throw error;
    }
  },

  deleteGeneration: async (id) => {
    try {
      await generationAPI.delete(id);
      set((state) => ({
        generations: state.generations.filter(g => g._id !== id)
      }));
    } catch (error) {
      set({ error: error.message });
    }
  }
}));

export const useSubscriptionStore = create((set) => ({
  subscription: null,
  isLoading: false,
  error: null,

  getSubscriptionStatus: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch('/api/subscriptions/status', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      }).then(r => r.json());
      set({ subscription: response, isLoading: false });
      return response;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  checkoutPlan: async (plan) => {
    set({ isLoading: true });
    try {
      const response = await fetch('/api/subscriptions/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ plan })
      }).then(r => r.json());
      return response;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  }
}));
