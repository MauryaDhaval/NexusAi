import React, { useState } from 'react';
import GenerateKeyForm from './components/GenerateKeyForm';
import KeysList from '../Dashboard/components/KeysList';
import { AlertCircle, Check } from 'lucide-react';

const ApiKeyManagerPage = () => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">API Key Manager</h1>
        <p className="text-slate-500 text-sm mt-1">Generate and revoke secure credentials to access inference models.</p>
      </div>

      {error && (
        <div className="p-4 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 flex gap-2.5 items-start">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>{error}</div>
        </div>
      )}

      {success && (
        <div className="p-4 text-sm text-green-600 bg-green-50 rounded-xl border border-green-100 flex gap-2.5 items-start">
          <Check className="w-5 h-5 shrink-0 mt-0.5 text-green-600" />
          <div>{success}</div>
        </div>
      )}

      {/* Grid: Forms Left, Keys Table Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <GenerateKeyForm onError={setError} onSuccess={setSuccess} />
        </div>
        
        <div className="lg:col-span-7">
          <KeysList />
        </div>
      </div>
    </div>
  );
};

export default ApiKeyManagerPage;
