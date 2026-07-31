import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveDemoShowcase from './components/LiveDemoShowcase';
import TrustedStats from './components/TrustedStats';
import Features from './components/Features';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import AboutSection from './components/AboutSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import LiveDemoModal from './components/LiveDemoModal';
import InquiryModal from './components/InquiryModal';
import { AboutPage, ContactPage, LegalPage } from './components/SecondaryPages';
import StickyWidgets from './components/StickyWidgets';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['home', 'demo', 'features', 'portfolio', 'pricing', 'testimonials', 'faq', 'about', 'contact', 'privacy', 'terms', 'refund'].includes(hash)) {
        setActivePage(hash);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (page) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1B1B1B] selection:bg-[#C8A96A] selection:text-white relative">
      {/* Sticky Top Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={handlePageChange}
      />

      {/* Main Streamlined Homepage & Router */}
      <main>
        {activePage === 'home' && (
          <>
            {/* 1. Hero Section */}
            <Hero />

            {/* 2. Live Demo Section */}
            <LiveDemoShowcase />

            {/* 3. Compact Trust Section */}
            <TrustedStats />

            {/* 4. Features Section */}
            <Features />

            {/* 5. Portfolio Section */}
            <Portfolio />

            {/* 6. Pricing Section */}
            <Pricing />

            {/* 7. Testimonials Section */}
            <Testimonials />

            {/* 8. FAQ Section */}
            <FAQ />

            {/* 9. About WedWebStudio Section */}
            <AboutSection />

            {/* Final CTA Banner */}
            <FinalCTA />
          </>
        )}

        {activePage === 'demo' && (
          <div className="pt-16">
            <LiveDemoShowcase />
          </div>
        )}

        {activePage === 'features' && (
          <div className="pt-16">
            <Features />
          </div>
        )}

        {activePage === 'portfolio' && (
          <div className="pt-16">
            <Portfolio />
          </div>
        )}

        {activePage === 'pricing' && (
          <div className="pt-16">
            <Pricing />
            <FAQ />
          </div>
        )}

        {activePage === 'testimonials' && (
          <div className="pt-16">
            <Testimonials />
          </div>
        )}

        {activePage === 'faq' && (
          <div className="pt-16">
            <FAQ />
          </div>
        )}

        {activePage === 'about' && (
          <AboutPage />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'privacy' && (
          <LegalPage
            title="Privacy Policy"
            lastUpdated="July 2026"
            content={
              <>
                <p>WedWebStudio is committed to protecting the privacy of our couples and their guests. We do not sell, lease, or distribute private guest phone numbers, RSVP logs, or photo uploads to any third party.</p>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B]">1. Information We Collect</h3>
                <p>We collect information provided directly by couples (event dates, venue locations, photos, contact numbers) and guest RSVPs (attendance status, dietary preferences).</p>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B]">2. Passcode Protection & Encryption</h3>
                <p>Couples may request passcode protection for their wedding website to ensure only invited guests have access to private event locations and photo albums.</p>
              </>
            }
          />
        )}

        {activePage === 'terms' && (
          <LegalPage
            title="Terms of Service"
            lastUpdated="July 2026"
            content={
              <>
                <p>By placing an order with WedWebStudio, you agree to our terms of service. All wedding websites remain active for 1 full year from delivery date (or lifetime for Royal packages).</p>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B]">1. Turnaround Time & Revisions</h3>
                <p>Starter and Premium website packages are delivered within 24 hours. Unlimited text and date revisions are included prior to your wedding day.</p>
              </>
            }
          />
        )}

        {activePage === 'refund' && (
          <LegalPage
            title="Refund & Satisfaction Policy"
            lastUpdated="July 2026"
            content={
              <>
                <p>WedWebStudio offers a 100% Satisfaction Guarantee. If you are not satisfied with your website draft within 48 hours of initial delivery, we offer a full refund minus domain registration fee.</p>
              </>
            }
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={handlePageChange} />

      {/* Interactive Modals & Widgets */}
      <LiveDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onOpenInquiry={() => {
          setIsDemoModalOpen(false);
          setIsInquiryModalOpen(true);
        }}
      />

      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
      />

      <StickyWidgets />
    </div>
  );
}
