import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight, MessageCircle } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'Live Demo', page: 'demo' },
    { label: 'Features', page: 'features' },
    { label: 'Portfolio', page: 'portfolio' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'Testimonials', page: 'testimonials' },
    { label: 'FAQ', page: 'faq' },
    { label: 'About', page: 'about' },
  ];

  const handleNavClick = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const section = document.getElementById(page);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-md py-3 border-b border-[#ECECEC]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B1B1B] to-[#333333] flex items-center justify-center text-[#C8A96A] shadow-md group-hover:scale-105 transition-transform duration-300 border border-[#C8A96A]/30">
              <Sparkles className="w-5 h-5 text-[#C8A96A] animate-pulse" />
            </div>
            <div>
              <span className="font-heading text-2xl font-bold tracking-tight text-[#1B1B1B] block leading-none">
                WedWeb<span className="text-[#C8A96A] italic font-normal">Studio</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#666666] font-sans font-medium block">
                ELEGANT WEDDING WEBSITES
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/80 backdrop-blur-md px-5 py-2 rounded-full border border-[#ECECEC] shadow-sm">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${
                  activePage === item.page
                    ? 'bg-[#1B1B1B] text-[#C8A96A] shadow-sm'
                    : 'text-[#666666] hover:text-[#1B1B1B] hover:bg-black/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-[#ECECEC] bg-white text-[#1B1B1B] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-all shadow-sm flex items-center justify-center"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 text-sm font-semibold text-[#1B1B1B] bg-[#C8A96A] hover:bg-[#EAD7AA] rounded-full transition-all duration-300 shadow-md flex items-center gap-2 group"
            >
              Get My Wedding Website
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-[#ECECEC] bg-white text-[#1B1B1B] hover:bg-gray-50 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[73px] bg-[#FAF8F5] border-b border-[#ECECEC] shadow-2xl px-6 py-6 transition-all animate-fade-up z-40">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`text-left px-4 py-3 text-base font-medium rounded-xl transition-all ${
                  activePage === item.page
                    ? 'bg-[#1B1B1B] text-[#C8A96A]'
                    : 'text-[#1B1B1B] hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-[#ECECEC] flex flex-col gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 text-center text-sm font-bold text-[#1B1B1B] bg-[#C8A96A] hover:bg-[#EAD7AA] rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Get My Wedding Website
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
