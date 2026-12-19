import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight, Mail, MessageCircle, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function AnnouncementBar() {
  // Intentionally clean per ht.pdf global minimalist layout
  return null;
}

const SERVICE_LINKS = [
  { label: 'WhatsApp AI Agent', path: '/whatsapp-chatbot/', tag: 'Cloud API' },
  { label: 'AI Voice & Call Agents', path: '/ai-voice-agents/', tag: '24/7 Calls' },
  { label: 'Custom AI Chatbots', path: '/ai-chatbots/', tag: 'RAG & Web' },
  { label: 'n8n & Make Automation', path: '/workflow-automation/', tag: 'CRM Sync' },
  { label: 'AI-Powered Websites', path: '/ai-web-development/', tag: 'Stores & Apps' },
  { label: 'AI Email Follow-Ups', path: '/ai-email-marketing/', tag: 'Nurture' },
];

export function Navbar({ onOpenModal, onNavigate, currentPath = '/' }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setServicesOpen(false);
  }, [currentPath]);

  const handleRoute = (e, path) => {
    if (e) e.preventDefault();
    setDrawerOpen(false);
    setServicesOpen(false);
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleAnchor = (e, id, fallbackPath = '/') => {
    if (e) e.preventDefault();
    setDrawerOpen(false);
    setServicesOpen(false);
    if (currentPath === '/') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (onNavigate) {
      onNavigate(fallbackPath === '/' ? `/#${id}` : fallbackPath);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        style={{
          width: '100%',
          background: scrolled ? 'rgba(9, 9, 11, 0.92)' : 'rgba(9, 9, 11, 0.72)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
          transition: 'background 0.2s ease, border-color 0.2s ease',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleRoute(e, '/')}
            className="flex items-center gap-3 group shrink-0"
            aria-label="HTM AI Automation Home"
          >
            <img
              src={COMPANY_INFO.logoUrl}
              alt="HTM AI Automation logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover border border-red-500/40 shadow-[0_0_16px_rgba(225,29,72,0.28)] group-hover:border-red-500 transition-colors"
            />
            <span className="font-bold text-sm sm:text-base tracking-tight text-white uppercase">
              HTM <span className="text-red-500">AI AUTOMATION</span>
            </span>
          </a>

          {/* Desktop Center/Right Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-400">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <a
                href="/#services"
                onClick={(e) => handleAnchor(e, 'services')}
                className="inline-flex items-center gap-1 hover:text-white transition-colors py-2"
              >
                Services <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </a>

              {servicesOpen && (
                <div
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-[#121215] border border-white/10 rounded-xl p-2 shadow-2xl">
                    {SERVICE_LINKS.map((item) => (
                      <a
                        key={item.path}
                        href={item.path}
                        onClick={(e) => handleRoute(e, item.path)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <span>{item.label}</span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                          {item.tag}
                        </span>
                      </a>
                    ))}
                    <div className="border-t border-white/10 mt-1.5 pt-1.5">
                      <a
                        href="/industries/"
                        onClick={(e) => handleRoute(e, '/industries/')}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-zinc-400 hover:text-white hover:bg-white/5"
                      >
                        <span>Industries We Serve</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/#how-it-works"
              onClick={(e) => handleAnchor(e, 'how-it-works')}
              className="hover:text-white transition-colors"
            >
              How it works
            </a>

            <a
              href="/pricing/"
              onClick={(e) => handleRoute(e, '/pricing/')}
              className={`hover:text-white transition-colors ${currentPath === '/pricing/' ? 'text-white' : ''}`}
            >
              Pricing
            </a>

            <a
              href="/contact/"
              onClick={(e) => handleRoute(e, '/contact/')}
              className={`hover:text-white transition-colors ${currentPath === '/contact/' ? 'text-red-400 font-semibold' : ''}`}
            >
              Contact Us
            </a>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenModal && onOpenModal('Book Free 30-Min Call')}
              className="hidden sm:inline-flex items-center gap-2 htm-btn-primary text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Book a free call
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/10 hover:border-red-500/40 text-zinc-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {/* Precision Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-red-400 transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </nav>

      {/* High-Contrast Opaque Slide-Down Drawer */}
      {drawerOpen && (
        <div
          className="htm-chat-bubble fixed inset-x-0 top-16 bottom-0 z-[60] border-t border-white/15 shadow-2xl overflow-y-auto"
          style={{ backgroundColor: '#0A0A0E' }}
          role="dialog"
          aria-label="Site Navigation Menu"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-28 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3 px-1">
                Core Sections
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Home Overview', path: '/' },
                  { label: 'Three Core Systems', id: 'services' },
                  { label: 'How It Works (4 Steps)', id: 'how-it-works' },
                  { label: 'Missed Inquiry Cost Calculator', id: 'calculator' },
                  { label: 'Pricing & Scope', path: '/pricing/' },
                  { label: 'FAQs', id: 'faq' },
                  { label: 'Contact Us', path: '/contact/' },
                ].map((item) => {
                  const isActive = item.path && currentPath === item.path;
                  return (
                    <a
                      key={item.label}
                      href={item.path || `/#${item.id}`}
                      onClick={(e) => (item.path ? handleRoute(e, item.path) : handleAnchor(e, item.id))}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
                        isActive
                          ? 'bg-[#2A1016] text-white border-red-500/60 shadow-[0_0_20px_rgba(225,29,72,0.18)]'
                          : 'bg-[#131318] text-zinc-100 border-white/[0.08] hover:border-red-500/45 hover:bg-[#191920]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3 px-1">
                AI Solutions & Industries
              </div>
              <div className="flex flex-col gap-2">
                {SERVICE_LINKS.map((item) => {
                  const isActive = currentPath === item.path;
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleRoute(e, item.path)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
                        isActive
                          ? 'bg-[#2A1016] text-white border-red-500/60'
                          : 'bg-[#131318] text-zinc-100 border-white/[0.08] hover:border-red-500/45 hover:bg-[#191920]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/25">
                          {item.tag}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                      </span>
                    </a>
                  );
                })}
                <a
                  href="/industries/"
                  onClick={(e) => handleRoute(e, '/industries/')}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
                    currentPath === '/industries/'
                      ? 'bg-[#2A1016] text-white border-red-500/60'
                      : 'bg-[#131318] text-zinc-100 border-white/[0.08] hover:border-red-500/45 hover:bg-[#191920]'
                  }`}
                >
                  <span>Industries We Serve</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            <div className="bg-[#131318] border border-white/12 rounded-2xl p-5 flex flex-col justify-between gap-4 h-fit">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">
                  Direct Global Desk
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  Timezone-aligned AI automation & web systems for businesses across the USA, UK, Canada, UAE, Saudi Arabia, Qatar & worldwide.
                </p>
                <div className="space-y-2.5 text-xs text-zinc-100 font-medium">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0A0A0E] border border-white/[0.07] hover:border-red-500/40"
                  >
                    <Mail className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">{COMPANY_INFO.email}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0A0A0E] border border-white/[0.07] hover:border-red-500/40"
                  >
                    <Mail className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">{COMPANY_INFO.secondaryEmail}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0A0A0E] border border-white/[0.07] hover:border-emerald-500/40"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp {COMPANY_INFO.formattedPhone}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0A0A0E] border border-white/[0.07] hover:border-pink-500/40"
                  >
                    <Instagram className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span>Instagram {COMPANY_INFO.instagramHandle}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenModal && onOpenModal('Book Free 30-Min Call');
                }}
                className="w-full htm-btn-primary py-3 px-4 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Book a free 30-minute call
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
