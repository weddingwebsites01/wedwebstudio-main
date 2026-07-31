import React from 'react';
import { Zap, Smartphone, RefreshCw, Globe, ShieldCheck, Star } from 'lucide-react';

export default function TrustedStats() {
  const trustItems = [
    {
      icon: Zap,
      title: 'Fast Delivery',
      subtitle: 'Your complete wedding website ready within 24 hours.'
    },
    {
      icon: RefreshCw,
      title: 'Unlimited Edits',
      subtitle: 'Free revisions for event timings, photos, and guest details.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      subtitle: 'Flawless responsive performance on every smartphone & tablet.'
    },
    {
      icon: Globe,
      title: 'Custom Domain Support',
      subtitle: 'Personalized wedding domain (e.g. www.aaravanddiya.com).'
    },
    {
      icon: ShieldCheck,
      title: 'Secure Hosting',
      subtitle: 'High-speed cloud hosting with optional VIP passcode privacy.'
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-300 group hover:-translate-y-1 hover:shadow-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#ECECEC] flex items-center justify-center text-[#1B1B1B] group-hover:bg-[#1B1B1B] group-hover:text-[#C8A96A] transition-all duration-300 mb-3 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1B1B1B] mb-1 group-hover:text-[#C8A96A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#666666] font-light leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rating Banner */}
        <div className="mt-8 text-center flex flex-wrap items-center justify-center gap-3">
          <div className="flex text-[#C8A96A]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#C8A96A]" />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#1B1B1B]">
            4.9 / 5 Rating from 350+ Happy Couples across India & Worldwide
          </span>
        </div>
      </div>
    </section>
  );
}
