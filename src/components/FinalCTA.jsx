import React from 'react';
import { getWhatsAppLink } from '../config/siteConfig';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';

export default function FinalCTA() {
  const WHATSAPP_LINK = getWhatsAppLink();

  const handleScrollToDemos = (e) => {
    e.preventDefault();
    const demoSection = document.getElementById('demos');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-20 lg:py-28 bg-[#1B1B1B] text-white overflow-hidden">
      {/* Background Overlay */}
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80"
        alt="Wedding Background"
        className="absolute inset-0 w-full h-full object-cover opacity-15 scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/85 to-[#1B1B1B]/90" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-4 h-4" />
          START YOUR FOREVER STORY
        </div>

        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
          Ready to Create Your <span className="text-gold-gradient italic font-normal">Wedding Website?</span>
        </h2>

        <p className="text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Share your love story, events, photos, maps, and RSVP seamlessly with your guests. Delivered within 24 hours.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-9 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-sm sm:text-base rounded-full transition-all shadow-gold-glow flex items-center justify-center gap-2 group"
          >
            <MessageCircle className="w-5 h-5 text-[#1B1B1B]" />
            Create My Wedding Website ❤️
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#demos"
            onClick={handleScrollToDemos}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            Explore Live Demos
          </a>
        </div>
      </div>
    </section>
  );
}
