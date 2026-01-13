import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const resumeService = {
  // Create a new resume
  createResume: (data) => api.post('/resumes', data),

  // Get all resumes
  getResumes: () => api.get('/resumes'),

  // Get resume by ID
  getResume: (id) => api.get(`/resumes/${id}`),

  // Update resume
  updateResume: (id, data) => api.put(`/resumes/${id}`, data),

  // Delete resume
  deleteResume: (id) => api.delete(`/resumes/${id}`),

  // Download resume
  downloadResume: (id, format = 'pdf') => 
    api.get(`/resumes/${id}/download`, {
      params: { format },
      responseType: 'blob',
    }),

  // Generate ATS score
  getATSScore: (id) => api.get(`/resumes/${id}/ats-score`),

  // Get optimization suggestions
  getOptimizations: (id) => api.get(`/resumes/${id}/optimizations`),

  // Upload file and parse
  uploadAndParse: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/resumes/upload-parse', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Job description analysis
  analyzeJobDescription: (resumeId, jobDescription) =>
    api.post(`/resumes/${resumeId}/analyze-job`, { jobDescription }),
};

export const authService = {
  // Register
  register: (email, password) => api.post('/auth/register', { email, password }),

  // Login
  login: (email, password) => api.post('/auth/login', { email, password }),

  // Logout
  logout: () => {
    localStorage.removeItem('token');
  },

  // Get current user
  getCurrentUser: () => api.get('/auth/me'),
};

export default api;
