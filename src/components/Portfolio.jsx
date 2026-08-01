import React from 'react';
import { PORTFOLIO_ITEMS } from '../data/mockData';
import { SITE_CONFIG } from '../config/siteConfig';
import { MapPin, Users, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            REAL WEDDING WEBSITES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Crafted for Extraordinary Indian Celebrations
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            Explore how WedWebStudio helped real couples share their special day beautifully with guests.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_ITEMS.map((item) => {
            const demoUrl = item.demoUrl || SITE_CONFIG.defaultDemoUrl;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-500 group hover:-translate-y-2 hover:shadow-luxury flex flex-col justify-between"
              >
                {/* Image Container with Hover Scale */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.couple}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                    <span className="px-3 py-1 bg-[#C8A96A] text-[#1B1B1B] text-[10px] font-bold uppercase tracking-widest rounded-full w-max mb-2 shadow-sm">
                      {item.theme}
                    </span>
                    <h3 className="font-heading text-3xl sm:text-4xl font-bold mb-2">{item.couple}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-200">
                      <span className="flex items-center gap-1.5 font-medium">
                        <MapPin className="w-4 h-4 text-[#C8A96A]" />
                        {item.venue}
                      </span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <Users className="w-4 h-4 text-[#C8A96A]" />
                        {item.guests}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white">
                  <p className="text-xs sm:text-sm text-[#555555] italic font-light leading-relaxed">
                    "{item.testimonial || 'Curated multi-event website with instant RSVP & map navigation.'}"
                  </p>
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] text-xs font-bold rounded-full transition-all flex items-center gap-2 shrink-0 shadow-sm"
                  >
                    View Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
