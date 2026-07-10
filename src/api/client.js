import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach the JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nexusai_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle global errors (like token expiration)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If unauthorized, could clear token and redirect (optional, or handle in context)
    if (error.response && error.response.status === 401) {
      // Clear auth data
      localStorage.removeItem('nexusai_token');
      localStorage.removeItem('nexusai_email');
      // Dispatch custom event or let components handle it
      window.dispatchEvent(new Event('auth-unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default apiClient;
