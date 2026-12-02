import React, { useState } from 'react';
import { SEO_ROUTES } from '../data/seoPages';
import { COMPANY_INFO } from '../data/companyData';

export function ServiceDetailPage({ route, onOpenModal, onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const relatedRoutes = SEO_ROUTES.filter((r) => r.id !== 'home' && r.id !== route.id);

  const handleNav = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Background Glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '-100px',
          width: '960px',
          height: '520px',
          marginLeft: '-480px',
          background: 'radial-gradient(closest-side, rgba(220,38,38,0.32), rgba(0,0,0,0))',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* HERO SECTION */}
      <section
        aria-labelledby="subpage-h1"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '44px 20px 56px',
          boxSizing: 'border-box',
        }}
      >
        {/* Semantic Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '22px', fontSize: '13px', color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <a href="/" onClick={(e) => handleNav(e, '/')} style={{ color: '#FCA5A5', fontWeight: 600 }}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span style={{ color: '#E5E7EB', fontWeight: 600 }}>{route.shortLabel}</span>
        </nav>

        <div style={{ maxWidth: '880px' }}>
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
              marginBottom: '18px',
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 8px #EF4444' }} />
            {route.badge}
          </div>

          <h1
            id="subpage-h1"
            style={{
              margin: '0 0 18px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(30px, 5vw, 56px)',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            {route.h1}
          </h1>

          <p
            style={{
              margin: '0 0 28px',
              fontSize: 'clamp(15.5px, 1.9vw, 18.5px)',
              lineHeight: 1.65,
              color: '#D1D5DB',
            }}
          >
            {route.heroLead}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
            <button
              onClick={onOpenModal}
              style={{
                background: 'linear-gradient(135deg, #EF4444, #B91C1C)',
                boxShadow: '0 12px 36px rgba(239,68,68,0.45)',
                color: '#FFFFFF',
                padding: '15px 30px',
                borderRadius: '14px',
                fontWeight: 700,
                fontSize: '15.5px',
                border: '1px solid rgba(254,202,202,0.3)',
                cursor: 'pointer',
              }}
            >
              Book Free 30-Min Consultation →
            </button>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                border: '1px solid rgba(34,197,94,0.45)',
                background: 'rgba(34,197,94,0.12)',
                color: '#FFFFFF',
                padding: '15px 26px',
                borderRadius: '14px',
                fontWeight: 700,
                fontSize: '15px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Chat on WhatsApp ({COMPANY_INFO.formattedPhone})
            </a>
          </div>
        </div>

        {/* KEY HIGHLIGHTS */}
        {route.highlights && (
          <div
            style={{
              marginTop: '44px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '16px',
            }}
          >
            {route.highlights.map((h) => (
              <div
                key={h.label}
                style={{
                  background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.9), rgba(9, 8, 14, 0.96))',
                  border: '1px solid rgba(239,68,68,0.26)',
                  borderRadius: '18px',
                  padding: '22px 20px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontWeight: 800,
                    fontSize: '30px',
                    background: 'linear-gradient(180deg, #FFFFFF, #EF4444)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  {h.metric}
                </div>
                <div style={{ fontSize: '13px', color: '#9CA3AF', marginTop: '6px', fontWeight: 600 }}>{h.label}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* DELIVERABLES */}
      {route.deliverables && (
        <section
          aria-labelledby="deliverables-heading"
          style={{
            borderTop: '1px solid rgba(239,68,68,0.15)',
            background: '#07060A',
            padding: 'clamp(52px, 7vw, 84px) 20px',
          }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2
              id="deliverables-heading"
              style={{
                margin: '0 0 32px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(24px, 4vw, 40px)',
                color: '#FFFFFF',
                letterSpacing: '-1px',
              }}
            >
              What HTM AI Automation Engineers for You
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {route.deliverables.map((item) => (
                <article
                  key={item.title}
                  style={{
                    background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.88), rgba(9, 8, 14, 0.96))',
                    border: '1px solid rgba(239,68,68,0.22)',
                    borderRadius: '22px',
                    padding: '28px',
                  }}
                >
                  <h3 style={{ margin: '0 0 10px', fontSize: '19px', fontWeight: 800, color: '#FFFFFF' }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: '#9CA3AF' }}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* USE CASES & BILINGUAL OVERVIEW */}
      {route.useCases && (
        <section
          aria-labelledby="usecases-heading"
          style={{
            borderTop: '1px solid rgba(239,68,68,0.15)',
            background: '#050508',
            padding: 'clamp(52px, 7vw, 84px) 20px',
          }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'start' }}>
            <div>
              <h2
                id="usecases-heading"
                style={{
                  margin: '0 0 20px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(22px, 3.5vw, 34px)',
                  color: '#FFFFFF',
                }}
              >
                Real Business Use Cases &amp; ROI
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {route.useCases.map((uc, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'flex-start',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                    }}
                  >
                    <span style={{ color: '#4ADE80', fontWeight: 800, flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#E5E7EB' }}>{uc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(155deg, rgba(239,68,68,0.16), rgba(10,8,14,0.95) 75%)',
                border: '1px solid rgba(239,68,68,0.4)',
                borderRadius: '24px',
                padding: '32px',
              }}
            >
              <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#FCA5A5', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                FAST LAUNCH GUARANTEE
              </div>
              <h3 style={{ margin: '0 0 12px', fontSize: '22px', fontWeight: 800, color: '#FFFFFF' }}>
                Turnkey Engineering in 7–14 Days
              </h3>
              <p style={{ margin: '0 0 22px', fontSize: '15px', lineHeight: 1.65, color: '#E5E7EB' }}>
                {route.processNote}
              </p>
              <button
                onClick={onOpenModal}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #EF4444, #B91C1C)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '14px 20px',
                  fontWeight: 700,
                  fontSize: '15px',
                  cursor: 'pointer',
                }}
              >
                Get Custom Blueprint &amp; Quote →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* PAGE-SPECIFIC FAQ SECTION */}
      {route.faqs && route.faqs.length > 0 && (
        <section
          aria-labelledby="subpage-faq-heading"
          style={{
            borderTop: '1px solid rgba(239,68,68,0.15)',
            background: '#07060A',
            padding: 'clamp(52px, 7vw, 84px) 20px',
          }}
        >
          <div style={{ maxWidth: '940px', margin: '0 auto' }}>
            <h2
              id="subpage-faq-heading"
              style={{
                margin: '0 0 28px',
                textAlign: 'center',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(24px, 4vw, 38px)',
                color: '#FFFFFF',
              }}
            >
              Frequently Asked Questions — {route.shortLabel}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
                          padding: '20px 24px',
                          background: 'transparent',
                          border: 'none',
                          color: '#FFFFFF',
                          fontSize: '16.5px',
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
                        padding: '0 24px 20px',
                        fontSize: '14.8px',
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

      {/* RELATED SOLUTIONS INTERNAL LINKING */}
      <section
        aria-labelledby="related-heading"
        style={{
          borderTop: '1px solid rgba(239,68,68,0.15)',
          background: '#050508',
          padding: 'clamp(44px, 6vw, 72px) 20px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2
            id="related-heading"
            style={{
              margin: '0 0 24px',
              fontSize: '22px',
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            Explore All HTM AI Automation Solutions
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
            {relatedRoutes.map((rel) => (
              <a
                key={rel.id}
                href={rel.path}
                onClick={(e) => handleNav(e, rel.path)}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(239,68,68,0.22)',
                  borderRadius: '16px',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  color: '#FFFFFF',
                }}
              >
                <span style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>{rel.shortLabel} →</span>
                <span style={{ fontSize: '12.5px', color: '#9CA3AF', lineHeight: 1.4 }}>{rel.navLabel} Services</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
