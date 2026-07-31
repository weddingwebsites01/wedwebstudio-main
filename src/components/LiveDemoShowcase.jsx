import React from 'react';
import { ExternalLink, Sparkles, Check, Play } from 'lucide-react';

export default function LiveDemoShowcase() {
  const DEMO_URL = "https://demo.wedwebstudio.in/";

  return (
    <section id="demo" className="py-20 lg:py-28 bg-[#1B1B1B] text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C8A96A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            LIVE INTERACTIVE DEMO
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Experience Our Live Wedding Website
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Test how guests interact with the RSVP form, event timeline, background music, Google Maps venue guidance, and photo gallery.
          </p>
        </div>

        {/* Browser Mockup Window displaying actual website demo */}
        <div className="max-w-5xl mx-auto bg-black/80 p-3 sm:p-5 rounded-3xl border border-white/20 shadow-2xl backdrop-blur-md">
          {/* Browser Address Bar Header */}
          <div className="flex items-center justify-between pb-3 px-2 border-b border-white/15 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/90" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/90" />
              <span className="w-3 h-3 rounded-full bg-green-500/90" />
            </div>
            <div className="bg-white/10 px-6 py-1.5 rounded-full text-xs text-[#C8A96A] font-mono flex items-center gap-2 border border-white/15">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              https://demo.wedwebstudio.in
            </div>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold rounded-full text-xs transition-all shadow flex items-center gap-1.5"
            >
              Open Live Demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Iframe View */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-900 mt-3 border border-white/10">
            <iframe
              src={DEMO_URL}
              title="WedWebStudio Official Live Demo"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>

          {/* Bottom Bar with CTA */}
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
            <span className="text-xs text-gray-300">
              ⚡ Live interactive preview from our production studio
            </span>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-[#C8A96A] text-[#1B1B1B] font-bold text-xs rounded-full hover:bg-[#EAD7AA] transition-all flex items-center gap-1.5"
            >
              Open Full Screen Demo ↗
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
            <span>1-Click Venue Navigation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
