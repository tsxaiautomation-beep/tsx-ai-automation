import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  CheckCircle2,
  Send,
  Loader2,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { submitLead, validateLeadInput } from '../utils/submitLead';

const TOPIC_OPTIONS = [
  'Book Free 30-Minute Call',
  'WhatsApp AI Agent (Official Cloud API)',
  'Growth Package Inquiry',
  'Starter Package Inquiry',
  'Custom Automation Inquiry',
  'AI Voice & Call Agent',
  'AI-Powered Website / E-Commerce',
];

export function ConsultationModal({ isOpen, onClose, initialTopic = '' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: initialTopic || TOPIC_OPTIONS[0],
    notes: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrorMsg('');
      if (initialTopic) {
        setForm((prev) => ({ ...prev, topic: initialTopic }));
      }
    }
  }, [isOpen, initialTopic]);

  if (!isOpen) return null;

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
        service: form.topic,
        message: form.notes.trim() || `Requested 30-minute consultation (${form.topic}).`,
        source: `Consultation Modal (${form.topic})`,
        subjectPrefix: '30-Min Consultation Request',
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          `Could not send request. Please email ${COMPANY_INFO.email} or WhatsApp ${COMPANY_INFO.formattedPhone}.`
      );
    }
  };

  const whatsappUrl = `https://wa.me/923363925950?text=${encodeURIComponent(
    `Hi HTM AI Automation! I booked a call for ${form.topic}. Name: ${form.name || ''}, Email: ${
      form.email || ''
    }. ${form.notes || ''}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Book a free 30-minute call"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#121215] border border-white/15 p-6 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {status === 'success' ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Request Delivered to Our Team</h3>
            <p className="text-sm text-zinc-400">
              Sent to <span className="text-zinc-200">{COMPANY_INFO.email}</span> and{' '}
              <span className="text-zinc-200">{COMPANY_INFO.secondaryEmail}</span>. We will reach out shortly via WhatsApp and email.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Now</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="htm-btn-secondary px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="flex items-center gap-3 pr-8">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="HTM AI Automation"
                width={38}
                height={38}
                className="w-9 h-9 rounded-full object-cover border border-red-500/40"
              />
              <div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  Book a free 30-minute call
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Sends straight to {COMPANY_INFO.email} & {COMPANY_INFO.secondaryEmail}
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="modal-name" className="block text-xs font-semibold text-zinc-300 mb-1">
                Your Name *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="modal-email" className="block text-xs font-semibold text-zinc-300 mb-1">
                  Email Address *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-xs font-semibold text-zinc-300 mb-1">
                  WhatsApp / Phone *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  placeholder="+92 3XX XXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-topic" className="block text-xs font-semibold text-zinc-300 mb-1">
                Focus Area / Plan
              </label>
              <input
                id="modal-topic"
                type="text"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-notes" className="block text-xs font-semibold text-zinc-300 mb-1">
                What would you like to automate?
              </label>
              <textarea
                id="modal-notes"
                rows={3}
                placeholder="Briefly describe your workflow, channels (WhatsApp, calls, website), or goals..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-red-500 text-sm text-white placeholder-zinc-600 outline-none resize-none"
              />
            </div>

            {status === 'error' && errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-200 space-y-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 ml-6 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Continue on WhatsApp Now</span>
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full htm-btn-primary py-3 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending request...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Request Free Architecture Call</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function MobileBottomBar({ onOpenModal }) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#09090B]/95 backdrop-blur-lg border-t border-white/10 px-3 py-2.5 flex items-center gap-2.5">
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Chat on WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={() => onOpenModal && onOpenModal('Book Free 30-Minute Call')}
        className="flex-1 htm-btn-primary py-2.5 px-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Calendar className="w-4 h-4" />
        <span>Book a free call</span>
      </button>
    </div>
  );
}

export default ConsultationModal;
