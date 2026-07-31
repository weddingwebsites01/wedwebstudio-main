import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, Quote, MapPin } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            HAPPY COUPLES & REVIEWS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Trusted by 350+ Happy Couples
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            Read how couples and families created stress-free digital experiences for their wedding guests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-8 sm:p-10 rounded-3xl bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-300 group hover:-translate-y-2 hover:shadow-luxury flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex text-[#C8A96A] mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C8A96A]" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-[#C8A96A]/40 mb-3" />
                <p className="text-sm sm:text-base text-[#1B1B1B] font-light leading-relaxed mb-8">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-5 border-t border-[#ECECEC]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#C8A96A] shadow-sm shrink-0"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-heading text-lg font-bold text-[#1B1B1B]">{t.name}</h4>
                  <p className="text-xs text-[#666666] flex items-center gap-1 font-light mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" />
                    {t.venue}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
