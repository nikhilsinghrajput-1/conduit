import React, { useState, useRef, useEffect } from 'react';

const QUICK_REPLIES = [
  'Shortest queue?',
  "Where's my seat?",
  'Best food stall?',
  'How do I exit fast?',
];

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-sm shrink-0">
        🤖
      </div>
      <div className="bg-navy-800 border border-slate-700/50 rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="flex gap-1.5">
          <div className="typing-dot w-2 h-2 bg-slate-400 rounded-full"></div>
          <div className="typing-dot w-2 h-2 bg-slate-400 rounded-full"></div>
          <div className="typing-dot w-2 h-2 bg-slate-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ message, isUser }) {
  return (
    <div className={`flex items-start gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-sm shrink-0">
          🤖
        </div>
      )}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center text-sm shrink-0">
          👤
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-gradient-to-r from-electric-500 to-electric-600 text-white rounded-tr-sm shadow-lg shadow-electric-500/20'
            : 'bg-navy-800 border border-slate-700/50 text-slate-200 rounded-tl-sm'
        }`}
      >
        {message.split('\n').map((line, i) => (
          <p key={i} className={i > 0 ? 'mt-2' : ''}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hey there! 👋 I'm ArenaIQ, your smart venue assistant for today's IPL match at Wankhede Stadium. Ask me about queues, directions, food, or anything else to make your experience smoother!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const userMessage = text || input.trim();
    if (!userMessage) return;

    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.slice(-10).map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: data.reply || 'Sorry, I couldn\'t process that. Please try again.' },
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: "I'm having trouble connecting right now. In the meantime — Gate B (South) has the shortest wait at ~5 minutes. The East Stand and Gate C are heavily congested, so I'd avoid those!",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col page-enter" style={{ height: 'calc(100vh - 180px)' }}>
      {/* Chat Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-500 to-purple-600 flex items-center justify-center text-lg shadow-lg shadow-electric-500/25">
          🤖
        </div>
        <div>
          <h2 className="text-base font-bold">ArenaIQ Assistant</h2>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full live-dot"></div>
            <span className="text-[11px] text-emerald-400 font-medium">Online — Wankhede Stadium</span>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 scrollbar-thin">
        {messages.map((msg, i) => (
          <ChatBubble key={i} message={msg.content} isUser={msg.role === 'user'} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Reply Chips */}
      <div className="flex gap-2 overflow-x-auto pb-3 -mx-1 px-1">
        {QUICK_REPLIES.map(chip => (
          <button
            key={chip}
            onClick={() => sendMessage(chip)}
            disabled={isTyping}
            className="whitespace-nowrap text-xs font-medium px-3 py-2 rounded-xl bg-electric-500/10 text-electric-400 border border-electric-500/20 hover:bg-electric-500/20 transition-all disabled:opacity-50 active:scale-95"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything about the venue..."
          disabled={isTyping}
          className="flex-1 bg-navy-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/50 transition-colors disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="w-11 h-11 bg-gradient-to-r from-electric-500 to-electric-600 rounded-xl flex items-center justify-center text-white hover:from-electric-600 hover:to-electric-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-electric-500/25 active:scale-95 shrink-0"
        >
          {isTyping ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}
