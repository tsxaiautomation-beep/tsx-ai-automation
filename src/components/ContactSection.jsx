import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { submitLead, validateLeadInput } from '../utils/submitLead';

const SEO_FOOTER_LINKS = [
  { label: 'AI Chatbots', path: '/ai-chatbots/' },
  { label: 'WhatsApp AI Agent', path: '/whatsapp-chatbot/' },
  { label: 'AI Voice Agents', path: '/ai-voice-agents/' },
  { label: 'n8n & Workflow Automation', path: '/workflow-automation/' },
  { label: 'AI-Powered Websites', path: '/ai-web-development/' },
  { label: 'AI Email Follow-Ups', path: '/ai-email-marketing/' },
  { label: 'Industries', path: '/industries/' },
  { label: 'Pricing', path: '/pricing/' },
  { label: 'Contact Us', path: '/contact/' },
];

export default function ContactSection({ onOpenModal, onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateLeadInput(form);
    if (validationError) {
      setStatus('error');
      setErrorMsg(validationError);
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      await submitLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim() || 'Quick inquiry from HTM AI Automation homepage form.',
        source: 'Homepage Quick Form',
        subjectPrefix: 'New HTM Website Lead',
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          `Could not send right now. Email us directly at ${COMPANY_INFO.email} or ${COMPANY_INFO.secondaryEmail}.`
      );
    }
  };

  const whatsappPrefillUrl = `https://wa.me/923363925950?text=${encodeURIComponent(
    `Hi HTM AI Automation! My name is ${form.name || 'a new client'} (${form.email || ''}). ${
      form.message || 'I would like to discuss automating my business.'
    }`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-20 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Tell us about your business + Email + WhatsApp Quick Form (ht.pdf Page 9) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-semibold text-red-400">
              <span>Direct Inquiry Desk</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Tell us about your business. We reply on WhatsApp & email.
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Send your project details below. Every inquiry goes directly to{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-red-400 underline underline-offset-4">
                {COMPANY_INFO.email}
              </a>{' '}
              and{' '}
              <a href={`mailto:${COMPANY_INFO.secondaryEmail}`} className="text-white hover:text-red-400 underline underline-offset-4">
                {COMPANY_INFO.secondaryEmail}
              </a>{' '}
              so our engineers respond fast.
            </p>

            <div className="pt-2 space-y-3 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <span>
                  {COMPANY_INFO.email} • {COMPANY_INFO.secondaryEmail}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  WhatsApp: {COMPANY_INFO.formattedPhone}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>Serving US, UK, Canada, UAE & Gulf Countries (EST / GMT / GST)</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="/contact/"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/contact/');
                  }
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300"
              >
                <span>Open dedicated Contact Us page</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Form Box */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#121215] border border-white/10 p-6 sm:p-8 shadow-2xl">
              {status === 'success' ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Sent to Our Team</h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    Thank you, {form.name}! Your message has been delivered to{' '}
                    <span className="text-zinc-200">{COMPANY_INFO.email}</span> and{' '}
                    <span className="text-zinc-200">{COMPANY_INFO.secondaryEmail}</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({ name: '', email: '', phone: '', message: '' });
                        setStatus('idle');
                      }}
                      className="htm-btn-secondary px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quick-name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        required
                        placeholder="e.g. Tariq Mahmood"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="quick-email" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="quick-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quick-phone" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="quick-phone"
                      type="tel"
                      required
                      placeholder="+92 3XX XXXXXXX or +1 / +44 / +971"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quick-message" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      What would you like to automate?
                    </label>
                    <textarea
                      id="quick-message"
                      rows={3}
                      placeholder="e.g. Official WhatsApp chatbot for orders, AI voice receptionist, n8n CRM sync, or AI-powered website..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none resize-none"
                    />
                  </div>

                  {status === 'error' && errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-200 space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                        <span>{errorMsg}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pl-6">
                        <a
                          href={whatsappPrefillUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Send instantly on WhatsApp</span>
                        </a>
                        <a
                          href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                            `Project Inquiry from ${form.name || 'Website Visitor'}`
                          )}&body=${encodeURIComponent(
                            `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
                          )}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open Email App</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full htm-btn-primary py-3.5 px-6 rounded-xl text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending to our email desk...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send message & get quote</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Ready to put your business on autopilot? Glow Card (ht.pdf Page 10) */}
        <div
          className="rounded-3xl p-8 sm:p-12 border border-red-500/35 text-center relative overflow-hidden"
          style={{
            background: 'radial-gradient(circle at top, rgba(225,29,72,0.18) 0%, #121215 68%)',
            boxShadow: '0 24px 70px rgba(225, 29, 72, 0.14)',
          }}
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="HTM AI Automation circular logo"
            width={64}
            height={64}
            className="w-16 h-16 rounded-full mx-auto mb-5 object-cover border-2 border-red-500/50 shadow-[0_0_24px_rgba(225,29,72,0.35)]"
          />

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
            Ready to put your business on autopilot?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
            Automate customer replies, lead qualification, voice calls, and CRM follow-ups cleanly within 7 to 14 days.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal && onOpenModal('Book Free 30-Minute Call')}
              className="htm-btn-primary px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold cursor-pointer"
            >
              Book a free 30-minute call
            </button>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm sm:text-base font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* 4 Info Columns below CTA buttons matching ht.pdf Page 10 */}
          <div className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left text-xs sm:text-sm">
            <div className="bg-[#09090B]/60 border border-white/[0.06] rounded-xl p-4">
              <div className="text-zinc-500 font-medium mb-1">WhatsApp</div>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-emerald-400 block"
              >
                {COMPANY_INFO.formattedPhone}
              </a>
            </div>

            <div className="bg-[#09090B]/60 border border-white/[0.06] rounded-xl p-4">
              <div className="text-zinc-500 font-medium mb-1">Email</div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-white font-semibold hover:text-red-400 block truncate"
              >
                {COMPANY_INFO.email}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                className="text-zinc-400 text-xs hover:text-red-400 block truncate mt-0.5"
              >
                {COMPANY_INFO.secondaryEmail}
              </a>
            </div>

            <div className="bg-[#09090B]/60 border border-white/[0.06] rounded-xl p-4">
              <div className="text-zinc-500 font-medium mb-1">Instagram</div>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-pink-400"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                <span>{COMPANY_INFO.instagramHandle}</span>
              </a>
            </div>

            <div className="bg-[#09090B]/60 border border-white/[0.06] rounded-xl p-4">
              <div className="text-zinc-500 font-medium mb-1">Markets Served</div>
              <div className="text-white font-semibold">US • UK • Canada • Gulf</div>
              <div className="text-zinc-400 text-xs mt-0.5">UAE, Saudi, Qatar & Worldwide</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection({ onNavigate }) {
  const handleLink = (e, path) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleAnchor = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onNavigate) {
      onNavigate(`/#${id}`);
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <footer className="bg-[#09090B] border-t border-white/[0.07] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src={COMPANY_INFO.logoUrl}
              alt="HTM AI Automation"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover border border-red-500/40"
            />
            <div>
              <div className="font-bold text-sm tracking-tight text-white uppercase">
                HTM <span className="text-red-500">AI AUTOMATION</span>
              </div>
              <div className="text-xs text-zinc-500">Automate today. Scale tomorrow.</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            <a href="/#services" onClick={(e) => handleAnchor(e, 'services')} className="hover:text-white">
              Services
            </a>
            <a href="/#how-it-works" onClick={(e) => handleAnchor(e, 'how-it-works')} className="hover:text-white">
              How it works
            </a>
            <a href="/pricing/" onClick={(e) => handleLink(e, '/pricing/')} className="hover:text-white">
              Pricing
            </a>
            <a href="/#faq" onClick={(e) => handleAnchor(e, 'faq')} className="hover:text-white">
              FAQ
            </a>
            <a href="/contact/" onClick={(e) => handleLink(e, '/contact/')} className="hover:text-white">
              Contact Us
            </a>
          </div>
        </div>

        {/* All SEO Routes Strip for Clean Discoverability */}
        <div className="pt-5 border-t border-white/[0.06] flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-500">
          {SEO_FOOTER_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLink(e, item.path)}
              className="hover:text-zinc-200 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} HTM AI Automation. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-zinc-300">
              {COMPANY_INFO.email}
            </a>
            <span>•</span>
            <a href={`mailto:${COMPANY_INFO.secondaryEmail}`} className="hover:text-zinc-300">
              {COMPANY_INFO.secondaryEmail}
            </a>
            <span>•</span>
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300"
            >
              {COMPANY_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
