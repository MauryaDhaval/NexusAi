import React from 'react';
import { BarChart3 } from 'lucide-react';

const UsageHistory = ({ stats, modelName }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-full">
      <h2 className="text-slate-900 font-bold font-display text-base mb-6">Recent Inference History (Last 10 Calls)</h2>
      
      {!stats || !stats.apiKeyUsageResponseDtos || stats.apiKeyUsageResponseDtos.length === 0 ? (
        <div className="text-center py-12 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <BarChart3 className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 text-sm font-medium">No request records logged yet.</p>
          <p className="text-slate-400 text-xs mt-1">Make API calls in the Chat Playground to log traffic.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 text-[11px] font-semibold tracking-wider uppercase">
                <th className="pb-3 pl-2">Endpoint</th>
                <th className="pb-3">Model</th>
                <th className="pb-3 text-center">Status</th>
                <th className="pb-3 text-right">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stats.apiKeyUsageResponseDtos.map((log, index) => (
                <tr key={index} className="hover:bg-slate-50/20">
                  <td className="py-3.5 pl-2 font-mono text-xs font-semibold text-slate-700">
                    {log.endpoint}
                  </td>
                  <td className="py-3.5 text-xs text-slate-500">
                    {log.model || modelName || '-'}
                  </td>
                  <td className="py-3.5 text-center">
                    <span className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-md ${
                      log.statusCode === 200 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-red-50 text-red-700'
                    }`}>
                      {log.statusCode}
                    </span>
                  </td>
                  <td className="py-3.5 text-right font-mono text-xs text-slate-600 pr-2">
                    {log.responseTime} ms
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UsageHistory;
