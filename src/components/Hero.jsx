import React, { useState } from 'react';
import { ArrowRight, Check, CheckCheck, Sparkles, Calendar, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const CONVERSATIONS = {
  en: {
    customerName: 'Daniel Brooks',
    channel: 'WhatsApp Business API',
    status: 'Booked • Saturday 3:00 PM',
    messages: [
      {
        from: 'user',
        time: '9:14 PM',
        text: "Hi, are you available this weekend? I'd like to book an appointment and ask about custom AI chatbots.",
      },
      {
        from: 'bot',
        time: '9:14 PM',
        text: 'Hi! Yes, we reply 24/7 in seconds. We have open slots on Saturday at 11:00 AM, 3:00 PM, and 5:30 PM. Which works best for you?',
      },
      {
        from: 'user',
        time: '9:15 PM',
        text: 'Saturday at 3 PM works great. My name is Daniel Brooks.',
      },
      {
        from: 'bot',
        time: '9:15 PM',
        text: 'Confirmed for Daniel Brooks on Saturday at 3:00 PM. Your calendar invite is sent and our CRM lead record is updated.',
      },
    ],
  },
  ur: {
    customerName: 'Saad Mahmood',
    channel: 'WhatsApp Voice + Text',
    status: 'Qualified • Demo Sent',
    messages: [
      {
        from: 'user',
        time: '11:42 PM',
        text: 'Salam! Humein apne business ke liye WhatsApp chatbot banwana hai, price aur launch time kya hoga?',
      },
      {
        from: 'bot',
        time: '11:42 PM',
        text: 'Wa Alaikum Assalam! Starter WhatsApp & website AI bot 3–7 days mein live ho jata hai. Apka business kis industry mein hai (Restaurant, Clinic, E-Commerce ya Real Estate)?',
      },
      {
        from: 'user',
        time: '11:43 PM',
        text: 'Ecommerce store hai, Shopify orders tracking aur customer support automate karni hai.',
      },
      {
        from: 'bot',
        time: '11:43 PM',
        text: 'Perfect! Hum Shopify order lookup + English/Roman Urdu support connect kar sakte hain. Free 30-min call kal book karein?',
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

export default function Hero({ onOpenModal, onNavigate }) {
  const [langMode, setLangMode] = useState('en');
  const activeConvo = CONVERSATIONS[langMode];

  const handleHowItWorks = (e) => {
    e.preventDefault();
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onNavigate) {
      onNavigate('/#how-it-works');
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#09090B] pt-10 pb-12 sm:pt-16 sm:pb-16 border-b border-white/[0.06]"
    >
      {/* Subtle Top Crimson Aura per ht.pdf */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[440px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.7) 0%, rgba(9,9,11,0) 72%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Green-dot Global Onboarding Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Now onboarding clients worldwide</span>
            </div>

            {/* Single Primary H1 matching ht.pdf Page 1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08]">
              Never miss a customer again.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-500 to-red-500">
                Let AI handle it.
              </span>
            </h1>

            {/* Subtitle naturally blending global + Pakistan/Karachi SEO */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              WhatsApp AI agents, AI voice receptionists, custom AI chatbots, and CRM dashboards that reply in seconds, save every lead, and book appointments day and night, in the language your customers use — engineered by an AI automation agency serving Karachi, Pakistan, and clients worldwide.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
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

            {/* 3 Inline Key Metrics */}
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
                <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">English, Urdu and more</div>
              </div>
            </div>
          </div>

          {/* Right Column — Your Business Assistant Live Preview Card (ht.pdf Page 1) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#121215] border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Mockup Header */}
              <div className="px-4 py-3.5 bg-[#16161B] border-b border-white/[0.07] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={COMPANY_INFO.logoUrl}
                    alt="HTM Assistant"
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover border border-red-500/40"
                  />
                  <div>
                    <div className="text-sm font-semibold text-white leading-tight">
                      Your Business Assistant
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>online</span>
                      <span className="text-zinc-500">• {activeConvo.channel}</span>
                    </div>
                  </div>
                </div>

                {/* Language Switcher for Interactive Preview */}
                <div className="inline-flex rounded-lg bg-[#09090B] p-0.5 border border-white/10 text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => setLangMode('en')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      langMode === 'en' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangMode('ur')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      langMode === 'ur' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Roman Urdu
                  </button>
                </div>
              </div>

              {/* Conversation Thread */}
              <div className="p-4 space-y-3 bg-[#0D0D10]">
                {activeConvo.messages.map((msg, idx) => (
                  <div
                    key={`${langMode}-${idx}`}
                    className={`flex ${msg.from === 'bot' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                        msg.from === 'bot'
                          ? 'bg-[#1F1216] border border-red-500/25 text-zinc-100 rounded-br-sm'
                          : 'bg-[#19191E] border border-white/[0.08] text-zinc-200 rounded-bl-sm'
                      }`}
                    >
                      <p className="m-0">{msg.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-zinc-500">
                        <span>{msg.time}</span>
                        {msg.from === 'bot' && <CheckCheck className="w-3 h-3 text-emerald-400" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Card Bottom Sync Bar */}
              <div className="px-4 py-3 bg-[#151519] border-t border-white/[0.07] flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-zinc-300 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-red-400" />
                  <span>{activeConvo.status}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal('WhatsApp AI Agent Demo')}
                  className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Get yours</span>
                </button>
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
      </div>
    </section>
  );
}
