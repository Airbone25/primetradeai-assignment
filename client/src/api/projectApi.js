import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authApi = {
  register: (email, password, role = 'user') =>
    api.post('/auth/register', { email, password, role }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

// Project APIs
export const projectApi = {
  getAllProjects: () =>
    api.get('/all'),
  getProjectById: (id) =>
    api.get(`/byId/${id}`),
  createProject: (name, description) =>
    api.post('/create', { name, description }),
  updateProject: (id, name, description) =>
    api.patch(`/update/${id}`, { name, description }),
  deleteProject: (id) =>
    api.delete(`/delete/${id}`),
};

export default api;
