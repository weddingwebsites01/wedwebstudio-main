import React from 'react';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';

export default function FinalCTA({ onOpenInquiry }) {
  return (
    <section className="relative py-24 lg:py-32 bg-[#1B1B1B] text-white overflow-hidden">
      {/* Background Cinematic Photo Overlay */}
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80"
        alt="Luxury Wedding Mandap Background"
        className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/80 to-[#1B1B1B]/90" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-4 h-4" />
          START YOUR FOREVER STORY
        </div>

        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
          Let's Create Something <span className="text-gold-gradient italic font-normal">Beautiful</span> Together.
        </h2>

        <p className="text-lg sm:text-xl text-gray-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Your wedding is a once-in-a-lifetime milestone. Give your guests an unforgettable digital invitation experience delivered in 24 hours.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenInquiry}
            className="w-full sm:w-auto px-9 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-sm rounded-full transition-all shadow-gold-glow flex items-center justify-center gap-3 group"
          >
            Get Started Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="https://wa.me/919876543210?text=Hi%20WedWebStudio,%20I'd%20like%20to%20inquire%20about%20a%20luxury%20wedding%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            Chat with Wedding Designer
          </a>
        </div>
      </div>
    </section>
  );
}
