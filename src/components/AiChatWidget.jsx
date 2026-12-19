import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, ArrowRight, CheckCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const QUICK_PROMPTS = [
  'WhatsApp AI price?',
  'WhatsApp chatbot banwana hai',
  'Book a free 30-min call',
  'Email & Instagram details',
];

function generateReply(query) {
  const q = query.toLowerCase();
  if (q.includes('banwana') || q.includes('kya') || q.includes('kitne') || q.includes('urdu') || q.includes('salam')) {
    return `Wa Alaikum Assalam! Starter website ya WhatsApp Cloud API AI bot 3–7 days mein live ho jata hai, aur complete Growth suite (CRM + Voice + Booking) 7–14 days mein. Exact fixed quote ke liye apni requirement WhatsApp (${COMPANY_INFO.formattedPhone}) ya email (${COMPANY_INFO.email} / ${COMPANY_INFO.secondaryEmail}) par share karein.`;
  }
  if (q.includes('price') || q.includes('cost') || q.includes('plan') || q.includes('starter') || q.includes('growth')) {
    return 'We work with fixed milestones across three tiers: Starter (single-channel website or WhatsApp AI bot), Growth (Recommended — full WhatsApp Cloud API agent + CRM pipeline + automated booking), and Custom (AI voice receptionists, e-commerce stores & ERP/n8n systems). Book a free 30-min call for an exact quote!';
  }
  if (q.includes('email') || q.includes('contact') || q.includes('insta') || q.includes('phone') || q.includes('whatsapp')) {
    return `Reach our global desk anytime: Official Email: ${COMPANY_INFO.email} | Gmail: ${COMPANY_INFO.secondaryEmail} | WhatsApp: ${COMPANY_INFO.formattedPhone} | Instagram: ${COMPANY_INFO.instagramHandle}.`;
  }
  if (q.includes('voice') || q.includes('call') || q.includes('receptionist')) {
    return 'Our 24/7 AI Voice Agents handle inbound support calls and outbound appointment confirmations automatically with human-like pacing, qualifying leads directly into your CRM.';
  }
  return `Thanks for asking! HTM AI Automation builds official WhatsApp AI agents, AI voice receptionists, custom chatbots, n8n/Make workflows, and AI-powered websites (typical launch 7 to 14 days). Email ${COMPANY_INFO.email} or click "Chat on WhatsApp" below for an instant demo!`;
}

export default function AiChatWidget({ onOpenModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      time: 'Now',
      text: 'Hi! Ask me about WhatsApp AI Agents, Voice Agents, fixed milestone pricing, or launching in 7–14 days (English or Roman Urdu).',
    },
  ]);
  const endRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (open && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const sendText = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { from: 'user', time: nowStr, text }]);
    if (rawText === undefined) setInput('');

    setIsTyping(true);
    timerRef.current = setTimeout(() => {
      const replyStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { from: 'bot', time: replyStr, text: generateReply(text) },
      ]);
    }, 550);
  };

  return (
    <>
      {/* Chat Assistant Dialog (WhatsApp Animated Theme) */}
      {open && (
        <div
          className="htm-chat-bubble chat-window-pos fixed bottom-20 right-5 z-50 w-[355px] max-w-[calc(100vw-24px)] rounded-2xl bg-[#121215] border border-white/15 shadow-2xl overflow-hidden flex flex-col"
          style={{ maxHeight: '74vh' }}
          role="dialog"
          aria-label="HTM Business Assistant"
        >
          <div className="px-4 py-3 bg-[#1B2428] border-b border-white/[0.08] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="HTM AI Assistant"
                  width={34}
                  height={34}
                  className="w-8.5 h-8.5 rounded-full object-cover border border-emerald-500/45"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#1B2428]" />
              </div>
              <div>
                <div className="text-xs font-bold text-white leading-tight">
                  HTM Business Assistant
                </div>
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-0.5">
                  {isTyping ? (
                    <span className="font-semibold text-emerald-300 animate-pulse">typing...</span>
                  ) : (
                    <span>online • English & Roman Urdu</span>
                  )}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="p-3.5 space-y-2.5 overflow-y-auto flex-1 min-h-[220px] max-h-[340px]"
            style={{
              backgroundColor: '#0B1014',
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`htm-chat-bubble flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-[#0D382F] border border-emerald-500/30 text-white rounded-tr-sm'
                      : 'bg-[#1D242B] border border-white/[0.08] text-zinc-100 rounded-tl-sm'
                  }`}
                >
                  <p className="m-0">{m.text}</p>
                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-zinc-400">
                    <span>{m.time || 'Now'}</span>
                    {m.from === 'user' && <CheckCheck className="w-3 h-3 text-sky-400" />}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="htm-chat-bubble flex justify-start">
                <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm bg-[#1D242B] border border-white/[0.08] inline-flex items-center gap-1.5">
                  <span className="typing-dot-1 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="typing-dot-2 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="typing-dot-3 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Chips */}
          <div className="px-3 py-2 bg-[#121215] border-t border-white/[0.06] flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => {
                  if (q === 'Book a free 30-min call') {
                    setOpen(false);
                    onOpenModal && onOpenModal('Book Free 30-Minute Call');
                  } else {
                    sendText(q);
                  }
                }}
                className="text-[11px] px-2.5 py-1 rounded-full bg-[#191920] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendText();
            }}
            className="p-2.5 bg-[#121215] border-t border-white/[0.08] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything (English or Roman Urdu)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-[#09090B] border border-white/10 focus:border-emerald-500 text-xs text-white placeholder-zinc-500 outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 border-t border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Switch to live WhatsApp ({COMPANY_INFO.formattedPhone})</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Bottom-right Launchers: Clean Page 10 Green "Chat on WhatsApp" Pill + AI Assistant Toggle */}
      <div className="chat-launcher-pos fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle HTM AI Assistant"
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#121215]/95 border border-white/15 hover:border-red-500/50 text-xs font-semibold text-zinc-200 hover:text-white shadow-xl backdrop-blur-md transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-red-400" />
          <span>AI Assistant</span>
        </button>

        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(5,150,105,0.4)] transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
