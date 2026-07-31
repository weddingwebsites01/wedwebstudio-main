import React from 'react';
import { Play, Sparkles, Monitor, Smartphone, Check } from 'lucide-react';

export default function LiveDemoShowcase({ onOpenDemo }) {
  return (
    <section className="py-20 lg:py-28 bg-[#1B1B1B] text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C8A96A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE EXPERIENCE
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Experience a Live Wedding Website Preview
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Test how guests interact with the RSVP form, event timeline, background music, Google Maps venue guidance, and guest photo pool.
          </p>
        </div>

        {/* Large Mockup Screen Showcase */}
        <div className="max-w-5xl mx-auto bg-black/60 p-4 sm:p-6 rounded-3xl border border-white/15 shadow-2xl backdrop-blur-md">
          {/* Browser Address Header */}
          <div className="flex items-center justify-between pb-4 px-2 border-b border-white/10 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="bg-white/10 px-6 py-1.5 rounded-full text-xs text-[#C8A96A] font-mono flex items-center gap-2 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              https://wedweb.studio/live-demo/royal-jaipur
            </div>
            <button
              onClick={onOpenDemo}
              className="px-4 py-1.5 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold rounded-full text-xs transition-all shadow"
            >
              Launch Interactive Modal ↗
            </button>
          </div>

          {/* Screenshot Showcase Graphic */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-900 mt-4 group">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
              alt="Interactive Wedding Demo Showcase"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
              <button
                onClick={onOpenDemo}
                className="w-20 h-20 rounded-full bg-[#C8A96A] text-[#1B1B1B] flex items-center justify-center shadow-gold-glow hover:scale-110 transition-transform duration-300 group-hover:bg-white"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mt-6 text-white">
                Tap to Explore Live Interactive Website
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-md mt-2">
                Click above to test RSVP forms, venue maps, music player, photo album & dress code guides.
              </p>
            </div>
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
            <span>Multi-Day Event Tabs</span>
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
