import React from 'react';
import { PORTFOLIO_ITEMS } from '../data/mockData';
import { MapPin, Users, ExternalLink } from 'lucide-react';

export default function Portfolio({ onOpenDemo }) {
  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            REAL LUXURY WEDDINGS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Crafted for Extraordinary Indian Celebrations
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            Take a look at how WedWebStudio elevated weddings at India's most prestigious heritage palaces & resorts.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-500 group hover:-translate-y-2 hover:shadow-luxury flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.couple}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="px-3 py-1 bg-[#C8A96A] text-[#1B1B1B] text-[10px] font-bold uppercase tracking-widest rounded-full w-max mb-2">
                    {item.theme}
                  </span>
                  <h3 className="font-heading text-3xl font-bold mb-1">{item.couple}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-200">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" />
                      {item.venue}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#C8A96A]" />
                      {item.guests}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 flex items-center justify-between">
                <p className="text-xs text-[#666666] italic max-w-md font-light">
                  "{item.testimonial || 'Curated multi-event suite with instant RSVP & map navigation.'}"
                </p>
                <button
                  onClick={onOpenDemo}
                  className="px-5 py-2.5 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] text-xs font-bold rounded-full transition-all flex items-center gap-1.5 shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
