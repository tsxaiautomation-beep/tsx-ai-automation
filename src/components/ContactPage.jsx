import React, { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { submitLead, validateLeadInput } from '../utils/submitLead';

const SERVICE_OPTIONS = [
  'WhatsApp AI Agent (Official Cloud API)',
  'Custom Website / RAG AI Chatbot',
  '24/7 AI Voice & Call Agent',
  'n8n / Make.com / CRM Automation',
  'AI-Powered Website / E-Commerce Store',
  'AI Email Follow-Ups & Lead Nurturing',
  'Full Business AI Suite (Custom)',
];

export default function ContactPage({ route, onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleLink = (e, path) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateLeadInput(form);
    if (validationError) {
      setStatus('error');
      setErrorMsg(validationError);
      return;
    }
    if (!form.message.trim()) {
      setStatus('error');
      setErrorMsg('Please briefly describe what you would like to automate.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      await submitLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        service: form.service,
        message: form.message.trim(),
        source: 'Contact Us Page (/contact/)',
        subjectPrefix: 'Contact Us Submission',
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          `Submission failed. Please email us directly at ${COMPANY_INFO.email} or ${COMPANY_INFO.secondaryEmail}.`
      );
    }
  };

  const whatsappDirect = `https://wa.me/923363925950?text=${encodeURIComponent(
    `Hi HTM AI Automation! Name: ${form.name || 'Client'}, Email: ${form.email || ''}, Service: ${
      form.service
    }. Details: ${form.message || 'Interested in automating my business.'}`
  )}`;

  return (
    <div className="bg-[#09090B] text-zinc-100">
      {/* Header Banner */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-14 border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full opacity-20 blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.7) 0%, rgba(9,9,11,0) 72%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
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
            <span className="text-white font-semibold">Contact Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-semibold uppercase tracking-wider text-red-400">
            <span>{route?.badge || 'GLOBAL AI AUTOMATION DESK'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-[1.1]">
            {route?.h1 || 'Contact HTM AI Automation'}
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-3xl leading-relaxed">
            {route?.heroLead ||
              `Reach our engineers directly for AI chatbots, WhatsApp Cloud API agents, AI voice receptionists, n8n workflows, and AI-powered web systems. Every inquiry is delivered straight to ${COMPANY_INFO.email} and ${COMPANY_INFO.secondaryEmail}.`}
          </p>
        </div>
      </section>

      {/* Main Contact Form + Direct Channels */}
      <section className="py-14 sm:py-16 border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#121215] border border-white/10 p-6 sm:p-8 shadow-2xl">
            {status === 'success' ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-white">Inquiry Received Successfully</h2>
                <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{form.name}</strong>! Your submission has been sent directly to{' '}
                  <strong className="text-zinc-200">{COMPANY_INFO.email}</strong> and{' '}
                  <strong className="text-zinc-200">{COMPANY_INFO.secondaryEmail}</strong>. Our engineering team usually responds within 15–30 minutes.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Also message us on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        service: SERVICE_OPTIONS[0],
                        message: '',
                      });
                      setStatus('idle');
                    }}
                    className="htm-btn-secondary px-5 py-3 rounded-xl text-sm font-medium cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="text-xl font-bold text-white">Send a Project Inquiry</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Routes immediately to {COMPANY_INFO.email} & {COMPANY_INFO.secondaryEmail}.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@business.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+92 3XX XXXXXXX or international"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Company / Website (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      placeholder="e.g. yourbrand.com"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#121215] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about your current customer inquiry volume, tools (Shopify, HubSpot, Sheets, WhatsApp), and what you want to automate..."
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
                        href={whatsappDirect}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                          `${form.service} Inquiry — ${form.name || 'Client'}`
                        )}&body=${encodeURIComponent(
                          `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`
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
                      <span>Delivering message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry to Email Desk</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="htm-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                <Mail className="w-4 h-4" />
                <span>Direct Email Channels</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-zinc-500">Official Business Email</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-base font-bold text-white hover:text-red-400 break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">Primary Gmail Desk</div>
                  <a
                    href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                    className="text-base font-bold text-white hover:text-red-400 break-all"
                  >
                    {COMPANY_INFO.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="htm-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Line</span>
              </div>
              <div className="space-y-2.5 text-sm">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-white font-semibold hover:bg-emerald-500/20 transition-colors"
                >
                  <span>WhatsApp: {COMPANY_INFO.formattedPhone}</span>
                  <span className="text-xs text-emerald-400">Chat Now</span>
                </a>
              </div>
            </div>

            <div className="htm-card p-6 space-y-3 text-sm">
              <div className="flex items-center gap-2.5 text-zinc-200 font-semibold">
                <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400"
                >
                  Instagram: {COMPANY_INFO.instagramHandle}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-300">
                <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                <span>Serving US, UK, Canada, UAE & Gulf Markets (EST • GMT • GST)</span>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-300">
                <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>24/7 Automated Desk & Global Monitoring</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-400 pt-2 border-t border-white/[0.06]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Fixed milestone quotes delivered within 24 hours of discovery.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Page FAQs matching Schema */}
      {route?.faqs && route.faqs.length > 0 && (
        <section className="py-14 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-6">
              Frequently Asked Contact & Onboarding Questions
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
    </div>
  );
}
