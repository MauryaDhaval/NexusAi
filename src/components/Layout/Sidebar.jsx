import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bot, BarChart3, Key, MessageSquareText, LogOut, User as UserIcon, BookOpen, ChevronsUpDown } from 'lucide-react';

const Sidebar = ({ onSidebarLinkClick }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3, shortcut: '⌘D' },
    { path: '/apikeys', label: 'API Keys', icon: Key, shortcut: '⌘K' },
    { path: '/chat', label: 'Playground', icon: MessageSquareText, shortcut: '⌘P' },
    { path: '/docs', label: 'Documentation', icon: BookOpen, shortcut: '⌘R' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col h-screen sticky top-0 shrink-0">
      
      {/* Premium Workspace Selector (Linear style) */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-xl cursor-pointer transition-all border border-transparent hover:border-slate-100">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white shadow-sm shrink-0">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col min-w-0 text-left">
              <span className="font-display font-extrabold text-slate-800 text-xs tracking-tight leading-none truncate">Nexus Workspace</span>
              <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider mt-1">Developer</span>
            </div>
          </div>
          <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        </div>
      </div>

      {/* Navigation Links with Key Shortcuts */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onSidebarLinkClick}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border border-transparent ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm border-slate-950'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </div>
              <span className={`text-[9px] font-mono tracking-tight font-medium ${isActive ? 'text-slate-400' : 'text-slate-350'}`}>
                {item.shortcut}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Profile & Logout */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/20">
        <div className="flex items-center gap-3 p-2 rounded-xl mb-2">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-650 flex items-center justify-center font-bold">
            <UserIcon className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none">Developer Account</span>
            <span className="text-xs font-bold text-slate-700 truncate mt-1" title={user?.email}>
              {user?.email}
            </span>
          </div>
        </div>
        
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-red-650 hover:bg-red-50/30 transition-all border border-transparent hover:border-red-100"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
