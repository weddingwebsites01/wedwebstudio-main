import React from 'react';
import { Play, ArrowRight, MessageCircle, Sparkles } from 'lucide-react';

export default function Hero() {
  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";
  const DEMO_URL = "https://demo.wedwebstudio.in/";

  return (
    <section className="relative min-h-[85vh] lg:min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-center bg-[#FAF8F5]">
      {/* Background Image - Couple on the right, soft drapes on the left */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="India's Most Beautiful Wedding Websites"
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
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#C8A96A]/40 text-[#1B1B1B] shadow-sm mb-6 animate-fade-up backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1B1B1B]">
              WEDWEBSTUDIO INVITATIONS
            </span>
          </div>

          {/* Prominent Headline with crisp mobile sizing */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-[#1B1B1B] tracking-tight leading-[1.18] mb-8">
            India's Most Beautiful Wedding Websites <span className="text-gold-gradient block mt-2 sm:mt-0 sm:inline font-normal italic">Starting at ₹1500</span>
          </h1>

          {/* Clean CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-md sm:max-w-none">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-semibold text-base rounded-full shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex items-center justify-center gap-3 group border border-transparent hover:border-[#C8A96A]"
            >
              <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
              View Live Demo
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-base rounded-full border border-transparent shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <MessageCircle className="w-5 h-5 text-[#1B1B1B]" />
              Get My Wedding Website
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
