import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight, MessageCircle } from 'lucide-react';

export default function Navbar({ onOpenInquiry, activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    { label: 'Templates', page: 'templates' },
    { label: 'Features', page: 'features' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'Portfolio', page: 'portfolio' },
    { label: 'Blog', page: 'blog' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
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
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md shadow-md py-3 border-b border-[#ECECEC]'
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
                LUXURY DIGITAL INVITATIONS
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/70 backdrop-blur-md px-5 py-2 rounded-full border border-[#ECECEC] shadow-sm">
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
              href="https://wa.me/919876543210?text=Hi%20WedWebStudio,%20I'd%20like%20to%20inquire%20about%20a%20luxury%20wedding%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-[#ECECEC] bg-white text-[#1B1B1B] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-all shadow-sm"
              title="Chat with Wedding Designer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
            </a>
            <button
              onClick={onOpenInquiry}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1B1B1B] hover:bg-[#C8A96A] hover:text-[#1B1B1B] rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 group border border-transparent hover:border-[#C8A96A]/50"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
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
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3.5 text-center text-sm font-bold text-white bg-[#1B1B1B] hover:bg-[#C8A96A] hover:text-[#1B1B1B] rounded-xl transition-all shadow-md"
              >
                Get Started Now
              </button>
              <a
                href="https://wa.me/919876543210?text=Hi%20WedWebStudio,%20I'd%20like%20to%20inquire%20about%20a%20luxury%20wedding%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 text-center text-sm font-semibold text-[#1B1B1B] bg-white border border-[#ECECEC] rounded-xl flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Wedding Concierge
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
