import React, { useState } from 'react';
import { useApiKeys } from '../../context/ApiKeysContext';
import { Copy, Check, Terminal, Code2, Server, HelpCircle, ChevronDown } from 'lucide-react';

const DocumentationPage = () => {
  const { keys } = useApiKeys();
  const [selectedKey, setSelectedKey] = useState('');
  const [activeSnippetTab, setActiveSnippetTab] = useState('curl');
  const [copied, setCopied] = useState(false);

  const getActiveKeyValue = () => {
    if (selectedKey) return selectedKey;
    if (keys.length > 0) return keys[0].apiKey;
    return 'sk_live_your_api_key_here';
  };

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081';
  const currentKey = getActiveKeyValue();

  const snippets = {
    curl: `curl -X POST ${apiBaseUrl}/chat/send-message \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: ${currentKey}" \\
  -d '{"message": "Hello Nexus AI!"}'`,
    
    axios: `import axios from 'axios';

const url = '${apiBaseUrl}/chat/send-message';
const payload = {
  message: 'Hello Nexus AI!'
};
const headers = {
  'x-api-key': '${currentKey}',
  'Content-Type': 'application/json'
};

axios.post(url, payload, { headers })
  .then(response => {
    console.log('AI Response:', response.data.data.response);
  })
  .catch(error => {
    console.error('Error:', error.response?.data?.message || error.message);
  });`,
    
    fetch: `const url = '${apiBaseUrl}/chat/send-message';
const payload = {
  message: 'Hello Nexus AI!'
};

fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': '${currentKey}'
  },
  body: JSON.stringify(payload)
})
  .then(res => res.json())
  .then(resData => {
    if (resData.success) {
      console.log('AI Response:', resData.data.response);
    }
  })
  .catch(err => console.error('Error:', err));`,
    
    python: `import requests

url = "${apiBaseUrl}/chat/send-message"
headers = {
    "x-api-key": "${currentKey}",
    "Content-Type": "application/json"
}
payload = {
    "message": "Hello Nexus AI!"
}

try:
    response = requests.post(url, json=payload, headers=headers)
    response_json = response.json()
    if response_json.get("success"):
        print("AI Response:", response_json["data"]["response"])
    else:
        print("API Error:", response_json.get("message"))
except Exception as e:
    print("Request failed:", e)`
  };

  const copySnippet = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Basic regex syntax highlighter for developer portals
  const highlightCode = (code, lang) => {
    let html = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Strings
    html = html.replace(/(["'])(.*?)\1/g, '<span class="text-emerald-400">$1$2$1</span>');

    // Keywords
    const keywords = ['const', 'import', 'from', 'require', 'let', 'try', 'except', 'print', 'import requests', 'import axios'];
    keywords.forEach(kw => {
      const reg = new RegExp(`\\b(${kw})\\b`, 'g');
      html = html.replace(reg, '<span class="text-indigo-300 font-bold">$1</span>');
    });

    // Function calls
    const functions = ['post', 'then', 'catch', 'json', 'log', 'error', 'stringify', 'stringify'];
    functions.forEach(f => {
      const reg = new RegExp(`\\.(${f})\\b`, 'g');
      html = html.replace(reg, '.<span class="text-amber-300 font-medium">$1</span>');
    });

    // Comments
    html = html.replace(/(\/\/.*|#.*)/g, '<span class="text-slate-500 italic">$1</span>');

    // cURL operators
    if (lang === 'curl') {
      html = html.replace(/(curl|-X|-H|-d)/g, '<span class="text-sky-300 font-semibold">$1</span>');
    }

    return html;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">API Reference Docs</h1>
          <p className="text-slate-500 text-sm mt-1">Learn how to integrate Nexus AI LLM endpoints into your codebase.</p>
        </div>

        {/* Custom Styled Key Dropdown Selector */}
        {keys.length > 0 && (
          <div className="flex items-center gap-2.5 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Inject Key:</span>
            <div className="relative">
              <select
                value={selectedKey}
                onChange={(e) => setSelectedKey(e.target.value)}
                className="pr-6 text-xs font-bold text-indigo-600 bg-transparent focus:outline-none appearance-none cursor-pointer"
              >
                {keys.map(k => (
                  <option key={k.apiKey} value={k.apiKey}>
                    {k.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-indigo-600">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: General Endpoint Documentation */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Endpoint Details Card (with color-tint background & left highlight border) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 border-l-4 border-l-indigo-600 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Server className="w-5 h-5" />
              </div>
              <h2 className="text-slate-900 font-bold font-display text-base">Chat Inference API</h2>
            </div>
            
            <p className="text-slate-600 text-sm leading-relaxed">
              Query LLM backend inference engines. The system will look up the model associated with the provided key and forward the message.
            </p>

            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="px-2.5 py-1 bg-green-100 text-green-800 font-extrabold rounded-md uppercase">POST</span>
                <span className="text-slate-700 select-all font-semibold break-all">{apiBaseUrl}/chat/send-message</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-4">
              <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider">Required HTTP Headers</h3>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <span className="font-semibold text-slate-500">Content-Type</span>
                  <span className="text-slate-700 font-semibold">application/json</span>
                </div>
                <div className="flex justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl items-center">
                  <span className="font-semibold text-slate-500">x-api-key</span>
                  <span className="text-indigo-600 font-semibold truncate max-w-[200px]" title={currentKey}>
                    {currentKey}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* JSON Payload Formats */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-slate-900 font-bold font-display text-base flex items-center gap-2">
              <Code2 className="w-5 h-5 text-indigo-600" />
              Payload Structure
            </h2>
            
            <div className="space-y-5 text-sm text-slate-600">
              <div>
                <span className="block font-semibold text-xs text-slate-500 uppercase tracking-wider mb-2">Request Body (JSON)</span>
                <div className="rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-slate-950 px-4 py-2 flex items-center gap-1.5 border-b border-slate-800/80">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                    <span className="text-[10px] font-mono text-slate-500 ml-2">request.json</span>
                  </div>
                  <pre className="p-4 bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed select-all">
                    <code dangerouslySetInnerHTML={{ __html: highlightCode(`{\n  "message": "Write a python function to fetch pages"\n}`, 'json') }} />
                  </pre>
                </div>
              </div>

              <div>
                <span className="block font-semibold text-xs text-slate-500 uppercase tracking-wider mb-2">Response Body (JSON)</span>
                <div className="rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-slate-950 px-4 py-2 flex items-center gap-1.5 border-b border-slate-800/80">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                    <span className="text-[10px] font-mono text-slate-500 ml-2">response.json</span>
                  </div>
                  <pre className="p-4 bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed select-all">
                    <code dangerouslySetInnerHTML={{ __html: highlightCode(`{\n  "success": true,\n  "message": "Message Process Successfully",\n  "status": 200,\n  "data": {\n    "message": "Write a python function...",\n    "response": "Here is the code snippet..."\n  },\n  "timestamp": "2026-07-10T00:16:38.283"\n}`, 'json') }} />
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: IDE-style Code Snippet Console */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
            
            {/* Visual Header representing a text editor */}
            <div className="p-4 border-b border-slate-800/60 bg-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Visual browser dots */}
                <div className="flex items-center gap-1.5 mr-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/90 shadow-sm"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/90 shadow-sm"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/90 shadow-sm"></span>
                </div>
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span className="font-mono text-xs text-slate-400">nexus_test.py</span>
              </div>

              {/* Copy Code button */}
              <button
                onClick={() => copySnippet(snippets[activeSnippetTab])}
                className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 shadow-sm transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Tab Switches styled as file tabs */}
            <div className="flex bg-slate-950 border-b border-slate-900/60 text-xs font-mono">
              {[
                { id: 'curl', label: 'inference.sh' },
                { id: 'axios', label: 'axios.js' },
                { id: 'fetch', label: 'fetch.js' },
                { id: 'python', label: 'inference.py' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSnippetTab(tab.id)}
                  className={`px-5 py-2.5 transition-all border-r border-slate-900/60 ${
                    activeSnippetTab === tab.id
                      ? 'border-t-2 border-t-indigo-500 text-slate-200 bg-slate-900 font-semibold'
                      : 'text-slate-500 hover:text-slate-300 bg-slate-950/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Code Block display with syntax highlighting inside custom editor */}
            <pre className="p-6 text-slate-200 text-xs font-mono overflow-x-auto leading-relaxed select-all max-h-[460px] bg-slate-900/80">
              <code dangerouslySetInnerHTML={{ __html: highlightCode(snippets[activeSnippetTab], activeSnippetTab) }} />
            </pre>
          </div>

          {/* Help Notice */}
          <div className="p-5 bg-indigo-50/40 rounded-2xl border border-indigo-100/60 flex gap-3 text-indigo-900 text-xs font-medium leading-relaxed">
            <HelpCircle className="w-5 h-5 shrink-0 mt-0.5 text-indigo-600" />
            <div>
              <p className="font-semibold text-slate-800 mb-1">CORS & Security Note</p>
              <p className="text-slate-600 leading-relaxed">
                The inference endpoints support Cross-Origin Resource Sharing (CORS). You can make API requests directly from client-side applications or compile them in secure backend worker threads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentationPage;
