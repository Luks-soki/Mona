
import React, { useState, useEffect, useRef } from 'react';
import { MessageSquareText, Send, X, Bot, User } from 'lucide-react';
import { getGrokResponse } from '../services/gemini';
import { Button } from './Button';

export const AIAssistant: React.FC<{ context: string }> = ({ context }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'grok' | 'user', text: string}[]>([
    { role: 'grok', text: 'Olá! Sou o Grok. Como posso ajudar na gestão do seu negócio hoje?' }
  ]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    const response = await getGrokResponse(userMsg, context);
    setMessages(prev => [...prev, { role: 'grok', text: response || '...' }]);
    setLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#0055FF] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <MessageSquareText size={24} />
      </button>

      {isOpen && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-96 glass shadow-2xl flex flex-col z-[60] border-l border-slate-200">
          <div className="p-4 border-b border-slate-200 bg-[#0055FF]/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#0055FF] flex items-center justify-center text-white">
                <Bot size={18} />
              </div>
              <span className="font-bold text-slate-800 text-lg">Grok AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X size={20} className="text-slate-500" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl ${
                  m.role === 'user' 
                  ? 'bg-[#0055FF] text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{m.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 animate-pulse text-slate-400 text-xs">
                  Grok está a pensar...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 border-t border-slate-200 bg-white">
            <div className="relative">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Pergunte ao Grok..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 pr-12 focus:ring-2 focus:ring-[#0055FF]/20 outline-none"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1.5 p-2 text-[#0055FF] hover:bg-[#0055FF]/10 rounded-lg"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-2">
              Inteligência Artificial experimental. Verifique dados críticos.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
