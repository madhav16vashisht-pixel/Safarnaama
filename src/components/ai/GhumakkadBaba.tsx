
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react';
import { chatWithBaba } from '../../services/geminiService';
import { Message } from '../../types';
import Markdown from 'react-markdown';
import { cn } from '../../lib/utils';

export default function GhumakkadBaba() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: 'Namaste! I am Ghumakkad Baba. 🧘‍♂️ Whether you seek the silence of the mountains or the chaos of the bazaars, I am here to guide your path. Where shall we travel today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const response = await chatWithBaba(messages, userMessage);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 baba-gradient text-black p-4 rounded-full shadow-lg shadow-accent/20 flex items-center gap-3 pr-6 group"
      >
        <div className="relative">
          <Bot className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full border-2 border-accent" />
        </div>
        <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Talk to Baba</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 z-50 w-[400px] max-w-[calc(100vw-4rem)] h-[600px] max-h-[70vh] glass-panel rounded-[32px] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white/5 p-6 text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 baba-gradient rounded-full flex items-center justify-center shadow-lg shadow-accent/10">
                  <Sparkles className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold italic text-white">Ghumakkad Baba</h3>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-green-400 flex items-center gap-1 opacity-80">
                    <span className="w-1 h-1 bg-green-400 rounded-full animate-pulse" />
                    AI Guide Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
                <X className="w-5 h-5 text-white/50" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex gap-3", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                    m.role === 'user' ? "bg-accent" : "bg-white/10"
                  )}>
                    {m.role === 'user' ? <User className="w-4 h-4 text-black" /> : <Bot className="w-4 h-4 text-accent" />}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl max-w-[80%] text-xs leading-relaxed",
                    m.role === 'user' ? "bg-accent/10 text-accent border border-accent/20" : "bg-white/5 text-white/80 border border-white/5"
                  )}>
                    <div className="markdown-body prose prose-sm prose-invert max-w-none">
                      <Markdown>
                        {m.content}
                      </Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-accent" />
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-accent/40 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-accent/60 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-accent/80 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-white/10">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Ask Baba anything..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="w-full px-6 py-4 bg-white/5 rounded-2xl border border-white/10 focus:border-accent outline-none transition-all placeholder:text-white/20 text-sm text-white italic"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-accent hover:scale-110 transition-all disabled:opacity-30"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
