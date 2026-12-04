import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DesignCollection from './components/DesignCollection';
import VideoSamplesSection from './components/VideoSamplesSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import StickyMobileBar from './components/StickyMobileBar';
import OrderModal from './components/OrderModal';
import {
  AboutPage,
  ContactPage,
  TermsPage,
  PrivacyPage,
  RefundPolicyPage,
  DeliveryPolicyPage,
  SEOLandingPage
} from './components/LegalAndInfoPages';
import { SEO_LANDING_PAGES } from './data/siteData';

const ROUTE_META = {
  '/': {
    title: 'Indian Wedding Websites (₹1,999+) & Video Invites (₹1,499+) | WedWebStudio',
    desc: 'Interactive Indian wedding websites (₹1,999 / ₹3,999 / ₹9,999) & custom video invitations (₹1,499 / ₹2,999) delivered in 24–48 hours.'
  },
  '/designs': {
    title: 'Live Wedding Website Designs | WedWebStudio',
    desc: 'Explore live interactive wedding website designs for royal, traditional, and modern weddings.'
  },
  '/pricing': {
    title: 'Wedding Website (₹1,999+) & Video Invite (₹1,499+) Pricing | WedWebStudio',
    desc: 'Clear transparent pricing: Wedding Websites at ₹1,999, ₹3,999 & ₹9,999; Video Invitations at ₹1,499 & ₹2,999.'
  },
  '/reviews': {
    title: 'Couple Reviews & Testimonials | WedWebStudio',
    desc: 'Read real couple feedback on WedWebStudio wedding websites and video invitations.'
  },
  '/faq': {
    title: 'Wedding Website & Video Invite FAQs | WedWebStudio',
    desc: 'Answers on turnaround time, preview approval, updates, and WhatsApp sharing.'
  },
  '/about': {
    title: 'About WedWebStudio',
    desc: 'Mobile-first Indian wedding websites and video invitations delivered in 24–48 hours.'
  },
  '/contact': {
    title: 'Contact WedWebStudio',
    desc: 'Reach our team on WhatsApp or email 7 days a week.'
  },
  '/terms': {
    title: 'Terms & Conditions | WedWebStudio',
    desc: 'Terms of service for WedWebStudio wedding website and video invitation orders.'
  },
  '/privacy': {
    title: 'Privacy Policy | WedWebStudio',
    desc: 'How WedWebStudio protects couple details, photos, and guest RSVP responses.'
  },
  '/refund-policy': {
    title: 'Refund, Cancellation & Revision Policy | WedWebStudio',
    desc: 'Preview-first satisfaction, revision rounds, and refund guidelines.'
  },
  '/delivery-policy': {
    title: 'Delivery & Hosting Policy | WedWebStudio',
    desc: '24–48 hour delivery timelines, hosting validity, and QR code handover.'
  }
};

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname || '/');
  const [designCategory, setDesignCategory] = useState('All');
  const [orderOpen, setOrderOpen] = useState(false);
  const [orderDesign, setOrderDesign] = useState(null);
  const [orderVideo, setOrderVideo] = useState(null);
  const [orderTier, setOrderTier] = useState(null);

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (['/designs', '/pricing', '/reviews', '/faq'].includes(route)) {
      const sectionId = route.replace('/', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [route]);

  useEffect(() => {
    const seoKey = route.replace(/^\//, '');
    const seoPage = SEO_LANDING_PAGES[seoKey];
    const meta = ROUTE_META[route];

    document.title = seoPage?.seoTitle || meta?.title || ROUTE_META['/'].title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', seoPage?.seoDescription || meta?.desc || ROUTE_META['/'].desc);
    }
  }, [route]);

  const navigate = (path) => {
    if (['/designs', '/pricing', '/reviews', '/faq'].includes(path)) {
      const sectionId = path.replace('/', '');
      window.history.pushState({}, '', '/');
      setRoute('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    if (path !== route) {
      window.history.pushState({}, '', path);
      setRoute(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    if (route !== '/') {
      window.history.pushState({}, '', '/');
      setRoute('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openOrderModal = ({ design = null, video = null, tier = null } = {}) => {
    setOrderDesign(design);
    setOrderVideo(video);
    setOrderTier(tier);
    setOrderOpen(true);
  };

  const seoPageKey = route.replace(/^\//, '');
  const activeSeoPage = SEO_LANDING_PAGES[seoPageKey];

  const renderMainContent = () => {
    if (activeSeoPage) {
      return (
        <SEOLandingPage
          pageData={activeSeoPage}
          onBack={() => navigate('/')}
          onOpenOrder={() => openOrderModal()}
          onBrowseDesigns={() => scrollToSection('designs')}
        />
      );
    }

    switch (route) {
      case '/about':
        return <AboutPage onBack={() => navigate('/')} onOpenOrder={() => openOrderModal()} />;
      case '/contact':
        return <ContactPage onBack={() => navigate('/')} />;
      case '/terms':
        return <TermsPage onBack={() => navigate('/')} />;
      case '/privacy':
        return <PrivacyPage onBack={() => navigate('/')} />;
      case '/refund-policy':
        return <RefundPolicyPage onBack={() => navigate('/')} />;
      case '/delivery-policy':
        return <DeliveryPolicyPage onBack={() => navigate('/')} />;
      default:
        return (
          <>
            <Hero
              onBrowseDesigns={() => {
                setDesignCategory('All');
                scrollToSection('designs');
              }}
              onBrowseDestination={() => {
                setDesignCategory('Royal Bespoke');
                scrollToSection('designs');
              }}
              onBrowseVideos={() => scrollToSection('videos')}
              onOpenOrder={() => openOrderModal()}
            />
            <DesignCollection
              activeCategory={designCategory}
              onCategoryChange={setDesignCategory}
              onSelectDesign={(design) => openOrderModal({ design })}
            />
            <VideoSamplesSection
              onBookVideo={(video) => openOrderModal({ video })}
            />
            <FeaturesSection />
            <PricingSection
              onSelectTier={(tier) => openOrderModal({ tier })}
            />
            <TestimonialsSection />
            <FAQSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#161618] relative">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenOrder={() => openOrderModal()}
      />

      <main>{renderMainContent()}</main>

      <Footer
        onNavigate={navigate}
        onOpenOrder={() => openOrderModal()}
      />

      <StickyMobileBar
        onBrowseDesigns={() => scrollToSection('designs')}
        onOpenOrder={() => openOrderModal()}
      />

      <OrderModal
        isOpen={orderOpen}
        onClose={() => setOrderOpen(false)}
        initialDesign={orderDesign}
        initialVideo={orderVideo}
        initialTier={orderTier}
      />
    </div>
  );
}
