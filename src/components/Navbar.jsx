import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppLink, trackLead } from '../config/siteConfig';

export default function Navbar({ currentRoute, onNavigate, onOpenOrder }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Websites', target: 'designs' },
    { label: 'Video Invites', target: 'videos' },
    { label: 'Pricing', target: 'pricing' },
    { label: 'Reviews', target: 'reviews' },
    { label: 'FAQ', target: 'faq' }
  ];

  const handleLinkClick = (target) => {
    setMobileMenuOpen(false);
    if (currentRoute !== '/') {
      onNavigate('/');
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || currentRoute !== '/'
        ? 'bg-[#FBF9F5]/95 backdrop-blur-md shadow-sm py-3 border-b border-[#E8E2D8]'
        : 'bg-[#FBF9F5]/85 backdrop-blur-sm py-3.5'
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#161618] flex items-center justify-center text-[#C5A059] border border-[#C5A059]/40">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-heading text-2xl font-bold tracking-tight text-[#161618]">
              WedWeb<span className="text-[#A6803A] italic font-semibold">Studio</span>
            </span>
          </button>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item.target)}
                className="px-3.5 py-2 text-xs font-semibold text-[#4A453E] hover:text-[#161618] rounded-full hover:bg-[#F4EFE6] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href={getWhatsAppLink('Hi WedWebStudio, please make my wedding invitation website or video.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLead('Navbar Book Now', 'Navbar CTA')}
              className="px-5 py-2 text-xs font-bold text-white bg-[#161618] hover:bg-[#25D366] rounded-full transition-all flex items-center gap-1.5 group"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover:text-white fill-current" />
              <span>Book Now</span>
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-[#E8E2D8] bg-white text-[#161618] min-h-[42px] min-w-[42px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[64px] bg-[#FBF9F5] border-b border-[#E8E2D8] shadow-xl px-4 py-4 z-40">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item.target)}
                className="text-left px-4 py-2.5 text-sm font-semibold text-[#161618] hover:bg-[#F4EFE6] rounded-xl"
              >
                {item.label}
              </button>
            ))}
            <a
              href={getWhatsAppLink('Hi WedWebStudio, please make my wedding invitation website or video.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackLead('Mobile Menu Book on WhatsApp', 'Navbar CTA');
                setMobileMenuOpen(false);
              }}
              className="mt-2 py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
