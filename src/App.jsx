import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import LiveDemoShowcase from './components/LiveDemoShowcase';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import WeddingGuides from './components/WeddingGuides';
import AboutSection from './components/AboutSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyWidgets from './components/StickyWidgets';
import { AboutPage, ContactPage, LegalPage } from './components/SecondaryPages';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['home', 'how-it-works', 'features', 'demos', 'pricing', 'testimonials', 'faq', 'guides', 'about', 'contact', 'privacy', 'terms', 'refund'].includes(hash)) {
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

      {/* Main Streamlined Conversion Homepage */}
      <main>
        {activePage === 'home' && (
          <>
            {/* 1. Hero Section */}
            <Hero />

            {/* 2. How It Works */}
            <HowItWorks />

            {/* 3. Everything Your Guests Need in One Seamless Digital Suite */}
            <Features />

            {/* 4. Demos (Explore Our Signature Wedding Websites) */}
            <LiveDemoShowcase />

            {/* 5. Prices */}
            <Pricing />

            {/* 6. Trusted by 750+ Happy Couples */}
            <Testimonials />

            {/* 7. FAQ Section */}
            <FAQ />

            {/* 8. SEO Planning & Etiquette Guides */}
            <WeddingGuides />

            {/* 9. About WedWebStudio Section */}
            <AboutSection />

            {/* 10. Final CTA Banner */}
            <FinalCTA />
          </>
        )}

        {activePage === 'how-it-works' && (
          <div className="pt-16">
            <HowItWorks />
          </div>
        )}

        {activePage === 'features' && (
          <div className="pt-16">
            <Features />
          </div>
        )}

        {activePage === 'demos' && (
          <div className="pt-16">
            <LiveDemoShowcase />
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

        {activePage === 'guides' && (
          <div className="pt-16">
            <WeddingGuides />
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
            lastUpdated="August 2026"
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
            lastUpdated="August 2026"
            content={
              <>
                <p>By placing an order with WedWebStudio, you agree to our terms of service. All wedding websites remain active for 1 full year from delivery date (or lifetime for Luxury packages).</p>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B]">1. Turnaround Time & Revisions</h3>
                <p>Elegant and Personalized website packages are delivered within 24 hours. Unlimited text and date revisions are included prior to your wedding day.</p>
              </>
            }
          />
        )}

        {activePage === 'refund' && (
          <LegalPage
            title="Refund & Satisfaction Policy"
            lastUpdated="August 2026"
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

      {/* Sticky Widgets */}
      <StickyWidgets />
    </div>
  );
}
