import { useState, useEffect, useRef } from "react";
import api from "../utils/api";
import { MessageSquare, Send, X } from "lucide-react";

export default function ChatDrawer({ isOpen: externalOpen, onClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([{ role: "bot", text: "Hello! How can I help you today?" }]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (externalOpen !== undefined) {
      setIsOpen(externalOpen);
    }
  }, [externalOpen]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat]);

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose(); 
  };

  const handleSend = async () => {
    if (!message.trim()) return;
    const userMsg = { role: "user", text: message };
    setChat(prev => [...prev, userMsg]);
    setMessage("");
    
    try {
      const res = await api.post('/bot/chat', { message }); 
      setChat(prev => [...prev, { role: "bot", text: res.data.reply }]);
    } catch (err) {
      setChat(prev => [...prev, { role: "bot", text: "Error connecting to AI." }]);
    }
  };

  return (
    <>
      {/* 
          TRIGGER BUTTON: 
          Adjusts size on mobile so it's not too intrusive 
      */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          className="fixed bottom-4 right-4 md:bottom-8 md:right-8 p-4 md:p-5 bg-indigo-600 text-white rounded-full z-50 shadow-2xl active:scale-95 transition-transform"
        >
          <MessageSquare size={24} />
        </button>
      )}

      {isOpen && (
        <div className={`
          fixed z-[100] bg-black border-white/10 flex flex-col shadow-2xl transition-all duration-300
          /* MOBILE: Full Screen */
          inset-0 w-full h-full 
          /* DESKTOP: Floating Window (starts at md breakpoint) */
          md:inset-auto md:bottom-8 md:right-8 md:w-[400px] md:h-[600px] md:max-h-[80vh] md:rounded-3xl md:border
        `}>
          
          {/* HEADER */}
          <div className="p-4 md:p-5 bg-indigo-600 flex justify-between items-center text-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-bold tracking-tight">AI Support</span>
            </div>
            <button 
              onClick={handleClose}
              className="p-2 hover:bg-black/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* CHAT AREA */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 scrollbar-thin scrollbar-thumb-white/10"
          >
            {chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`
                  max-w-[85%] p-3 md:p-4 rounded-2xl text-sm md:text-base leading-relaxed
                  ${msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-500/10' 
                    : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'}
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* INPUT AREA */}
          <div className="p-4 md:p-5 border-t border-white/10 bg-black/50 backdrop-blur-md shrink-0">
            <div className="flex gap-2 items-center bg-white/5 border border-white/10 rounded-2xl p-1.5 focus-within:border-indigo-500 transition-all">
              <input 
                value={message} 
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 bg-transparent px-3 py-2 text-white outline-none text-sm md:text-base"
                placeholder="Ask anything..."
              />
              <button 
                onClick={handleSend} 
                disabled={!message.trim()}
                className="p-2 md:p-3 bg-indigo-600 rounded-xl text-white hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-all shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
            {/* Added padding-bottom for mobile home indicators */}
            <div className="h-2 md:hidden" />
          </div>
        </div>
      )}
    </>
  );
}