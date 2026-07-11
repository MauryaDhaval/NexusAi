import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, X, Bot } from 'lucide-react';

const ConsoleLayout = ({ children, activeTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      
      {/* Mobile Header Bar */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200/60 sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-4.5 h-4.5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-slate-800 text-xs tracking-tight leading-none">Nexus Workspace</span>
            <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider mt-1">Console</span>
          </div>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer transition-all border border-transparent hover:border-slate-200/50"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block">
        <Sidebar activeTab={activeTab} />
      </div>

      {/* Mobile Drawer Slide-over */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden animate-in fade-in duration-200">
          
          {/* Backdrop Shadow Mask */}
          <div 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
          ></div>
          
          {/* Drawer Sheet Container */}
          <div className="relative flex flex-col w-64 max-w-xs bg-white h-full animate-in slide-in-from-left duration-300 shadow-xl border-r border-slate-100">
            <div className="absolute top-4 right-4 z-50">
              <button 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-650 transition-all cursor-pointer border border-transparent hover:border-slate-150"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            
            {/* Sidebar content */}
            <div className="h-full overflow-y-auto">
              <Sidebar onSidebarLinkClick={() => setIsMobileMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}
      
      {/* Main Viewport Container */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto max-h-screen">
        <div className="max-w-6xl mx-auto animate-in fade-in duration-300">
          {children}
        </div>
      </main>
    </div>
  );
};

export default ConsoleLayout;
