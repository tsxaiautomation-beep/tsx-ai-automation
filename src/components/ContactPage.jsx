import React, { useState } from 'react';
import { COMPANY_INFO, CORE_SOLUTIONS } from '../data/companyData';
import { submitLead } from '../utils/submitLead';

export function ContactPage({ route, onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: 'Custom AI Chatbots & WhatsApp Bots',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleNav = (e, to) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(to);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      await submitLead({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        message: formData.message,
        source: 'HTM AI Automation — Dedicated Contact Us Page (/contact/)',
        subjectPrefix: 'New Contact Us Inquiry',
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        'Direct email delivery could not be verified automatically. Please use WhatsApp or click direct email below so we never miss your inquiry.'
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappDirect = `https://wa.me/923363925950?text=${encodeURIComponent(
    `Hello HTM AI Automation! Name: ${formData.name || '-'}, Email: ${formData.email || '-'}, Service: ${formData.service}. ${formData.message || ''}`
  )}`;

  const inputStyle = {
    width: '100%',
    padding: '13px 15px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(239,68,68,0.28)',
    color: '#FFFFFF',
    fontSize: '14.5px',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  };

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 700,
    color: '#E5E7EB',
    marginBottom: '6px',
    letterSpacing: '0.3px',
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Background Glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '-120px',
          width: '960px',
          height: '520px',
          marginLeft: '-480px',
          background: 'radial-gradient(closest-side, rgba(220,38,38,0.32), rgba(0,0,0,0))',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* HEADER + CONTACT FORM GRID */}
      <section
        aria-labelledby="contact-page-h1"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '44px 20px 64px',
          boxSizing: 'border-box',
        }}
      >
        <nav
          aria-label="Breadcrumb"
          style={{
            marginBottom: '22px',
            fontSize: '13px',
            color: '#9CA3AF',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <a href="/" onClick={(e) => handleNav(e, '/')} style={{ color: '#FCA5A5', fontWeight: 600 }}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span style={{ color: '#E5E7EB', fontWeight: 600 }}>Contact Us</span>
        </nav>

        <div style={{ maxWidth: '820px', marginBottom: '40px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(239,68,68,0.12)',
              border: '1px solid rgba(239,68,68,0.4)',
              borderRadius: '999px',
              padding: '6px 16px',
              fontSize: '11.5px',
              fontWeight: 700,
              color: '#FCA5A5',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 8px #EF4444' }} />
            {route.badge}
          </div>

          <h1
            id="contact-page-h1"
            style={{
              margin: '0 0 14px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(30px, 5vw, 54px)',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            {route.h1}
          </h1>

          <p style={{ margin: 0, fontSize: 'clamp(15px, 1.8vw, 18px)', lineHeight: 1.65, color: '#D1D5DB' }}>
            {route.heroLead}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'start',
          }}
        >
          {/* LEFT: CONTACT US FORM (Direct to tahir@htmaiautomation.com + htm69404@gmail.com) */}
          <div
            style={{
              background: 'linear-gradient(155deg, rgba(18, 14, 26, 0.94), rgba(9, 8, 13, 0.98))',
              border: '1px solid rgba(239,68,68,0.42)',
              borderRadius: '26px',
              padding: 'clamp(24px, 4vw, 36px)',
              boxShadow: '0 24px 70px rgba(220,38,38,0.18), inset 0 1px 0 rgba(255,255,255,0.08)',
              boxSizing: 'border-box',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '24px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '62px',
                    height: '62px',
                    borderRadius: '50%',
                    background: 'rgba(34,197,94,0.15)',
                    border: '1.5px solid rgba(34,197,94,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                  }}
                >
                  ✅
                </div>
                <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 800, color: '#FFFFFF' }}>
                  Message Sent to HTM AI Automation!
                </h2>
                <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: '#D1D5DB', maxWidth: '460px' }}>
                  Thank you, <strong style={{ color: '#FFFFFF' }}>{formData.name}</strong>! Your inquiry has been dispatched to{' '}
                  <strong style={{ color: '#FCA5A5' }}>{COMPANY_INFO.email}</strong> &amp;{' '}
                  <strong style={{ color: '#FCA5A5' }}>{COMPANY_INFO.secondaryEmail}</strong>. Our automation engineer will reply shortly.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '8px' }}>
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      background: 'linear-gradient(135deg, rgba(34,197,94,0.28), rgba(21,128,61,0.48))',
                      border: '1px solid rgba(34,197,94,0.55)',
                      color: '#FFFFFF',
                      padding: '12px 20px',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '14px',
                      textDecoration: 'none',
                    }}
                  >
                    Instant Reply on WhatsApp →
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        company: '',
                        service: 'Custom AI Chatbots & WhatsApp Bots',
                        message: '',
                      });
                    }}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      color: '#FFFFFF',
                      padding: '12px 20px',
                      borderRadius: '12px',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: 'pointer',
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <h2 style={{ margin: '0 0 6px', fontSize: '22px', fontWeight: 800, color: '#FFFFFF' }}>
                    Send Us a Direct Inquiry
                  </h2>
                  <p style={{ margin: 0, fontSize: '13.5px', color: '#9CA3AF' }}>
                    Every message goes directly to our founder &amp; engineering inbox ({COMPANY_INFO.email}).
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    style={{
                      background: 'rgba(239,68,68,0.14)',
                      border: '1px solid rgba(239,68,68,0.5)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      fontSize: '13px',
                      color: '#FECACA',
                      lineHeight: 1.5,
                    }}
                  >
                    {errorMsg}{' '}
                    <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: '#FFFFFF', fontWeight: 700, textDecoration: 'underline' }}>
                      Email {COMPANY_INFO.email} directly
                    </a>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                  <div>
                    <label htmlFor="cp-name" style={labelStyle}>Full Name *</label>
                    <input
                      id="cp-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Tahir / Ahmed Khan"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="cp-phone" style={labelStyle}>WhatsApp / Phone *</label>
                    <input
                      id="cp-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+92 336 3925950"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                  <div>
                    <label htmlFor="cp-email" style={labelStyle}>Email Address *</label>
                    <input
                      id="cp-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="cp-company" style={labelStyle}>Company / Website</label>
                    <input
                      id="cp-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Optional business name"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cp-service" style={labelStyle}>What Would You Like to Automate? *</label>
                  <select
                    id="cp-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    style={{ ...inputStyle, background: '#0E0B15' }}
                  >
                    <option value="Custom AI Chatbots & WhatsApp Bots">Custom AI Chatbots &amp; WhatsApp Business API Bots</option>
                    {CORE_SOLUTIONS.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="AI-Powered Website & E-Commerce Development">AI-Powered Website &amp; E-Commerce Development</option>
                    <option value="Complete Custom Automation Architecture">Complete Custom Automation Architecture</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cp-message" style={labelStyle}>Project Details &amp; Goals *</label>
                  <textarea
                    id="cp-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your business, daily inquiries, WhatsApp/website setup, or goals..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '15px 24px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #EF4444, #B91C1C)',
                    boxShadow: '0 10px 30px rgba(239,68,68,0.45)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '15.5px',
                    border: '1px solid rgba(254,202,202,0.25)',
                    cursor: loading ? 'wait' : 'pointer',
                  }}
                >
                  {loading ? 'Sending to HTM AI Team...' : 'Submit Contact Inquiry →'}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: OFFICIAL CONTACT CHANNELS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.88), rgba(9, 8, 14, 0.96))',
                border: '1px solid rgba(239,68,68,0.28)',
                borderRadius: '22px',
                padding: '24px',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#EF4444', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                OFFICIAL EMAIL INBOXES
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.35)',
                    color: '#FFFFFF',
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: 700, wordBreak: 'break-all' }}>{COMPANY_INFO.email}</span>
                  <span style={{ fontSize: '11.5px', color: '#FCA5A5' }}>Official Business Domain Email (Fastest Response)</span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#E5E7EB',
                  }}
                >
                  <span style={{ fontSize: '14.5px', fontWeight: 700, wordBreak: 'break-all' }}>{COMPANY_INFO.secondaryEmail}</span>
                  <span style={{ fontSize: '11.5px', color: '#9CA3AF' }}>Direct Support Gmail (All Form Copies Delivered Here Too)</span>
                </a>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.88), rgba(9, 8, 14, 0.96))',
                border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: '22px',
                padding: '24px',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#4ADE80', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                24/7 WHATSAPP &amp; CALL DESK
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    background: 'rgba(34,197,94,0.12)',
                    border: '1px solid rgba(34,197,94,0.35)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                  }}
                >
                  <span>WhatsApp 1: {COMPANY_INFO.formattedPhone}</span>
                  <span style={{ color: '#4ADE80', fontSize: '12px' }}>Chat →</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappUrl2}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#E5E7EB',
                    fontWeight: 600,
                  }}
                >
                  <span>WhatsApp 2: {COMPANY_INFO.formattedPhone2}</span>
                  <span style={{ color: '#4ADE80', fontSize: '12px' }}>Chat →</span>
                </a>
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    background: 'rgba(236,72,153,0.08)',
                    border: '1px solid rgba(236,72,153,0.3)',
                    color: '#F9A8D4',
                    fontWeight: 600,
                  }}
                >
                  <span>Instagram: {COMPANY_INFO.instagramHandle}</span>
                  <span style={{ fontSize: '12px' }}>Open →</span>
                </a>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.88), rgba(9, 8, 14, 0.96))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '22px',
                padding: '22px 24px',
                fontSize: '13.8px',
                lineHeight: 1.6,
                color: '#D1D5DB',
              }}
            >
              <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '6px' }}>
                Service Regions &amp; Working Hours
              </strong>
              Serving Pakistan (<strong>Karachi, Lahore, Islamabad</strong>) and international businesses across the{' '}
              <strong>USA, UK, UAE, Saudi Arabia &amp; Europe</strong> — 24/7 automated monitoring &amp; fast consultation scheduling.
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FAQ */}
      {route.faqs && route.faqs.length > 0 && (
        <section
          aria-labelledby="contact-faq-heading"
          style={{
            borderTop: '1px solid rgba(239,68,68,0.15)',
            background: '#07060A',
            padding: 'clamp(48px, 6vw, 76px) 20px',
          }}
        >
          <div style={{ maxWidth: '940px', margin: '0 auto' }}>
            <h2
              id="contact-faq-heading"
              style={{
                margin: '0 0 24px',
                textAlign: 'center',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(22px, 3.6vw, 34px)',
                color: '#FFFFFF',
              }}
            >
              Questions Before Reaching Out
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {route.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <article
                    key={faq.question}
                    style={{
                      background: 'linear-gradient(145deg, rgba(16,14,24,0.88), rgba(9,8,14,0.96))',
                      border: isOpen ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(239,68,68,0.2)',
                      borderRadius: '18px',
                      overflow: 'hidden',
                    }}
                  >
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '18px 22px',
                          background: 'transparent',
                          border: 'none',
                          color: '#FFFFFF',
                          fontSize: '16px',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{faq.question}</span>
                        <span style={{ color: '#EF4444', fontSize: '20px', flexShrink: 0 }}>
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                    </h3>
                    <div
                      style={{
                        display: isOpen ? 'block' : 'none',
                        padding: '0 22px 18px',
                        fontSize: '14.5px',
                        lineHeight: 1.65,
                        color: '#D1D5DB',
                      }}
                    >
                      {faq.answer}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
