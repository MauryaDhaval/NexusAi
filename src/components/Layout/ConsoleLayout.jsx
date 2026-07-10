import React from 'react';
import Sidebar from './Sidebar';

const ConsoleLayout = ({ children, activeTab }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} />
      
      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        <div className="max-w-6xl mx-auto animate-in fade-in duration-300">
          {children}
        </div>
      </main>
    </div>
  );
};

export default ConsoleLayout;
