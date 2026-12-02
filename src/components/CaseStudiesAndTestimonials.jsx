import React from 'react';
import { Star, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, TESTIMONIALS } from '../data/companyData';

export function CaseStudiesAndTestimonials({ onOpenModal, onNavigate }) {
  const handleLinkClick = (e, href) => {
    if (onNavigate && href) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      style={{
        position: 'relative',
        borderTop: '1px solid rgba(239,68,68,0.15)',
        background: '#050508',
      }}
    >
      {/* Subtle Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '120px',
          width: '800px',
          height: '450px',
          marginLeft: '-400px',
          background: 'radial-gradient(closest-side, rgba(220,38,38,0.14), rgba(0,0,0,0))',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: '1240px',
          margin: '0 auto',
          padding: 'clamp(64px, 8vw, 96px) 20px',
          boxSizing: 'border-box',
        }}
      >
        {/* CASE STUDIES HEADER */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '780px',
            margin: '0 auto 52px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              color: '#EF4444',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 10px #EF4444' }} />
            PROVEN CLIENT RESULTS
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#EF4444', boxShadow: '0 0 10px #EF4444' }} />
          </div>
          <h2
            id="case-studies-heading"
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(26px, 4.5vw, 48px)',
              lineHeight: 1.15,
              letterSpacing: '-1.2px',
              color: '#FFFFFF',
            }}
          >
            Real ROI engineered by{' '}
            <span style={{ background: 'linear-gradient(180deg,#FFFFFF,#EF4444)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              HTM AI Automation
            </span>
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 'clamp(14.5px, 1.8vw, 17px)',
              color: '#9CA3AF',
              lineHeight: 1.65,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            See how businesses across Real Estate, E-Commerce, and B2B Supply cut response times from hours to seconds and scale revenue autonomously.
          </p>
        </div>

        {/* CASE STUDIES GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '24px',
          }}
        >
          {CASE_STUDIES.map((study) => (
            <article
              key={study.client}
              style={{
                background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.88) 0%, rgba(9, 8, 14, 0.96) 100%)',
                border: '1px solid rgba(239, 68, 68, 0.24)',
                borderRadius: '24px',
                padding: '30px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '22px',
                boxShadow: '0 18px 45px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#FCA5A5',
                      background: 'rgba(239,68,68,0.12)',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      border: '1px solid rgba(239,68,68,0.3)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.6px',
                    }}
                  >
                    {study.industry}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      color: '#4ADE80',
                      background: 'rgba(34,197,94,0.12)',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      border: '1px solid rgba(34,197,94,0.35)',
                    }}
                  >
                    {study.badge}
                  </span>
                </div>

                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: '21px',
                    color: '#FFFFFF',
                    letterSpacing: '-0.3px',
                  }}
                >
                  {study.client}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.8px', lineHeight: 1.6 }}>
                  <p style={{ margin: 0, color: '#9CA3AF' }}>
                    <strong style={{ color: '#F87171' }}>Challenge: </strong>
                    {study.challenge}
                  </p>
                  <p style={{ margin: 0, color: '#E5E7EB' }}>
                    <strong style={{ color: '#4ADE80' }}>HTM Solution: </strong>
                    {study.solution}
                  </p>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '10px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {study.results.map((res, rIdx) => (
                    <div
                      key={rIdx}
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(239,68,68,0.18)',
                        padding: '12px 6px',
                        borderRadius: '14px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: '15px', fontWeight: 800, color: '#FFFFFF' }}>
                        {res.value}
                      </div>
                      <div style={{ fontSize: '10.5px', color: '#9CA3AF', marginTop: '4px', lineHeight: 1.25 }}>
                        {res.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  onClick={onOpenModal}
                  style={{
                    flex: '1 1 150px',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #EF4444, #B91C1C)',
                    border: '1px solid rgba(254,202,202,0.25)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Build Similar System</span>
                  <ArrowUpRight size={15} />
                </button>
                <a
                  href={study.href}
                  onClick={(e) => handleLinkClick(e, study.href)}
                  style={{
                    padding: '11px 14px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#E5E7EB',
                    fontWeight: 600,
                    fontSize: '13px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  Details →
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* TESTIMONIALS SECTION */}
        <div
          id="reviews"
          aria-labelledby="reviews-heading"
          style={{
            marginTop: 'clamp(64px, 8vw, 96px)',
            paddingTop: 'clamp(48px, 6vw, 72px)',
            borderTop: '1px solid rgba(239,68,68,0.15)',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              maxWidth: '760px',
              margin: '0 auto 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.35)',
                borderRadius: '999px',
                padding: '5px 14px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#4ADE80',
              }}
            >
              <ShieldCheck size={14} />
              <span>5.0 / 5.0 Rated International AI Engineering Agency</span>
            </div>
            <h2
              id="reviews-heading"
              style={{
                margin: 0,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(24px, 4vw, 42px)',
                lineHeight: 1.15,
                letterSpacing: '-1px',
                color: '#FFFFFF',
              }}
            >
              Trusted by Global Founders &amp; Operations Teams
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '22px',
            }}
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                style={{
                  background: 'linear-gradient(145deg, rgba(16, 14, 24, 0.85) 0%, rgba(9, 8, 14, 0.95) 100%)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: '22px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '18px',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FBBF24' }} aria-label={`${t.rating} out of 5 stars`}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#FBBF24" stroke="#FBBF24" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: '#E5E7EB' }}>
                    “{t.quote}”
                  </blockquote>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #EF4444, #7F1D1D)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '14px',
                      color: '#FFFFFF',
                      flexShrink: 0,
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#FFFFFF' }}>{t.name}</div>
                    <div style={{ fontSize: '12.5px', color: '#9CA3AF' }}>
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
