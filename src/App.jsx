import React, { useState, useEffect, useCallback } from 'react';
import SparklingStarsCanvas from './components/SparklingStarsCanvas';
import { AnnouncementBar, Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ToolsStrip, NumbersBand, IndustriesBand, HubDiagram } from './components/ToolsStrip';
import { BeforeAfter, ServicesSection } from './components/ServicesSection';
import { CaseStudiesAndTestimonials } from './components/CaseStudiesAndTestimonials';
import { ProcessSection, WhySection, FaqSection } from './components/ProcessSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ContactPage } from './components/ContactPage';
import { ContactSection, FooterSection } from './components/ContactSection';
import { ConsultationModal, MobileBottomBar } from './components/ConsultationModal';
import AiChatWidget from './components/AiChatWidget';
import { getRouteConfig, normalizePath, buildSchemaGraph, SITE_URL } from './data/seoPages';

export default function App({ initialPath = '/' }) {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(initialPath));
  const [modalOpen, setModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const route = getRouteConfig(currentPath);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hashPart] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');

    if (targetPath !== currentPath) {
      window.history.pushState({}, '', targetPath + (hashPart ? `#${hashPart}` : ''));
      setCurrentPath(targetPath);
    } else if (hashPart) {
      window.history.pushState({}, '', `${targetPath}#${hashPart}`);
    }

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPath]);

  // Listen to browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep <head> SEO tags synchronized when navigating between routes on client
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${route.path}`;
    document.title = route.title;

    const setMeta = (selector, attrName, attrVal) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attrName, attrVal);
    };

    setMeta('meta[name="description"]', 'content', route.description);
    setMeta('meta[name="keywords"]', 'content', route.keywords);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:title"]', 'content', route.title);
    setMeta('meta[property="og:description"]', 'content', route.description);
    setMeta('meta[name="twitter:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', route.title);
    setMeta('meta[name="twitter:description"]', 'content', route.description);

    const schemaScript = document.getElementById('seo-schema');
    if (schemaScript) {
      schemaScript.textContent = JSON.stringify(buildSchemaGraph(route.path));
    }
  }, [route]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: '#050508',
      color: '#FFFFFF',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      boxSizing: 'border-box',
      overflowX: 'clip',
      paddingBottom: '60px',
      position: 'relative',
    }}>
      {/* Dynamic Sparkling Stars Cosmic Background */}
      <SparklingStarsCanvas />

      {/* STICKY HEADER */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        boxSizing: 'border-box',
      }}>
        <AnnouncementBar onOpenModal={handleOpenModal} />
        <Navbar onOpenModal={handleOpenModal} onNavigate={navigate} currentPath={route.path} />
      </header>

      <main id="main-content">
        {route.id === 'home' ? (
          <>
            <Hero onOpenModal={handleOpenModal} onNavigate={navigate} />
            <ToolsStrip />
            <NumbersBand />
            <IndustriesBand onNavigate={navigate} />
            <HubDiagram />
            <BeforeAfter />
            <ServicesSection onNavigate={navigate} />
            <CaseStudiesAndTestimonials onOpenModal={handleOpenModal} onNavigate={navigate} />
            <ProcessSection />
            <WhySection onNavigate={navigate} />
            <FaqSection onNavigate={navigate} />
            <ContactSection onOpenModal={handleOpenModal} />
          </>
        ) : route.id === 'contact' ? (
          <ContactPage route={route} onNavigate={navigate} />
        ) : (
          <>
            <ServiceDetailPage route={route} onOpenModal={handleOpenModal} onNavigate={navigate} />
            <ContactSection onOpenModal={handleOpenModal} />
          </>
        )}
      </main>

      <FooterSection onNavigate={navigate} />

      {/* MOBILE BOTTOM ACTION BAR */}
      <MobileBottomBar onOpenModal={handleOpenModal} />

      {/* LIVE AI AGENT CHATBOT WIDGET */}
      <AiChatWidget onOpenModal={handleOpenModal} />

      {/* CONSULTATION MODAL */}
      <ConsultationModal isOpen={modalOpen} onClose={handleCloseModal} />

      {/* SCROLL TO TOP BUTTON */}
      <button
        className={`scroll-top-btn${showScrollTop ? ' visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </div>
  );
}
