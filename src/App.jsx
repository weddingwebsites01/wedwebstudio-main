import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedStats from './components/TrustedStats';
import WhyChooseUs from './components/WhyChooseUs';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import InteractiveCustomizer from './components/InteractiveCustomizer';
import Features from './components/Features';
import LiveDemoShowcase from './components/LiveDemoShowcase';
import TemplateCollection from './components/TemplateCollection';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import ComparisonTable from './components/ComparisonTable';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BlogPreview from './components/BlogPreview';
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
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);

  // Hash route listener for deep links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['home', 'templates', 'features', 'pricing', 'portfolio', 'blog', 'about', 'contact', 'faq', 'privacy', 'terms', 'refund'].includes(hash)) {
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
        onOpenInquiry={() => setIsInquiryModalOpen(true)}
      />

      {/* Main View Router */}
      <main>
        {activePage === 'home' && (
          <>
            <Hero
              onOpenDemo={() => setIsDemoModalOpen(true)}
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
            />
            <TrustedStats />
            <WhyChooseUs onOpenInquiry={() => setIsInquiryModalOpen(true)} />
            <BeforeAfterSlider />
            <InteractiveCustomizer onOpenInquiry={() => setIsInquiryModalOpen(true)} />
            <Features />
            <LiveDemoShowcase onOpenDemo={() => setIsDemoModalOpen(true)} />
            <TemplateCollection
              onOpenDemo={() => setIsDemoModalOpen(true)}
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
            />
            <HowItWorks onOpenInquiry={() => setIsInquiryModalOpen(true)} />
            <Pricing onOpenInquiry={() => setIsInquiryModalOpen(true)} />
            <ComparisonTable />
            <Portfolio onOpenDemo={() => setIsDemoModalOpen(true)} />
            <Testimonials />
            <FAQ />
            <BlogPreview onSelectPost={(post) => setSelectedBlogPost(post)} />
            <FinalCTA onOpenInquiry={() => setIsInquiryModalOpen(true)} />
          </>
        )}

        {activePage === 'templates' && (
          <div className="pt-16">
            <TemplateCollection
              onOpenDemo={() => setIsDemoModalOpen(true)}
              onOpenInquiry={() => setIsInquiryModalOpen(true)}
            />
            <LiveDemoShowcase onOpenDemo={() => setIsDemoModalOpen(true)} />
          </div>
        )}

        {activePage === 'features' && (
          <div className="pt-16">
            <Features />
            <ComparisonTable />
          </div>
        )}

        {activePage === 'pricing' && (
          <div className="pt-16">
            <Pricing onOpenInquiry={() => setIsInquiryModalOpen(true)} />
            <ComparisonTable />
            <FAQ />
          </div>
        )}

        {activePage === 'portfolio' && (
          <div className="pt-16">
            <Portfolio onOpenDemo={() => setIsDemoModalOpen(true)} />
            <Testimonials />
          </div>
        )}

        {activePage === 'blog' && (
          <div className="pt-16">
            <BlogPreview onSelectPost={(post) => setSelectedBlogPost(post)} />
          </div>
        )}

        {activePage === 'about' && (
          <AboutPage onOpenInquiry={() => setIsInquiryModalOpen(true)} />
        )}

        {activePage === 'contact' && (
          <ContactPage onOpenInquiry={() => setIsInquiryModalOpen(true)} />
        )}

        {activePage === 'faq' && (
          <div className="pt-16">
            <FAQ />
          </div>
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
                <p>By placing an order with WedWebStudio, you agree to our terms of service. All wedding websites remain active for 1 full year from delivery date (or lifetime for Bespoke packages).</p>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B]">1. Turnaround Time & Revisions</h3>
                <p>Save-the-Date orders are delivered within 24 hours. Full Wedding Website Suites are delivered within 48 hours. Unlimited text and date revisions are included prior to your wedding day.</p>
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
                <p>WedWebStudio offers a 100% Satisfaction Guarantee. If you are not satisfied with your website design draft within 48 hours of initial delivery, we offer a full refund minus domain registration fee.</p>
              </>
            }
          />
        )}
      </main>

      {/* Blog Article Reader Modal */}
      {selectedBlogPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-up">
          <div className="bg-white max-w-2xl w-full p-8 rounded-3xl max-h-[85vh] overflow-y-auto border border-[#ECECEC] relative">
            <button
              onClick={() => setSelectedBlogPost(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 hover:bg-red-500 hover:text-white transition-colors text-xs font-bold"
            >
              ✕
            </button>
            <span className="px-3 py-1 bg-[#C8A96A] text-[#1B1B1B] text-[10px] font-bold uppercase rounded-full">
              {selectedBlogPost.tag}
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#1B1B1B] mt-4 mb-2">
              {selectedBlogPost.title}
            </h2>
            <p className="text-xs text-gray-500 mb-6">{selectedBlogPost.date} • {selectedBlogPost.readTime}</p>
            <img
              src={selectedBlogPost.image}
              alt={selectedBlogPost.title}
              className="w-full aspect-[16/9] object-cover rounded-2xl mb-6"
            />
            <div className="text-sm text-[#666666] font-light leading-relaxed space-y-4">
              <p>{selectedBlogPost.excerpt}</p>
              <p>Planning a wedding in 2026 requires balancing rich traditional Indian warmth with modern digital convenience. When sending digital save-the-dates, ensure your venue GPS links are verified and multi-event dress code recommendations are clearly highlighted for outstation relatives.</p>
              <p>For more personalized advice, reach out to our WedWebStudio wedding design team directly on WhatsApp.</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer
        setActivePage={handlePageChange}
        onOpenInquiry={() => setIsInquiryModalOpen(true)}
      />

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

      <StickyWidgets onOpenInquiry={() => setIsInquiryModalOpen(true)} />
    </div>
  );
}
