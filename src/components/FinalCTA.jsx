import React from 'react';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';

export default function FinalCTA() {
  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";

  return (
    <section className="relative py-24 lg:py-32 bg-[#1B1B1B] text-white overflow-hidden">
      {/* Background Cinematic Photo Overlay */}
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80"
        alt="Wedding Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/85 to-[#1B1B1B]/90" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-4 h-4" />
          START YOUR STORY TODAY
        </div>

        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
          Let's Create Something <span className="text-gold-gradient italic font-normal">Beautiful</span> Together.
        </h2>

        <p className="text-lg sm:text-xl text-gray-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Your wedding is a once-in-a-lifetime milestone. Give your guests an unforgettable digital invitation experience delivered within 24 hours.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-9 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-sm rounded-full transition-all shadow-gold-glow flex items-center justify-center gap-3 group"
          >
            <MessageCircle className="w-5 h-5 text-[#1B1B1B]" />
            Get My Wedding Website
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://demo.wedwebstudio.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            View Live Demo
          </a>
        </div>
      </div>
    </section>
  );
}
