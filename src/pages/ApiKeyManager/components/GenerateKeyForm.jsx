import React, { useState } from 'react';
import { useApiKeys } from '../../../context/ApiKeysContext';
import { Sparkles, Plus } from 'lucide-react';

const GenerateKeyForm = ({ onError, onSuccess }) => {
  const { generateKey } = useApiKeys();
  const [keyName, setKeyName] = useState('');
  const [selectedModel, setSelectedModel] = useState('NVIDIA_NANO');
  const [loading, setLoading] = useState(false);

  const models = [
    { value: 'NVIDIA_NANO', label: 'NVIDIA Nemotron-3 Nano (30B)', description: 'Best for general queries and speed' },
    { value: 'NVIDIA_OMNI_REASONING', label: 'NVIDIA Nemotron-3 Omni Reasoning', description: 'Advanced logic and multi-step reasoning' },
    { value: 'COHERE_MINI_CODE', label: 'Cohere North Mini Code', description: 'Optimized for programming and scripting code' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!keyName.trim()) {
      onError('Please provide a name for your API key.');
      return;
    }
    onError('');
    onSuccess('');
    setLoading(true);

    try {
      const generated = await generateKey(keyName.trim(), selectedModel);
      onSuccess(`API Key "${generated.name}" generated successfully!`);
      setKeyName('');
    } catch (err) {
      console.error(err);
      onError(err.message || 'Failed to generate API Key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <h2 className="text-slate-900 font-bold font-display text-lg mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-indigo-500" />
        Generate API Key
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Key Name</label>
          <input
            type="text"
            value={keyName}
            onChange={(e) => setKeyName(e.target.value)}
            placeholder="e.g. Production Application Key"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Target Model AI</label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium text-slate-800"
          >
            {models.map(m => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
          <p className="text-slate-400 text-xs mt-1.5 font-medium">
            {models.find(m => m.value === selectedModel)?.description}
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-200 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Create Key'}
          <Plus className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default GenerateKeyForm;
