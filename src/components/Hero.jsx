import React, { useState } from 'react';
import { Play, Smartphone, Monitor, ArrowRight, ShieldCheck, Clock, CheckCircle2, MessageCircle } from 'lucide-react';

export default function Hero() {
  const [activeDevice, setActiveDevice] = useState('desktop');

  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";
  const DEMO_URL = "https://demo.wedwebstudio.in/";

  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-center bg-[#FAF8F5]">
      {/* Uploaded User Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/hero-bg.jpg"
          alt="WedWebStudio Elegant Wedding Mandap Background"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Soft, Transparent Overlay for Optimal Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/85 via-[#FAF8F5]/70 to-[#FAF8F5]/90" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Hero Content */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#C8A96A]/40 text-[#1B1B1B] shadow-sm mb-6 animate-fade-up backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#C8A96A] animate-ping" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1B1B1B]">
              India's Premier Wedding Website Studio
            </span>
          </div>

          {/* Benefit-Driven Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-[#1B1B1B] tracking-tight leading-[1.1] mb-6">
            Beautiful Wedding Websites That <span className="text-gold-gradient italic font-normal">Impress Every Guest</span>
          </h1>

          {/* Supporting Paragraph */}
          <p className="text-lg sm:text-xl text-[#333333] max-w-3xl mx-auto leading-relaxed mb-8 font-normal">
            Create a personalized <span className="font-semibold text-[#1B1B1B]">Wedding Website</span> that helps your guests easily <span className="font-semibold text-[#1B1B1B]">RSVP</span>, explore your <span className="font-semibold text-[#1B1B1B]">Event Timeline</span>, view your <span className="font-semibold text-[#1B1B1B]">Photo Gallery</span>, get 1-click <span className="font-semibold text-[#1B1B1B]">Google Maps</span> venue navigation, and scan custom <span className="font-semibold text-[#1B1B1B]">QR Codes</span>. 100% <span className="font-semibold text-[#1B1B1B]">Mobile Friendly</span> with fast <span className="font-semibold text-[#1B1B1B]">24 Hour Delivery</span>.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-semibold rounded-full shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex items-center justify-center gap-3 group border border-transparent hover:border-[#C8A96A]"
            >
              <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
              View Live Demo
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold rounded-full border border-transparent shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <MessageCircle className="w-5 h-5 text-[#1B1B1B]" />
              Get My Wedding Website
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#444444] font-semibold pt-4 pb-6 border-t border-[#ECECEC]/80 max-w-2xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-white">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C8A96A]" />
              <span>Delivered within 24 Hours</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#C8A96A]" />
              <span>100% Mobile Optimized</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
              <span>Unlimited Edits</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8A96A]" />
              <span>Custom Domain Ready</span>
            </div>
          </div>
        </div>

        {/* Device Switcher & Browser Mockup Preview */}
        <div className="mt-12 max-w-5xl mx-auto">
          <div className="flex justify-center mb-4">
            <div className="inline-flex bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-[#ECECEC] shadow-sm gap-1">
              <button
                onClick={() => setActiveDevice('desktop')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeDevice === 'desktop'
                    ? 'bg-[#1B1B1B] text-[#C8A96A] shadow'
                    : 'text-[#666666] hover:text-[#1B1B1B]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop View
              </button>
              <button
                onClick={() => setActiveDevice('mobile')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeDevice === 'mobile'
                    ? 'bg-[#1B1B1B] text-[#C8A96A] shadow'
                    : 'text-[#666666] hover:text-[#1B1B1B]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile View
              </button>
            </div>
          </div>

          <div className="relative mx-auto transition-all duration-500">
            {activeDevice === 'desktop' ? (
              <div className="bg-[#1B1B1B] p-3 sm:p-4 rounded-3xl mockup-shadow border border-[#333333] transition-all">
                <div className="flex items-center justify-between pb-3 px-2 border-b border-[#333333] text-gray-400 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="bg-black/60 px-6 py-1 rounded-full text-[11px] text-[#C8A96A] font-mono flex items-center gap-2 border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    https://demo.wedwebstudio.in
                  </div>
                  <a
                    href={DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#C8A96A] hover:underline font-medium flex items-center gap-1"
                  >
                    Open Live Demo ↗
                  </a>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#FAF8F5] group">
                  <iframe
                    src={DEMO_URL}
                    title="WedWebStudio Official Demo Website"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div className="max-w-[340px] mx-auto bg-[#1B1B1B] p-4 rounded-[40px] mockup-shadow border border-[#333333] transition-all">
                <div className="w-28 h-4 bg-black rounded-full mx-auto mb-3" />
                <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[28px] bg-[#FAF8F5]">
                  <iframe
                    src={DEMO_URL}
                    title="WedWebStudio Mobile Demo Website"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
