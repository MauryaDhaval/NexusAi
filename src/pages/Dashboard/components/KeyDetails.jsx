import React from 'react';

const KeyDetails = ({ keyDetails }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 h-full">
      <h2 className="text-slate-900 font-bold font-display text-base">Key Configuration Details</h2>
      
      {keyDetails ? (
        <div className="space-y-3.5 divide-y divide-slate-100 text-sm">
          <div className="pt-1">
            <span className="block text-slate-400 text-xs font-medium">Nickname</span>
            <span className="font-semibold text-slate-800">{keyDetails.name}</span>
          </div>
          <div className="pt-3">
            <span className="block text-slate-400 text-xs font-medium">AI Model Mapping</span>
            <span className="font-semibold text-slate-800">{keyDetails.model}</span>
          </div>
          <div className="pt-3">
            <span className="block text-slate-400 text-xs font-medium">Created On</span>
            <span className="font-semibold text-slate-800">
              {new Date(keyDetails.createdAt).toLocaleString()}
            </span>
          </div>
          <div className="pt-3">
            <span className="block text-slate-400 text-xs font-medium">Status</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold rounded-md bg-green-50 text-green-700 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
              {keyDetails.status}
            </span>
          </div>
        </div>
      ) : (
        <p className="text-slate-400 text-sm">No key details available.</p>
      )}
    </div>
  );
};

export default KeyDetails;
