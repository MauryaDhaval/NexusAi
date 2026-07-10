import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session
    const storedToken = localStorage.getItem('nexusai_token');
    const storedEmail = localStorage.getItem('nexusai_email');
    if (storedToken && storedEmail) {
      setToken(storedToken);
      setUser({ email: storedEmail });
    }
    setLoading(false);

    // Listen for unauthorized interceptor events
    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener('auth-unauthorized', handleUnauthorized);

    return () => {
      window.removeEventListener('auth-unauthorized', handleUnauthorized);
    };
  }, []);

  const login = async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      if (response.data && response.data.success) {
        const { token: jwtToken, email: resEmail } = response.data.data;
        localStorage.setItem('nexusai_token', jwtToken);
        localStorage.setItem('nexusai_email', resEmail);
        setToken(jwtToken);
        setUser({ email: resEmail });
        return { success: true, message: response.data.message };
      }
      return { success: false, message: response.data?.message || 'Login failed' };
    } catch (error) {
      console.error('Login error:', error);
      const errorMsg = error.response?.data?.message || 'Invalid credentials or connection error';
      return { success: false, message: errorMsg };
    }
  };

  const signUp = async (name, email, password) => {
    try {
      const response = await apiClient.post('/auth/signUp', { name, email, password });
      if (response.data && response.data.success) {
        return { success: true, message: response.data.message || 'Registration successful!' };
      }
      return { success: false, message: response.data?.message || 'Sign up failed' };
    } catch (error) {
      console.error('Sign up error:', error);
      const errorMsg = error.response?.data?.message || 'Sign up failed. Please check inputs.';
      return { success: false, message: errorMsg };
    }
  };

  const logout = () => {
    localStorage.removeItem('nexusai_token');
    localStorage.removeItem('nexusai_email');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    loading,
    login,
    signUp,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
