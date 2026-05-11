'use client';

import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

export default function ChatPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Welcome to Chakra AI Intelligence Hub. How can I assist you with technology scouting today?", sender: "bot", time: "2026-05-11T10:00:00.000Z" }
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setIsMounted(true);
    setMessages(prev => prev.map(m => m.id === 1 ? { ...m, time: new Date().toISOString() } : m));
  }, []);

  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    setMessages(prev => [...prev, { id: Date.now(), text, sender, time: new Date().toISOString() }]);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userText = input.trim();
    addMessage(userText, 'user');
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });

      const data = await response.json();
      
      if (data.error) throw new Error(data.error);
      
      addMessage(data.reply, 'bot');
    } catch (err: any) {
      addMessage(`⚠️ Intelligence Gathering Interrupted: ${err.message}`, 'bot');
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-[#050b14] text-[#E6EEF8] flex flex-col font-sans selection:bg-neon-cyan selection:text-military-900 overflow-x-hidden">
      
      {/* Header */}
      <header className="border-b border-white/5 bg-military-900/80 backdrop-blur-xl px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4 md:gap-8">
          <Link href="/dashboard" className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-all text-gray-400 hover:text-neon-cyan">
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
          </Link>
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.3)] shrink-0">
              <Bot className="text-military-900 w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="overflow-hidden">
              <h1 className="text-base md:text-lg font-bold tracking-tight uppercase whitespace-nowrap">CHAKRA AI</h1>
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${isLoading ? 'bg-neon-orange animate-pulse' : 'bg-neon-green shadow-[0_0_5px_#00ff9d]'}`}></div>
                <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-500 font-mono truncate">
                  {isLoading ? 'Relaying...' : 'Interface Ready'}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex gap-4">
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-mono tracking-widest text-gray-500 uppercase">
                Encrypted Channel
            </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 md:py-10 scrollbar-hide">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-10">
          <AnimatePresence initial={false}>
            {isMounted && messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 md:gap-5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center shrink-0 shadow-xl border ${
                  m.sender === 'user' 
                    ? 'bg-neon-cyan/10 border-neon-cyan/20 text-neon-cyan' 
                    : 'bg-white/5 border-white/10 text-gray-400'
                }`}>
                  {m.sender === 'user' ? <User size={18} className="md:w-5 md:h-5" /> : <Sparkles size={18} className="md:w-5 md:h-5" />}
                </div>
                
                <div className={`max-w-[90%] md:max-w-[80%] space-y-2 ${m.sender === 'user' ? 'text-right' : ''}`}>
                  <div className={`p-4 md:p-6 rounded-2xl md:rounded-[32px] backdrop-blur-md border shadow-2xl leading-relaxed text-sm md:text-[15px] ${
                    m.sender === 'user'
                      ? 'bg-[#0a1422] border-neon-cyan/20 text-white rounded-tr-none'
                      : 'bg-white/[0.03] border-white/10 text-gray-200 rounded-tl-none'
                  }`}>
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({node, ...props}) => <h1 className="text-lg md:text-xl font-bold mb-4 mt-2 text-white border-b border-white/5 pb-2 uppercase tracking-tight" {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-base md:text-lg font-bold mb-3 mt-5 text-neon-cyan uppercase tracking-wide" {...props} />,
                        h3: ({node, ...props}) => <h3 className="text-sm md:text-md font-bold mb-2 mt-4 text-white/90 uppercase" {...props} />,
                        p: ({node, ...props}) => <p className="mb-4 last:mb-0 leading-relaxed" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-5 space-y-2 marker:text-neon-cyan" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-5 space-y-2" {...props} />,
                        li: ({node, ...props}) => <li className="mb-1" {...props} />,
                        strong: ({node, ...props}) => <strong className="font-bold text-neon-cyan" {...props} />,
                        code: ({node, ...props}) => <code className="bg-white/10 rounded px-1.5 py-0.5 text-[11px] font-mono text-neon-orange" {...props} />,
                        blockquote: ({node, ...props}) => <blockquote className="border-l-2 md:border-l-4 border-neon-cyan/30 pl-4 italic my-6 text-gray-400 bg-white/5 py-2 rounded-r-lg" {...props} />,
                      }}
                    >
                      {m.text}
                    </ReactMarkdown>
                  </div>
                  <div className="text-[8px] md:text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em] px-2">
                    {new Date(m.time).toLocaleTimeString()} // {m.sender === 'user' ? 'LOCAL_INPUT' : 'INTEL_RELAY'}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 md:gap-5">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white/5 border border-white/10 flex items-center justify-center animate-pulse">
                <Loader2 className="animate-spin text-neon-cyan" size={18} />
              </div>
              <div className="bg-white/[0.03] border border-white/10 px-4 md:px-6 py-4 rounded-2xl flex items-center gap-3">
                <span className="text-[10px] md:text-xs font-mono text-neon-cyan animate-pulse uppercase tracking-widest">Scanning Repositories...</span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="border-t border-white/5 bg-[#0a1422]/90 backdrop-blur-3xl p-4 md:p-8 sticky bottom-0 z-40">
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute inset-0 bg-neon-cyan/5 blur-xl rounded-3xl opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
          <textarea
            ref={inputRef}
            placeholder="Query strategic tech trends..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:border-neon-cyan/40 transition-all resize-none min-h-[56px] max-h-[200px] text-gray-200 placeholder:text-gray-600 text-[15px] md:text-base relative z-10 font-mono tracking-tight"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 md:right-3 bottom-2 md:bottom-3 p-3 bg-neon-cyan hover:bg-neon-cyan/90 text-military-900 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,243,255,0.3)] z-20 group-hover:scale-105"
          >
            <Send size={18} className="md:w-5 md:h-5" />
          </button>
        </div>
        <p className="max-w-4xl mx-auto text-[8px] md:text-[9px] text-center mt-4 text-gray-600 font-mono tracking-[0.3em] uppercase">
            Restricted Intel Access // L-4 Clearances Only
        </p>
      </div>
    </div>
  );
}
