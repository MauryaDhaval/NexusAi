import React, { useState } from 'react';
import { useApiKeys } from '../../../context/ApiKeysContext';
import { Eye, EyeOff, Copy, Check, Trash2, AlertTriangle } from 'lucide-react';

const KeysList = () => {
  const { keys, deleteKey } = useApiKeys();
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [visibleKeyIds, setVisibleKeyIds] = useState({});
  const [keyToRevoke, setKeyToRevoke] = useState(null);

  const copyToClipboard = (keyVal, keyId) => {
    navigator.clipboard.writeText(keyVal);
    setCopiedKeyId(keyId);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const toggleKeyVisibility = (keyVal) => {
    setVisibleKeyIds(prev => ({ ...prev, [keyVal]: !prev[keyVal] }));
  };

  const formatKeyDisplay = (keyStr, isVisible) => {
    if (isVisible) return keyStr;
    if (!keyStr) return '';
    return `${keyStr.slice(0, 12)}••••••••••••••••`;
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-slate-900 font-bold font-display text-base">Active Credentials & API Keys</h2>
        <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full">
          {keys.length} Active Keys
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 text-[11px] font-semibold tracking-wider uppercase">
              <th className="pb-3 pl-2">Name</th>
              <th className="pb-3">Model</th>
              <th className="pb-3">API Key Value</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {keys.map((k) => {
              const isVisible = !!visibleKeyIds[k.apiKey];
              const isCopied = copiedKeyId === k.apiKey;
              const isActive = k.status === 'ACTIVE';
              return (
                <tr key={k.apiKey} className="hover:bg-slate-50/10">
                  <td className="py-3.5 pl-2 font-semibold text-slate-800">
                    {k.name}
                    <span className="block text-[10px] text-slate-400 font-normal">
                      Created: {new Date(k.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className="inline-block px-2 py-0.5 text-[11px] font-medium rounded-md bg-indigo-50 text-indigo-700">
                      {k.model || 'Inference Model'}
                    </span>
                  </td>
                  <td className="py-3.5 font-mono text-xs text-slate-500">
                    {formatKeyDisplay(k.apiKey, isVisible)}
                  </td>
                  <td className="py-3.5">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-md ${
                      isActive 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${isActive ? 'bg-green-500' : 'bg-slate-400'}`}></span>
                      {k.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right pr-2">
                    <div className="inline-flex gap-1.5">
                      <button
                        onClick={() => toggleKeyVisibility(k.apiKey)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
                        title={isVisible ? 'Hide Key' : 'Show Key'}
                      >
                        {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      
                      <button
                        onClick={() => copyToClipboard(k.apiKey, k.apiKey)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-indigo-600 transition-all flex items-center justify-center"
                        title="Copy API Key"
                      >
                        {isCopied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                      </button>

                      {isActive ? (
                        <button
                          onClick={() => setKeyToRevoke(k)}
                          className="p-1.5 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-600 transition-all"
                          title="Revoke API Key"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          disabled
                          className="p-1.5 opacity-30 cursor-not-allowed text-slate-350"
                          title="Key is Revoked"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Revocation Confirmation Modal */}
      {keyToRevoke && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 pb-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5.5 h-5.5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-slate-900 font-bold font-display text-base">Revoke API Key</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  Are you sure you want to revoke <span className="font-semibold text-slate-700">"{keyToRevoke.name}"</span>?
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-2">
              <div className="p-3 bg-rose-50/50 border border-rose-100 rounded-xl text-[11px] text-rose-800 leading-relaxed font-medium">
                <strong>Warning:</strong> Active systems or applications using this key will immediately fail with authorization errors. This action cannot be reversed.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 pt-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setKeyToRevoke(null)}
                className="px-4 py-2 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-650 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteKey(keyToRevoke);
                  } catch (e) {
                    alert(e.message || 'Failed to revoke key');
                  } finally {
                    setKeyToRevoke(null);
                  }
                }}
                className="px-4 py-2 bg-red-650 hover:bg-red-750 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-red-100 cursor-pointer"
              >
                Yes, Revoke Key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KeysList;
