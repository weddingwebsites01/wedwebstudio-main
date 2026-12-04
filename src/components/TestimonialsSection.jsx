import React from 'react';
import { TESTIMONIALS } from '../data/siteData';
import { Star, BadgeCheck } from 'lucide-react';

export default function TestimonialsSection() {
  // Duplicate array seamlessly for continuous marquee movement
  const marqueeReviews = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="reviews" className="py-12 sm:py-16 bg-white border-t border-[#EFEAE1] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7430] block mb-1.5">
            COUPLE REVIEWS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#161618]">
            Trusted by Happy Couples &amp; Families
          </h2>
        </div>
      </div>

      {/* Moving Infinite Marquee Track */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee gap-4 sm:gap-5 px-4">
          {marqueeReviews.map((review, idx) => {
            const initials = review.name
              .split('&')
              .map((p) => p.trim()[0])
              .join('&');

            return (
              <article
                key={`${review.id}-${idx}`}
                className="w-[290px] sm:w-[340px] shrink-0 p-5 sm:p-6 rounded-2xl bg-[#FBF9F5] border border-[#EAE2D6] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-[#C5A059]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059]" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2E7D4F]">
                      <BadgeCheck className="w-3 h-3" />
                      {review.packageUsed}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed mb-4">
                    “{review.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E8E2D8]">
                  <div className="w-9 h-9 rounded-full bg-[#161618] text-[#E8C987] font-heading text-xs font-bold flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#161618] leading-tight">
                      {review.name}
                    </h3>
                    <p className="text-[11px] text-[#5C554E]">{review.venue}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
