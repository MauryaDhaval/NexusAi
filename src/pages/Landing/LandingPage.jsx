import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bot, Key, BarChart3, MessageSquareText, Code2, ArrowRight, ShieldCheck, Cpu, Zap, Activity } from 'lucide-react';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      
      {/* Navbar Banner */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <Bot className="w-5.5 h-5.5" />
            </div>
            <span className="font-display font-extrabold text-slate-900 tracking-tight text-lg">Nexus AI</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-all">Features</a>
            <a href="#flow" className="hover:text-indigo-600 transition-all">Workflow</a>
            <a href="#developers" className="hover:text-indigo-600 transition-all">Developers</a>
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 px-4.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-100"
              >
                Console Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-2 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/signUp"
                  className="px-4.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-100"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold animate-pulse">
            <Activity className="w-3.5 h-3.5" />
            V1.0.0 Release - NVIDIA & Cohere Support
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Provision and Telemetry <br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent">
              AI Inference Keys
            </span>{' '}
            in Seconds.
          </h1>

          <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Deploy secure credentials, monitor request status latency dashboards, and interact with state-of-the-art language models with simple unified API routing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to={isAuthenticated ? "/dashboard" : "/signUp"}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-200"
            >
              Start Free Trial
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
            <a
              href="#flow"
              className="w-full sm:w-auto flex items-center justify-center px-8 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-all shadow-sm"
            >
              See Workflow
            </a>
          </div>

          {/* Screenshot Mockup Container */}
          <div className="pt-16 max-w-5xl mx-auto">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-2xl shadow-slate-200/80">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between text-left gap-8">
                <div className="space-y-4 max-w-md">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Cpu className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="font-display font-bold text-slate-800 text-lg">Virtual LLM Sandbox</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    Test your generated keys instantly inside our chat playground. Paste the credential and test rate limit filters, model mapping, and response outputs.
                  </p>
                </div>
                <div className="bg-slate-900 text-emerald-400 p-5 rounded-xl font-mono text-xs shadow-inner flex-1 w-full overflow-x-auto leading-relaxed border border-slate-800">
                  <span className="text-slate-500">// Check rate limit usage telemetry</span><br />
                  <span className="text-violet-400">curl</span> -X POST {apiBaseUrl}/chat/send-message \<br />
                  &nbsp;&nbsp;-H <span className="text-emerald-400">"x-api-key: sk_live_nano8923..."</span> \<br />
                  &nbsp;&nbsp;-d <span className="text-emerald-400">{"'{\"message\": \"Hello Nexus!\"}'"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">Everything You Need to Power AI Integrations</h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto font-medium">
              We provide the tools to provision, secure, and monitor your AI workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Key className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-slate-800 text-sm">Provision Keys</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Generate secure keys mapped to specific model policies (NVIDIA Nano, NVIDIA Reasoning, Cohere Code).
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-slate-800 text-sm">Real-time Telemetry</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Track hit counts, failure rates, and milliseconds of latency through aggregate or key-specific dashboard telemetry cards.
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <MessageSquareText className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-slate-800 text-sm">Interactive Sandbox</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Lock/unlock credentials to debug responses and latency inside the chat console playground.
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-slate-800 text-sm">Developer SDK Snippets</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Copy-paste pre-populated syntax templates in Python, Axios, Fetch, and cURL to integrate keys instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Architecture Visualizer */}
      <section id="flow" className="py-24">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">How Nexus AI Gateway Works</h2>
            <p className="text-slate-400 text-sm font-medium">
              We intercept incoming prompts, validate credentials, and route request streams seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative items-center pt-8">
            <div className="p-6 bg-white border border-slate-200 rounded-2xl text-center shadow-sm space-y-3 z-10">
              <div className="w-8 h-8 rounded-full bg-slate-100 font-bold text-xs text-slate-500 flex items-center justify-center mx-auto">1</div>
              <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Client Call</h5>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Your backend sends a prompt to `/chat/send-message` with the `x-api-key` header.
              </p>
            </div>

            <div className="p-6 bg-indigo-600 border border-indigo-500 text-white rounded-2xl text-center shadow-lg shadow-indigo-100 space-y-3 z-10">
              <div className="w-8 h-8 rounded-full bg-indigo-500 font-bold text-xs text-white flex items-center justify-center mx-auto">
                <ShieldCheck className="w-4.5 h-4.5 text-white" />
              </div>
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Gateway Check</h5>
              <p className="text-indigo-100 text-xs leading-relaxed font-medium">
                Nexus AI intercepts the call, validates key token status, and registers telemetry latency records.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-2xl text-center shadow-sm space-y-3 z-10">
              <div className="w-8 h-8 rounded-full bg-slate-100 font-bold text-xs text-slate-500 flex items-center justify-center mx-auto">3</div>
              <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider">LLM Handshake</h5>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                The gateway routes prompts directly to NVIDIA or Cohere, mapping response streams to the caller.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-slate-900 py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-900 to-slate-900 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Ready to Secure Your AI Pipelines?</h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto font-medium">
            Create an account, generate an API key, and test it in our simulator playground in less than two minutes.
          </p>
          <div className="pt-4">
            <Link
              to={isAuthenticated ? "/dashboard" : "/signUp"}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md"
            >
              Get Started for Free
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400">
          <div className="flex items-center gap-2">
            <Bot className="w-4.5 h-4.5 text-indigo-600" />
            <span className="text-slate-800 font-bold font-display">Nexus AI Console</span>
          </div>
          <span>&copy; {new Date().getFullYear()} Nexus AI. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
