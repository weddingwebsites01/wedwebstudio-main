import React from 'react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import { ArrowRight, MessageCircle, Sparkles, Eye } from 'lucide-react';

export default function Hero() {
  const WHATSAPP_LINK = getWhatsAppLink();

  const handleScrollToDemos = (e) => {
    e.preventDefault();
    const demoSection = document.getElementById('demos') || document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[85vh] lg:min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-center bg-[#FAF8F5]">
      {/* Background Image - Couple on the right, soft drapes on the left */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="WedWebStudio Beautiful Wedding Websites"
          className="w-full h-full object-cover object-right md:object-center"
          loading="eager"
        />
        {/* Soft subtle overlay focused on left/center text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/85 to-[#FAF8F5]/50 md:to-transparent" />
        <div className="absolute inset-0 bg-[#FAF8F5]/30 md:hidden" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Clean Hero Layout */}
        <div className="max-w-2xl text-left">
          {/* Worldwide Pricing Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#C8A96A]/40 text-[#1B1B1B] shadow-sm mb-6 animate-fade-up backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1B1B1B]">
              Starting at ₹1,999 / $25 USD
            </span>
          </div>

          {/* Headline - Uniform font & solid black color */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-[#1B1B1B] tracking-tight leading-[1.18] mb-6">
            Your Wedding Deserves More Than a Digital Invitation.
          </h1>

          {/* Supporting Text */}
          <p className="text-lg sm:text-xl text-[#444444] font-normal leading-relaxed mb-8">
            {SITE_CONFIG.supportingText}
          </p>

          {/* Conversion CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-md sm:max-w-none">
            <a
              href="#demos"
              onClick={handleScrollToDemos}
              className="px-8 py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-semibold text-base rounded-full shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex items-center justify-center gap-3 group border border-transparent hover:border-[#C8A96A]"
            >
              <Eye className="w-4 h-4 text-[#C8A96A] group-hover:text-[#1B1B1B] transition-colors" />
              Explore Live Demos
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-base rounded-full border border-transparent shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <MessageCircle className="w-5 h-5 text-[#1B1B1B]" />
              Create My Wedding Website
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
