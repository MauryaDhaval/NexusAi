import React, { useState, useEffect, useCallback } from 'react';
import { useApiKeys } from '../../context/ApiKeysContext';
import { Link } from 'react-router-dom';
import apiClient from '../../api/client';
import StatsCards from './components/StatsCards';
import KeysList from './components/KeysList';
import KeyDetails from './components/KeyDetails';
import UsageHistory from './components/UsageHistory';
import { Key, RotateCw, AlertTriangle, ArrowRight, ChevronDown } from 'lucide-react';

const DashboardPage = () => {
  const { keys, loadingKeys } = useApiKeys();
  const [selectedKey, setSelectedKey] = useState('all'); // default to 'all' (Aggregate)
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle selectedKey updates when keys change (e.g. if the selected key got deleted, fall back to 'all')
  useEffect(() => {
    if (selectedKey !== 'all' && !keys.some(k => k.apiKey === selectedKey)) {
      setSelectedKey('all');
    }
  }, [keys, selectedKey]);

  // Load stats from API (supports aggregate or key-specific stats)
  const loadStats = useCallback(async (keySelectorVal) => {
    setLoading(true);
    setError('');
    try {
      let endpoint = '/dashboard/aggregate-stats';
      if (keySelectorVal !== 'all') {
        endpoint = `/dashboard/apikey-stats/${keySelectorVal}`;
      }

      const response = await apiClient.get(endpoint);
      if (response.data && response.data.success) {
        setStats(response.data.data);
      } else {
        setError(response.data?.message || 'Failed to fetch dashboard stats.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to connect to backend for dashboard stats.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats(selectedKey);
  }, [selectedKey, loadStats]);

  const handleRefresh = () => {
    loadStats(selectedKey);
  };

  const selectedKeyDetails = selectedKey === 'all' 
    ? null 
    : keys.find(k => k.apiKey === selectedKey);

  // Compile overall aggregate details if 'all' is selected
  const getAggregateDetails = () => {
    const activeCount = keys.filter(k => k.status === 'ACTIVE').length;
    const revokedCount = keys.filter(k => k.status === 'REVOKE').length;
    return {
      name: 'All Active Keys',
      model: `${activeCount} Active / ${revokedCount} Revoked`,
      createdAt: keys.length > 0 ? keys[keys.length - 1].createdAt : new Date().toISOString(),
      status: 'ACTIVE'
    };
  };

  const detailsToDisplay = selectedKey === 'all' 
    ? (keys.length > 0 ? getAggregateDetails() : null)
    : selectedKeyDetails;

  // Splash if no keys exist
  if (keys.length === 0 && !loadingKeys) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center max-w-xl mx-auto px-4 animate-in fade-in duration-300">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
          <Key className="w-8 h-8" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">Create an API Key to Get Started</h1>
        <p className="text-slate-500 text-sm mt-3 leading-relaxed">
          Before you can retrieve usage analytics or make chat inference calls, you need to generate an API key for your account.
        </p>
        <Link
          to="/apikeys"
          className="mt-8 flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-200 cursor-pointer"
        >
          Go to API Key Manager
          <ArrowRight className="w-4.5 h-4.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Selector Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">System Performance Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time latency analytics and usage history logs.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Select API Key Scopes</label>
            <div className="relative">
              <select
                value={selectedKey}
                onChange={(e) => setSelectedKey(e.target.value)}
                className="pl-4 pr-10 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-sm font-semibold text-slate-700 shadow-sm transition-all appearance-none cursor-pointer"
              >
                <option value="all">All API Keys (Aggregate)</option>
                {keys.map(k => (
                  <option key={k.apiKey} value={k.apiKey}>
                    {k.name}{k.model ? ` (${k.model})` : ''}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={loading}
            className="mt-5 p-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-slate-600 shadow-sm transition-all"
            title="Refresh statistics"
          >
            <RotateCw className={`w-5 h-5 ${loading ? 'animate-spin text-indigo-600' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 text-sm text-amber-700 bg-amber-50 rounded-xl border border-amber-100 flex gap-2.5 items-start">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
          <div>
            <p className="font-semibold mb-1">Dashboard Alert</p>
            <p className="text-xs leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Metrics Cards */}
      <StatsCards stats={stats} loading={loading} />

      {/* API Keys copy/delete table */}
      <KeysList />

      {/* Detailed charts/logs grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <KeyDetails keyDetails={detailsToDisplay} />
        </div>
        <div className="lg:col-span-8">
          <UsageHistory stats={stats} modelName={selectedKeyDetails?.model || 'Combined Models'} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
