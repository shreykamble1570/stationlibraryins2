
import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, Loader2, Sparkles, Brain, Globe } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { ChatMessage } from '../types';

interface VirtualLibrarianProps {
  isOpen: boolean;
  onClose: () => void;
}

const VirtualLibrarian: React.FC<VirtualLibrarianProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Jai Hind! I am Pustakalayadhyaksh AI (Station Librarian). I have been upgraded with Search Grounding and Deep Thinking. I can now provide real-time updates on naval affairs and assist with complex technical research. How can I serve you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useSearch, setUseSearch] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemInstruction = `You are a highly intelligent and formal Naval Librarian (Pustakalayadhyaksh) at INS Shivaji. 
      You have access to Google Search for the most up-to-date and accurate information regarding recent naval news, trends, and global maritime events.
      When Search is enabled, use it to ground your answers in real-time data.
      When Search is disabled, use your deep reasoning to provide technical and historical insights.
      Your tone should be respectful, patriotic, and scholarly.
      Maintain formal naval decorum at all times.`;

      const modelName = useSearch ? 'gemini-3-flash-preview' : 'gemini-3-pro-preview';
      
      const config: any = { systemInstruction };

      if (useSearch) {
        config.tools = [{ googleSearch: {} }];
      } else {
        config.thinkingConfig = { thinkingBudget: 32768 };
      }

      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
            ...messages.map(m => ({
                role: m.role,
                parts: [{ text: m.text }]
            })),
            {
                role: 'user',
                parts: [{ text: userMessage }]
            }
        ],
        config
      });

      const text = response.text || "I apologize, I could not synthesize a response at this time.";
      setMessages(prev => [...prev, { role: 'model', text }]);

    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I am experiencing connectivity issues. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-md md:w-96 shadow-2xl rounded-xl overflow-hidden flex flex-col border border-slate-200 animate-in slide-in-from-bottom-10 fade-in duration-300 bg-white">
      {/* Header */}
      <div className="text-white p-4 flex justify-between items-center border-b-4 border-yellow-500 bg-blue-950">
        <div className="flex items-center gap-2">
            {useSearch ? <Globe size={18} className="text-blue-400 animate-pulse" /> : <Brain size={18} className="text-yellow-400" />}
            <h3 className="font-display font-bold">Pustakalayadhyaksh AI</h3>
        </div>
        <button onClick={onClose} className="hover:text-yellow-400 transition-colors">
            <X size={20} />
        </button>
      </div>

      {/* Search Toggle */}
      <div className="px-4 py-2 border-b flex items-center justify-between bg-slate-100 border-slate-200">
         <span className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 text-slate-500">
            {useSearch ? 'Grounding with Google Search' : 'Deep Thinking Mode'}
         </span>
         <button 
           onClick={() => setUseSearch(!useSearch)}
           className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${useSearch ? 'bg-blue-900' : 'bg-slate-300'}`}
         >
           <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${useSearch ? 'translate-x-5' : 'translate-x-0'}`} />
         </button>
      </div>

      {/* Messages */}
      <div className="flex-1 h-80 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-50">
        {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-blue-900 text-white rounded-br-none shadow-md' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                }`}>
                    {msg.text}
                </div>
            </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="border p-3 rounded-lg rounded-bl-none shadow-sm flex items-center gap-2 bg-white border-slate-200">
                    <Loader2 size={16} className="animate-spin text-blue-900" />
                    <span className="text-xs text-slate-500">{useSearch ? 'Searching sources...' : 'Analyzing deeply...'}</span>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t flex gap-2 bg-white border-slate-200">
        <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Pustakalayadhyaksh..."
            className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:border-blue-900 text-sm bg-white border-slate-300 text-slate-900"
        />
        <button 
            onClick={handleSend}
            disabled={isLoading}
            className="p-2 bg-blue-950 text-yellow-400 rounded-full hover:bg-blue-900 disabled:opacity-50 transition-colors shadow-lg"
        >
            <Send size={18} />
        </button>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e3a8a; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #fbbf24; }
      `}</style>
    </div>
  );
};

export default VirtualLibrarian;
