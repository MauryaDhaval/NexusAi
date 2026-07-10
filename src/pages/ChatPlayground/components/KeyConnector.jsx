import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import apiClient from '../../../api/client';
import { Key, Eye, EyeOff, Loader2, Link, AlertCircle } from 'lucide-react';

const KeyConnector = ({ keys, onConnectSuccess }) => {
  const [sessionKey, setSessionKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  const handleConnectKey = async (e) => {
    e.preventDefault();
    if (!sessionKey.trim()) {
      setError('Please enter an API Key to test.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      // Validate key by trying to call dashboard stats
      const response = await apiClient.get(`/dashboard/apikey-stats/${sessionKey.trim()}`);
      
      if (response.data && response.data.success) {
        // Find matching key metadata in local list if it exists
        const matchedKey = keys.find(k => k.apiKey === sessionKey.trim());
        onConnectSuccess(sessionKey.trim(), matchedKey);
      } else {
        setError(response.data?.message || 'Invalid API Key value.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Key validation failed. Make sure the API Key is generated, active, and your backend is online.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Key className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-slate-900 tracking-tight">Test Your API Key</h1>
          <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
            Paste your active Nexus AI API Key value (`sk_live...`) below to launch the testing chat session.
          </p>
        </div>

        {error && (
          <div className="p-4 text-xs text-red-600 bg-red-50 rounded-xl border border-red-100 flex gap-2.5 items-start">
            <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
            <div>{error}</div>
          </div>
        )}

        <form onSubmit={handleConnectKey} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">API Key Value</label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={sessionKey}
                onChange={(e) => setSessionKey(e.target.value)}
                placeholder="sk_live..."
                className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-mono"
                required
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-100 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verifying Key...
              </>
            ) : (
              <>
                Connect API Key
                <Link className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">
            Don't have an API key yet?{' '}
            <RouterLink
              to="/apikeys"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Generate one in Key Manager
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyConnector;
