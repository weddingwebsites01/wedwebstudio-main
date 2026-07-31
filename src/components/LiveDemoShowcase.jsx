import React from 'react';
import { ExternalLink, Sparkles, Check, ArrowRight, MessageCircle } from 'lucide-react';

export default function LiveDemoShowcase() {
  const DEMO_URL = "https://demo.wedwebstudio.in/";
  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";

  return (
    <section id="demo" className="py-20 lg:py-28 bg-[#1B1B1B] text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C8A96A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            LIVE DEMO PREVIEW
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Experience Our Live Wedding Website
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Test how guests interact with the RSVP form, multi-day event timeline, background music, Google Maps venue guidance, and photo gallery.
          </p>
        </div>

        {/* Clean Luxury Showcase Card */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-white/10 to-white/5 p-8 sm:p-12 rounded-3xl border border-white/20 shadow-2xl backdrop-blur-md text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#C8A96A] text-[#1B1B1B] flex items-center justify-center mx-auto mb-6 shadow-gold-glow">
            <Sparkles className="w-8 h-8" />
          </div>

          <h3 className="font-heading text-2xl sm:text-4xl font-bold text-white mb-3">
            Explore the Official WedWebStudio Demo
          </h3>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto font-light mb-8">
            Click below to open our live interactive website demo in a new tab. Experience real-time RSVP submission, event schedules, maps, and romantic music.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-sm sm:text-base rounded-full transition-all shadow-lg flex items-center justify-center gap-2 group"
            >
              <span>View Live Demo</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              Book on WhatsApp
            </a>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 text-center text-xs text-gray-300">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-[#C8A96A]" />
            <span>Interactive RSVP Form</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-[#C8A96A]" />
            <span>Background Audio Player</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-[#C8A96A]" />
            <span>Multi-Day Event Timeline</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-[#C8A96A]" />
            <span>1-Click Venue Maps</span>
          </div>
        </div>
      </div>
    </section>
  );
}
