import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Check,
  CheckCheck,
  Sparkles,
  Calendar,
  Mic,
  ShieldCheck,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const CONVERSATIONS = {
  en: {
    label: 'US & Canada',
    customerName: 'Daniel Brooks',
    channel: 'WhatsApp Business API',
    status: 'Booked • Saturday 3:00 PM EST',
    messages: [
      {
        from: 'user',
        time: '9:14 PM',
        text: "Hi, are you available this weekend? I'd like to book an appointment and ask about custom AI chatbots.",
      },
      {
        from: 'bot',
        time: '9:14 PM',
        text: 'Hi! Yes, our automated assistant replies 24/7 in seconds. We have open slots on Saturday at 11:00 AM, 3:00 PM, and 5:30 PM EST. Which works best?',
      },
      {
        from: 'user',
        time: '9:15 PM',
        text: 'Saturday at 3 PM works great. My name is Daniel Brooks.',
      },
      {
        from: 'bot',
        time: '9:15 PM',
        text: 'Booked for Daniel Brooks on Saturday at 3:00 PM. Your calendar invite is sent and lead synced to HubSpot.',
      },
    ],
  },
  gulf: {
    label: 'UK & Gulf',
    customerName: 'Tariq Al-Mansoor',
    channel: 'WhatsApp • Dubai & London',
    status: 'Qualified • AED Quote Sent',
    messages: [
      {
        from: 'user',
        time: '11:42 PM',
        text: 'Marhaba! We run a clinic group in Dubai and London — can you automate WhatsApp bookings in English and Arabic?',
      },
      {
        from: 'bot',
        time: '11:42 PM',
        text: 'Marhaba! Yes — our official Meta Cloud API bots handle English and Arabic 24/7, answer fee inquiries, and sync bookings directly to your calendar. How many locations do you manage?',
      },
      {
        from: 'user',
        time: '11:43 PM',
        text: 'Three branches (Dubai Marina, Abu Dhabi, and Mayfair). Can we launch within two weeks?',
      },
      {
        from: 'bot',
        time: '11:43 PM',
        text: 'Yes! Multi-branch clinic booking launches in 7–14 days with CRM syncing. Would tomorrow at 11:00 AM GST work for a 30-min call?',
      },
    ],
  },
  voice: {
    label: 'Voice Note',
    customerName: 'Sarah Mitchell',
    channel: 'Audio + AI Voice',
    status: 'Transcribed • Slot Reserved',
    messages: [
      {
        from: 'user',
        time: '10:08 PM',
        isVoice: true,
        duration: '0:14',
        transcript: '“Hi team, I saw your property listing in Toronto — can I schedule a private viewing tomorrow at 4 PM?”',
      },
      {
        from: 'bot',
        time: '10:08 PM',
        text: 'Got your voice note! Tomorrow at 4:00 PM is available. Shall I lock that viewing in and send the calendar invite on WhatsApp?',
      },
      {
        from: 'user',
        time: '10:09 PM',
        text: 'Yes please confirm it!',
      },
      {
        from: 'bot',
        time: '10:09 PM',
        text: 'Done! Viewing confirmed for tomorrow 4:00 PM. Reminder scheduled & CRM updated automatically.',
      },
    ],
  },
};

const TRUST_STRIP = [
  'Multilingual conversations',
  'Official WhatsApp Cloud API',
  'Understands voice notes',
  'Support after launch',
];

const INTEGRATIONS_MARQUEE = [
  'Official WhatsApp Cloud API',
  'OpenAI GPT-4o & Realtime',
  'Anthropic Claude',
  'n8n Self-Hosted Workflows',
  'Make.com Scenarios',
  'Zapier Pipelines',
  'HubSpot CRM',
  'GoHighLevel',
  'Shopify & WooCommerce',
  'Google Calendar Sync',
  'Stripe & Payment Links',
  'Twilio AI Voice',
];

