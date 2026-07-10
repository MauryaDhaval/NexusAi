import React from 'react';
import { Bot, Terminal, Cpu } from 'lucide-react';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Form Left Side */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex items-center gap-2 justify-center mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <Bot className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">Nexus AI</span>
          </div>
        </div>
        
        {children}
      </div>

      {/* Hero Visual Right Side */}
      <div className="hidden lg:flex flex-1 relative bg-indigo-900 items-center justify-center overflow-hidden">
        {/* Dynamic Abstract Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-850 opacity-95"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative z-10 max-w-lg text-center px-8">
          <div className="inline-flex gap-2 items-center px-3 py-1.5 rounded-full bg-indigo-800/40 border border-indigo-700/50 text-indigo-200 text-xs font-semibold mb-6">
            <Cpu className="w-3.5 h-3.5" />
            Developer Platform
          </div>
          <h2 className="font-display text-4xl font-extrabold text-white leading-tight tracking-tight mb-4">
            High Performance AI Inference APIs
          </h2>
          <p className="text-indigo-200 text-base leading-relaxed mb-10">
            Nexus AI provides standard access to NVIDIA Nemotron and Cohere models. Generate keys, track inference latency, and chat interactively.
          </p>
          
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="p-5 rounded-2xl bg-indigo-800/20 border border-indigo-700/30 backdrop-blur-sm">
              <span className="text-indigo-400 font-bold block mb-1">99.9%</span>
              <span className="text-xs text-indigo-200 font-medium">Uptime Guarantee</span>
            </div>
            <div className="p-5 rounded-2xl bg-indigo-800/20 border border-indigo-700/30 backdrop-blur-sm">
              <span className="text-indigo-400 font-bold block mb-1">&lt; 150ms</span>
              <span className="text-xs text-indigo-200 font-medium">Avg Latency</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
