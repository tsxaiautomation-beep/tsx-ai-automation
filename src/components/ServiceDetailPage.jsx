import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Sparkles,
  Layers,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { SEO_ROUTES } from '../data/seoPages';
import Reveal from './Reveal';

export default function ServiceDetailPage({ route, onOpenModal, onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const relatedRoutes = SEO_ROUTES.filter((r) => r.id !== 'home' && r.id !== route.id);

  const handleLink = (e, path) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#09090B] text-zinc-100">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[760px] h-[380px] rounded-full opacity-20 blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.7) 0%, rgba(9,9,11,0) 72%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </a>
            <span className="text-zinc-600">/</span>
            <span style={{ color: '#E5E7EB', fontWeight: 600 }}>{route.shortLabel}</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-semibold uppercase tracking-wider text-red-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{route.badge}</span>
          </div>

          {/* Single Page H1 */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl">
            {route.h1}
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-3xl">
            {route.heroLead}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onOpenModal && onOpenModal(route.shortLabel)}
              className="htm-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold cursor-pointer"
            >
              <span>Book a free 30-minute call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/contact/"
              onClick={(e) => handleLink(e, '/contact/')}
              className="htm-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold"
            >
              <span>Request fixed quote</span>
            </a>
          </div>

          {/* Highlights Strip */}
          {route.highlights && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/[0.08]">
              {route.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl bg-[#121215] border border-white/[0.08] p-4"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-white">{h.metric}</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-1">{h.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DELIVERABLES */}
      {route.deliverables && (
        <section className="py-14 sm:py-16 border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-2">
              <Layers className="w-4 h-4" />
              <span>What We Engineer</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-8">
              Included in {route.shortLabel}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {route.deliverables.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 60}>
                  <div className="htm-card p-6 space-y-2 h-full">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-red-500/15 border border-red-500/35 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                        <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* USE CASES & LAUNCH TIMELINE */}
      <section className="py-14 sm:py-16 border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {route.useCases && (
            <div className="lg:col-span-7 rounded-2xl bg-[#121215] border border-white/[0.08] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>Real Business Applications</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-5">
                How Teams Use {route.shortLabel}
              </h2>
              <ul className="space-y-3.5">
                {route.useCases.map((uc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-red-500/15 text-red-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {route.processNote && (
            <div
              className="lg:col-span-5 rounded-2xl p-6 sm:p-8 border border-red-500/35 flex flex-col justify-between"
              style={{
                background: 'linear-gradient(155deg, rgba(225,29,72,0.14) 0%, #121215 70%)',
              }}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-3">
                  <Clock className="w-4 h-4" />
                  <span>Fast Deployment Guarantee</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  From Call to Live System
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">{route.processNote}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal && onOpenModal(`${route.shortLabel} Audit`)}
                className="w-full htm-btn-primary py-3 px-5 rounded-xl text-sm font-semibold cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Schedule Free Architecture Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ROUTE FAQS */}
      {route.faqs && route.faqs.length > 0 && (
        <section className="py-14 sm:py-16 border-b border-white/[0.06]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-6">
              Frequently Asked Questions — {route.shortLabel}
            </h2>
            <div className="space-y-3">
              {route.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-[#121215] border border-white/[0.08] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-red-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* RELATED SERVICES INTERNAL LINKS */}
      <section className="py-14 sm:py-16 border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-6">
            Explore Other HTM AI Systems
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {relatedRoutes.map((rel) => (
              <a
                key={rel.id}
                href={rel.path}
                onClick={(e) => handleLink(e, rel.path)}
                className="htm-card p-4 flex items-center justify-between gap-2 group"
              >
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">
                    {rel.shortLabel}
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{rel.navLabel}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-red-400 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
