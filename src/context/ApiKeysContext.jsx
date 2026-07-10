import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import apiClient from '../api/client';

const ApiKeysContext = createContext(null);

export const ApiKeysProvider = ({ children }) => {
  const { user } = useAuth();
  const [keys, setKeys] = useState([]);
  const [loadingKeys, setLoadingKeys] = useState(false);

  // Fetch all API keys from backend
  const fetchKeys = useCallback(async () => {
    if (!user) return;
    setLoadingKeys(true);
    try {
      const response = await apiClient.get('/api-keys');
      if (response.data && response.data.success) {
        const list = response.data.data.generateApiKeyResponse || [];
        setKeys(list);
      }
    } catch (e) {
      console.error('Error fetching API keys from backend', e);
    } finally {
      setLoadingKeys(false);
    }
  }, [user]);

  // Load keys on user login/auth
  useEffect(() => {
    if (user) {
      fetchKeys();
    } else {
      setKeys([]);
    }
  }, [user, fetchKeys]);

  const deleteKey = async (keyToDelete) => {

    try {
      const response = await apiClient.delete(`/api-keys/${keyToDelete.apiKey}`);
      if (response.status === 200 || (response.data && response.data.success)) {
        // Refresh keys list from backend to reflect the status change (to REVOKE)
        await fetchKeys();
        return true;
      }
      throw new Error(response.data?.message || 'Delete failed');
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const generateKey = async (name, model) => {
    const response = await apiClient.post('/api-keys', { name, model });
    if (response.data && response.data.success) {
      const keyData = response.data.data;
      // Refresh list to pull key metadata from server database
      await fetchKeys();
      return keyData;
    }
    throw new Error(response.data?.message || 'Failed to generate key');
  };

  const value = {
    keys,
    loadingKeys,
    fetchKeys,
    deleteKey,
    generateKey,
  };

  return <ApiKeysContext.Provider value={value}>{children}</ApiKeysContext.Provider>;
};

export const useApiKeys = () => {
  const context = useContext(ApiKeysContext);
  if (!context) {
    throw new Error('useApiKeys must be used within an ApiKeysProvider');
  }
  return context;
};