export default function Hero({ onOpenModal, onNavigate }) {
  const [langMode, setLangMode] = useState('en');
  // Start with all 4 rendered so SSR HTML & search bots always receive full text
  const [visibleCount, setVisibleCount] = useState(4);
  const [isTyping, setIsTyping] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);
  const chatBodyRef = useRef(null);

  const activeConvo = CONVERSATIONS[langMode];

  // Sequential WhatsApp animation loop (pops in messages + real typing indicator)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCount(4);
      setIsTyping(false);
      return;
    }

    const timers = [];
    setVisibleCount(1);
    setIsTyping(true);

    // 1. Bot typing -> Bot reply 1
    timers.push(
      setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(2);
      }, 950)
    );

    // 2. Customer reply 2 arrives
    timers.push(
      setTimeout(() => {
        setVisibleCount(3);
      }, 2100)
    );

    // 3. Bot starts typing for reply 2
    timers.push(
      setTimeout(() => {
        setIsTyping(true);
      }, 2450)
    );

    // 4. Bot reply 2 arrives & calendar syncs
    timers.push(
      setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(4);
      }, 3550)
    );

    // 5. Pause so visitor reads cleanly, then loop again
    timers.push(
      setTimeout(() => {
        setReplaySeed((s) => s + 1);
      }, 9200)
    );

    return () => timers.forEach(clearTimeout);
  }, [langMode, replaySeed]);

  // Gently keep WhatsApp viewport scrolled to latest animated message
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [visibleCount, isTyping]);

  const handleModeChange = (mode) => {
    setLangMode(mode);
    setReplaySeed((s) => s + 1);
  };

  const handleHowItWorks = (e) => {
    e.preventDefault();
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onNavigate) {
      onNavigate('/#how-it-works');
    }
  };

  const displayedMessages = activeConvo.messages.slice(0, visibleCount);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#09090B] pt-10 pb-10 sm:pt-16 sm:pb-14 border-b border-white/[0.06]"
    >
      {/* Subtle Architectural Grid + Moving Crimson Aura */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 htm-grid-bg opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none htm-beam absolute -top-40 left-1/2 w-[860px] h-[460px] rounded-full blur-[135px]"
        style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.72) 0%, rgba(9,9,11,0) 72%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Headline, Value Prop & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Now onboarding clients worldwide</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-medium text-red-300">
                <Zap className="w-3.5 h-3.5 text-red-400" />
                <span>Replies in under 3s</span>
              </div>
            </div>

            {/* Single Primary H1 matching ht.pdf Page 1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-white leading-[1.07]">
              Never miss a customer again.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-500 to-red-500">
                Let AI handle it.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              WhatsApp AI agents, 24/7 AI voice receptionists, custom ChatGPT & Claude chatbots, and n8n CRM pipelines that reply in seconds, qualify every lead, and book appointments day and night — built for ambitious businesses across the US, UK, Canada, UAE, and Gulf countries.
            </p>

            {/* CTAs + Zero-Risk Guarantee Line */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal('Book Free 30-Minute Call')}
                  className="htm-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold cursor-pointer"
                >
                  <span>Book a free 30-minute call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#how-it-works"
                  onClick={handleHowItWorks}
                  className="htm-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold"
                >
                  <span>See how it works</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Free workflow audit
                </span>
                <span>• Fixed milestone price</span>
                <span>• You own your system & data</span>
              </div>
            </div>

            {/* 3 Key Metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 border-t border-white/[0.08] max-w-xl">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white">24/7</div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">Instant replies</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white">7 to 14 days</div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">Typical launch</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-white">Multilingual</div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">English, Arabic & more</div>
              </div>
            </div>
          </div>

          {/* Right Column — Live Animated WhatsApp Chat Mockup */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#121215] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_50px_rgba(16,185,129,0.08)] overflow-hidden">
              {/* WhatsApp Header */}
              <div className="px-4 py-3.5 bg-[#1B2428] border-b border-white/[0.08] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <img
                      src={COMPANY_INFO.logoUrl}
                      alt="HTM Assistant"
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-full object-cover border border-emerald-500/45"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#1B2428]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white leading-tight">
                      Your Business Assistant
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mt-0.5">
                      {isTyping ? (
                        <span className="font-semibold text-emerald-300 animate-pulse">
                          typing...
                        </span>
                      ) : (
                        <>
                          <span>online</span>
                          <span className="text-zinc-400">• {activeConvo.channel}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Scenario Selector */}
                <div className="inline-flex rounded-lg bg-[#0B1014] p-0.5 border border-white/10 text-[11px] font-medium">
                  {Object.entries(CONVERSATIONS).map(([key, cfg]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleModeChange(key)}
                      className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                        langMode === key
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* WhatsApp Dark Wallpaper Thread */}
              <div
                ref={chatBodyRef}
                className="p-4 space-y-3 h-[335px] overflow-y-auto scroll-smooth"
                style={{
                  backgroundColor: '#0B1014',
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              >
                {displayedMessages.map((msg, idx) => (
                  <div
                    key={`${langMode}-${replaySeed}-${idx}`}
                    className={`htm-chat-bubble flex ${msg.from === 'bot' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                        msg.from === 'bot'
                          ? 'bg-[#0D382F] border border-emerald-500/30 text-zinc-100 rounded-tr-sm'
                          : 'bg-[#1D242B] border border-white/[0.08] text-zinc-100 rounded-tl-sm'
                      }`}
                    >
                      {msg.isVoice ? (
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-emerald-400">
                            <Mic className="w-3.5 h-3.5 shrink-0" />
                            <div className="htm-voice-wave flex items-center gap-1 h-4 flex-1 text-emerald-400">
                              {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.95, 0.65, 0.8, 0.5, 0.7].map(
                                (h, bi) => (
                                  <span
                                    key={bi}
                                    style={{
                                      height: `${Math.round(h * 14)}px`,
                                      animationDelay: `${bi * 90}ms`,
                                    }}
                                  />
                                )
                              )}
                            </div>
                            <span className="text-[10px] font-mono text-zinc-300">{msg.duration}</span>
                          </div>
                          <p className="m-0 text-[11px] text-zinc-300 italic">{msg.transcript}</p>
                        </div>
                      ) : (
                        <p className="m-0">{msg.text}</p>
                      )}
                      <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-zinc-400">
                        <span>{msg.time}</span>
                        {msg.from === 'bot' && <CheckCheck className="w-3.5 h-3.5 text-sky-400" />}
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="htm-chat-bubble flex justify-end">
                    <div className="px-4 py-2.5 rounded-2xl rounded-tr-sm bg-[#0D382F] border border-emerald-500/30 inline-flex items-center gap-1.5">
                      <span className="typing-dot-1 w-1.5 h-1.5 rounded-full bg-emerald-300" />
                      <span className="typing-dot-2 w-1.5 h-1.5 rounded-full bg-emerald-300" />
                      <span className="typing-dot-3 w-1.5 h-1.5 rounded-full bg-emerald-300" />
                    </div>
                  </div>
                )}
              </div>

              {/* Card Bottom Telemetry Bar */}
              <div className="px-4 py-3 bg-[#151B1F] border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-medium">
                  <Calendar
                    className={`w-3.5 h-3.5 ${
                      visibleCount >= 4 ? 'text-emerald-400' : 'text-zinc-500'
                    }`}
                  />
                  <span className={visibleCount >= 4 ? 'text-emerald-300' : 'text-zinc-400'}>
                    {visibleCount >= 4 ? activeConvo.status : 'Qualifying lead in real time...'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReplaySeed((s) => s + 1)}
                    aria-label="Replay chat animation"
                    title="Replay animation"
                    className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal && onOpenModal('WhatsApp AI Agent Demo')}
                    className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Build mine</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Red Checkmark Capability Strip (ht.pdf Page 2 top) */}
        <div className="mt-10 pt-7 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {TRUST_STRIP.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300 font-medium"
            >
              <span className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/35 text-red-400 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3" />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Clean Scrolling Platforms & Stack Marquee */}
        <div className="mt-8 pt-6 border-t border-white/[0.05] relative overflow-hidden htm-marquee-wrap">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#09090B] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#09090B] to-transparent"
          />
          <div className="htm-marquee-track gap-3">
            {[...INTEGRATIONS_MARQUEE, ...INTEGRATIONS_MARQUEE].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.025] border border-white/[0.07] text-xs font-medium text-zinc-400 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
