import React from 'react';
import { Zap, Smartphone, RefreshCw, Sparkles, Star } from 'lucide-react';

export default function TrustedStats() {
  const stats = [
    {
      icon: Zap,
      title: 'Fast 24-48h Delivery',
      subtitle: 'Instant save-the-date & full website setup in under two days.'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      subtitle: 'Engineered pixel-perfect for all mobile screen sizes & browsers.'
    },
    {
      icon: RefreshCw,
      title: 'Unlimited Edits',
      subtitle: 'Make text, timing, and photo updates anytime before your big day.'
    },
    {
      icon: Sparkles,
      title: '100% Personalized',
      subtitle: 'Custom domain, soundtrack, multi-event schedules, & custom themes.'
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-300 group hover:-translate-y-1 hover:shadow-luxury"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-[#ECECEC] flex items-center justify-center text-[#1B1B1B] group-hover:bg-[#1B1B1B] group-hover:text-[#C8A96A] transition-all duration-300 mb-4 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B] mb-1 group-hover:text-[#C8A96A] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#666666] font-light leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Rating Banner */}
        <div className="mt-8 text-center flex items-center justify-center gap-3">
          <div className="flex text-[#C8A96A]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#C8A96A]" />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#1B1B1B]">
            4.9 / 5 Rating from 350+ Luxury Weddings across India, UK, USA & UAE
          </span>
        </div>
      </div>
    </section>
  );
}
