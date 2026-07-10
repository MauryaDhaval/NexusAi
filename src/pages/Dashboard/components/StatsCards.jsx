import React from 'react';

const StatsCards = ({ stats, loading }) => {
  const getSuccessRate = () => {
    if (!stats || !stats.totalRequest) return 0;
    return (stats.successfulRequests / stats.totalRequest) * 100;
  };

  const successRate = getSuccessRate();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* Total Requests */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_1px_2px_rgba(0,0,0,0.02)] relative overflow-hidden flex flex-col justify-between h-36">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            Total Requests
          </div>
          <div className="text-3xl font-extrabold text-slate-800 font-mono tracking-tight mt-2.5">
            {loading ? '---' : (stats?.totalRequest ?? 0).toLocaleString()}
          </div>
        </div>
        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-4">
          <div className="bg-indigo-500 h-1 rounded-full" style={{ width: stats?.totalRequest ? '100%' : '0%' }}></div>
        </div>
      </div>

      {/* Success Rate */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_1px_2px_rgba(0,0,0,0.02)] relative overflow-hidden flex flex-col justify-between h-36">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Success Rate
          </div>
          <div className="text-3xl font-extrabold text-slate-800 font-mono tracking-tight mt-2.5">
            {loading ? '---' : `${successRate.toFixed(1)}%`}
          </div>
        </div>
        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-4">
          <div className="bg-emerald-500 h-1 rounded-full transition-all duration-500" style={{ width: `${successRate}%` }}></div>
        </div>
      </div>

      {/* Failed Requests */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_1px_2px_rgba(0,0,0,0.02)] relative overflow-hidden flex flex-col justify-between h-36">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            Failed Requests
          </div>
          <div className="text-3xl font-extrabold text-slate-800 font-mono tracking-tight mt-2.5">
            {loading ? '---' : (stats?.failedRequests ?? 0).toLocaleString()}
          </div>
        </div>
        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-4">
          <div className="bg-rose-500 h-1 rounded-full" style={{ width: stats?.totalRequest ? `${((stats.failedRequests || 0) / stats.totalRequest) * 100}%` : '0%' }}></div>
        </div>
      </div>

      {/* Avg Response Latency */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_1px_2px_rgba(0,0,0,0.02)] relative overflow-hidden flex flex-col justify-between h-36">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Average Latency
          </div>
          <div className="text-3xl font-extrabold text-slate-800 font-mono tracking-tight mt-2.5">
            {loading ? '---' : stats?.averageResponseTime ? `${stats.averageResponseTime.toFixed(0)}ms` : '0ms'}
          </div>
        </div>
        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-4">
          <div className="bg-amber-500 h-1 rounded-full" style={{ width: stats?.averageResponseTime ? `${Math.min((stats.averageResponseTime / 2000) * 100, 100)}%` : '0%' }}></div>
        </div>
      </div>

    </div>
  );
};

export default StatsCards;
