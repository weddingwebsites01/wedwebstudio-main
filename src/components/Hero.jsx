import React, { useState } from 'react';
import { Play, Sparkles, Smartphone, Monitor, Tablet, ArrowRight, ShieldCheck, Clock, CheckCircle2, Heart } from 'lucide-react';

export default function Hero({ onOpenDemo, onOpenInquiry }) {
  const [activeDevice, setActiveDevice] = useState('desktop');

  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex flex-col justify-center bg-gradient-to-b from-[#FAF8F5] via-[#FFFFFF] to-[#FAF8F5]">
      {/* Decorative Subtle Background Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8A96A]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-[#D9A5A5]/15 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      
      {/* Floating Flowers/Sparkles decorative elements */}
      <div className="absolute top-32 left-[8%] hidden xl:block animate-float-slow opacity-60">
        <div className="p-3 bg-white/80 backdrop-blur-md rounded-2xl border border-[#ECECEC] shadow-luxury flex items-center gap-2">
          <Heart className="w-4 h-4 text-[#D9A5A5] fill-[#D9A5A5]" />
          <span className="text-xs font-medium text-[#1B1B1B]">Umaid Bhawan Theme</span>
        </div>
      </div>
      <div className="absolute top-44 right-[8%] hidden xl:block animate-float-slow opacity-60 [animation-delay:2s]">
        <div className="p-3 bg-white/80 backdrop-blur-md rounded-2xl border border-[#ECECEC] shadow-luxury flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C8A96A]" />
          <span className="text-xs font-medium text-[#1B1B1B]">24-Hour Express Delivery</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C8A96A]/30 text-[#1B1B1B] shadow-sm mb-6 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-[#C8A96A] animate-ping" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1B1B1B]">
              India's Premier Luxury Wedding Studio
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-[#1B1B1B] tracking-tight leading-[1.1] mb-6">
            Beautiful Wedding Websites Crafted for Your <span className="text-gold-gradient italic font-normal">Forever Story.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-[#666666] max-w-2xl mx-auto leading-relaxed mb-8 font-light">
            Personalized luxury wedding websites with instant RSVP, multi-day event timelines, Google Maps, countdown, photo galleries, and background music.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-8 py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-semibold rounded-full shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex items-center justify-center gap-3 group border border-transparent hover:border-[#C8A96A]"
            >
              <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
              View Live Demo
            </button>
            <button
              onClick={onOpenInquiry}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-[#1B1B1B] font-semibold rounded-full border border-[#ECECEC] hover:border-[#C8A96A] shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4 text-[#C8A96A] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#666666] font-medium pt-2 pb-6 border-t border-[#ECECEC]/60 max-w-xl mx-auto">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#C8A96A]" />
              <span>24 Hour Delivery</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#C8A96A]" />
              <span>100% Mobile Optimized</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
              <span>Unlimited Edits</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C8A96A]" />
              <span>Custom Domain Ready</span>
            </div>
          </div>
        </div>

        {/* Device Switcher & Animated Interactive Mockup */}
        <div className="mt-8 max-w-5xl mx-auto">
          {/* Device Tabs */}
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

          {/* Interactive Screen Frame */}
          <div className="relative mx-auto transition-all duration-500">
            {activeDevice === 'desktop' ? (
              /* Desktop Frame */
              <div className="bg-[#1B1B1B] p-3 sm:p-4 rounded-3xl mockup-shadow border border-[#333333] transition-all">
                {/* Browser bar */}
                <div className="flex items-center justify-between pb-3 px-2 border-b border-[#333333] text-gray-400 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="bg-black/60 px-6 py-1 rounded-full text-[11px] text-gray-300 font-mono flex items-center gap-2 border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    https://wedweb.studio/demo/aarav-and-ananya
                  </div>
                  <button
                    onClick={onOpenDemo}
                    className="text-[11px] text-[#C8A96A] hover:underline font-medium"
                  >
                    Open Live Interactive ↗
                  </button>
                </div>

                {/* Simulated Screen Content */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#FAF8F5] group">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
                    alt="Aarav and Ananya Palace Wedding Preview"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Overlay Glass Card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
                    <div className="inline-block px-3 py-1 bg-[#C8A96A] text-[#1B1B1B] font-bold text-[10px] uppercase tracking-widest rounded-full w-max mb-2">
                      Royal Jaipur Theme Demo
                    </div>
                    <h3 className="font-heading text-2xl sm:text-4xl font-bold mb-1">
                      Aarav & Ananya
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-200 font-light mb-4">
                      December 18, 2026 • Umaid Bhawan Palace, Jodhpur
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={onOpenDemo}
                        className="px-5 py-2 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-semibold rounded-full text-xs transition-all shadow"
                      >
                        Try Interactive Live Demo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Mobile Frame */
              <div className="max-w-[340px] mx-auto bg-[#1B1B1B] p-4 rounded-[40px] mockup-shadow border border-[#333333] transition-all">
                {/* Speaker notch */}
                <div className="w-28 h-4 bg-black rounded-full mx-auto mb-3" />
                <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[28px] bg-[#FAF8F5]">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                    alt="Mobile Wedding Invitation Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                    <h4 className="font-heading text-xl font-bold">Aarav & Ananya</h4>
                    <p className="text-xs text-gray-300">Dec 18, 2026 • Jodhpur</p>
                    <button
                      onClick={onOpenDemo}
                      className="mt-3 py-2 bg-[#C8A96A] text-[#1B1B1B] text-xs font-bold rounded-xl text-center"
                    >
                      Tap To Open RSVP
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
