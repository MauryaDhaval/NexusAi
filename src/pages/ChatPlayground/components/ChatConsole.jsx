import React, { useState, useEffect, useRef } from 'react';
import apiClient from '../../../api/client';
import { Sparkles, LogOut, User, Bot, Loader2, AlertCircle, Send } from 'lucide-react';
import { marked } from 'marked';

const ChatConsole = ({ sessionKey, activeKeyDetails, onDisconnect }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  
  const chatEndRef = useRef(null);

  const renderMarkdown = (text) => {
    try {
      const rawHtml = marked.parse(text, { breaks: true, gfm: true });
      return { __html: rawHtml };
    } catch (e) {
      console.error(e);
      return { __html: text };
    }
  };

  // Set initial welcome message
  useEffect(() => {
    const modelLabel = activeKeyDetails ? activeKeyDetails.model : 'Inference Model';
    const keyName = activeKeyDetails ? activeKeyDetails.name : 'Pasted Key';
    
    setMessages([
      {
        id: 'greeting',
        sender: 'ai',
        text: `✅ **API Key Verification Successful!**\n\nSession started using **${keyName}** configured with the **${modelLabel}** model. Send me a prompt to test your key's rate-limiting, stats tracking, and response latency.`,
        timestamp: new Date(),
      }
    ]);
  }, [activeKeyDetails]);

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !sessionKey) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await apiClient.post('/chat/send-message', 
        { message: userMessage.text },
        {
          headers: {
            'x-api-key': sessionKey,
          }
        }
      );

      if (response.data && response.data.success) {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: response.data.data.response,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        const errorMsg = response.data?.message || 'Failed to get response.';
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          sender: 'system-error',
          text: `Error: ${errorMsg}`,
          timestamp: new Date(),
        }]);
      }
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || 'Error communicating with inference model. Ensure key is active and backend is running.';
      
      const errorSystemMessage = {
        id: Date.now().toString(),
        sender: 'system-error',
        text: `Error: ${errorMsg}`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorSystemMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] md:h-[calc(100vh-6.5rem)] bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      
      {/* Active Session Top Banner */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-green-600" />
          <div>
            <h2 className="font-display font-bold text-sm text-slate-800">
              Active Key Test Session: <span className="text-indigo-600">{activeKeyDetails?.name || 'Manual Paste'}</span>
            </h2>
            <p className="text-slate-400 text-xs font-medium">
              Inference model: <span className="font-semibold text-slate-600">{activeKeyDetails?.model || 'Auto-Detected'}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onDisconnect}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-lg text-xs font-semibold transition-all shadow-sm"
        >
          <LogOut className="w-3.5 h-3.5" />
          Disconnect Key
        </button>
      </div>

      {/* Messages Logs Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20">
        {messages.map((msg) => {
          if (msg.sender === 'system-error') {
            return (
              <div key={msg.id} className="flex gap-2.5 max-w-2xl mx-auto p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-xs font-medium animate-pulse">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{msg.text}</span>
              </div>
            );
          }

          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl mx-auto ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar Icon */}
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs shadow-sm ${
                isUser 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-white border border-slate-200 text-slate-700'
              }`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4.5 h-4.5 text-indigo-600" />}
              </div>

              {/* Message Bubble */}
              {isUser ? (
                <div className="p-4 rounded-2xl text-sm leading-relaxed bg-indigo-600 text-white rounded-tr-none whitespace-pre-line">
                  {msg.text}
                  <span className="block text-[9px] mt-2 text-right text-indigo-200">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ) : (
                <div className="p-4 rounded-2xl text-sm leading-relaxed bg-white border border-slate-200 text-slate-800 rounded-tl-none chat-markdown w-full overflow-hidden">
                  <div dangerouslySetInnerHTML={renderMarkdown(msg.text)} />
                  <span className="block text-[9px] mt-2 text-right text-slate-400">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 max-w-3xl mx-auto">
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
              <Bot className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              <span className="text-xs text-slate-500 font-medium">Nexus AI is compiling answer...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Message Form */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 bg-white">
        <div className="flex gap-2.5 max-w-3xl mx-auto">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={loading}
            placeholder={`Type a prompt to test inference...`}
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all disabled:opacity-60"
            required
          />
          <button
            type="submit"
            disabled={loading || !inputText.trim()}
            className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-100 transition-all disabled:opacity-50 flex items-center justify-center shrink-0"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatConsole;
