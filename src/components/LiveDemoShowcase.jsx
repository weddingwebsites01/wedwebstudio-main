import React from 'react';
import { DEMO_WEBSITES, getWhatsAppLink } from '../config/siteConfig';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export default function LiveDemoShowcase() {
  return (
    <section id="demos" className="py-20 lg:py-28 bg-[#1B1B1B] text-white relative overflow-hidden">
      {/* Subtle Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C8A96A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            FEATURED LIVE DEMOS
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Explore Our Signature Wedding Websites
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Click on any live demo below to test the interactive RSVP, multi-event schedules, maps, and music player on your own phone or desktop.
          </p>
        </div>

        {/* Sales Demo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DEMO_WEBSITES.map((demo) => (
            <div
              key={demo.id}
              className="bg-gradient-to-br from-white/10 to-white/5 rounded-3xl overflow-hidden border border-white/15 hover:border-[#C8A96A] transition-all duration-500 group hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between"
            >
              {/* Preview Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-900">
                <img
                  src={demo.heroImage}
                  alt={`${demo.name} Wedding Website Demo`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                
                {/* Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#C8A96A] text-[#1B1B1B] text-[10px] font-bold uppercase tracking-widest rounded-full shadow-md">
                  {demo.badge}
                </div>

                {/* Card Title & Link in Overlay */}
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                  <div>
                    <h3 className="font-heading text-3xl font-bold text-white">{demo.name}</h3>
                    <p className="text-xs text-gray-300 font-mono mt-0.5">{demo.demoUrl.replace('https://', '')}</p>
                  </div>
                </div>
              </div>

              {/* Card Body & Action Buttons */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  {demo.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 border-t border-white/10">
                  <a
                    href={demo.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3.5 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-sm rounded-full transition-all flex items-center justify-center gap-2 group shadow-md"
                  >
                    <span>View Live Demo</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={getWhatsAppLink(`Hi, I'm interested in getting the ${demo.name} wedding website design.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-full border border-white/20 transition-all flex items-center justify-center gap-2 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Order Design</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
