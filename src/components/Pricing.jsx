import React, { useState } from 'react';
import { PRICING_TIERS, getWhatsAppLink } from '../data/mockData';
import { Check, Clock, ArrowRight, MessageCircle, Globe } from 'lucide-react';

export default function Pricing() {
  const [currency, setCurrency] = useState('INR'); // INR or USD

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            TRANSPARENT WORLDWIDE PRICING
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Affordable Packages for Couples Worldwide
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            One-time transparent pricing in INR & USD. Zero hidden fees, zero monthly subscriptions.
          </p>

          {/* Currency Switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 bg-white rounded-full border border-[#ECECEC] shadow-sm">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                currency === 'INR'
                  ? 'bg-[#1B1B1B] text-[#C8A96A] shadow'
                  : 'text-[#666666] hover:text-[#1B1B1B]'
              }`}
            >
              <span>🇮🇳 Indian Rupee (₹)</span>
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                currency === 'USD'
                  ? 'bg-[#1B1B1B] text-[#C8A96A] shadow'
                  : 'text-[#666666] hover:text-[#1B1B1B]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>🌐 US Dollar ($)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
          {PRICING_TIERS.map((tier) => {
            const whatsappLink = getWhatsAppLink(`Hi, I'm interested in the ${tier.name} package (${tier.priceINR} / ${tier.priceUSD}). Please share details.`);

            return (
              <div
                key={tier.id}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 relative ${
                  tier.popular
                    ? 'bg-[#1B1B1B] text-white border-2 border-[#C8A96A] shadow-luxury-hover lg:-translate-y-3 z-10'
                    : 'bg-white text-[#1B1B1B] border border-[#ECECEC] shadow-luxury hover:-translate-y-1'
                }`}
              >
                {/* Popular Badge */}
                {tier.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#C8A96A] text-[#1B1B1B] font-bold text-[10px] uppercase tracking-widest rounded-full shadow-md">
                    {tier.badge}
                  </div>
                )}

                <div>
                  {/* Tier Name */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`font-heading text-2xl font-bold ${tier.popular ? 'text-white' : 'text-[#1B1B1B]'}`}>
                      {tier.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#C8A96A]">
                      <Clock className="w-3.5 h-3.5" />
                      {tier.delivery}
                    </div>
                  </div>

                  <p className={`text-xs sm:text-sm font-light mb-6 ${tier.popular ? 'text-gray-300' : 'text-[#666666]'}`}>
                    {tier.subtitle}
                  </p>

                  {/* Dual Price Display (INR & USD) */}
                  <div className="mb-8 pb-6 border-b border-gray-200/20">
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
                        {currency === 'INR' ? tier.priceINR : tier.priceUSD}
                      </span>
                      <span className={`text-xs font-medium ${tier.popular ? 'text-gray-300' : 'text-[#666666]'}`}>
                        / one-time
                      </span>
                    </div>
                    {/* Secondary currency equivalent badge */}
                    <div className="mt-2 text-xs font-medium text-[#C8A96A] flex items-center gap-1.5">
                      <span>Approx {currency === 'INR' ? tier.priceUSD : tier.priceINR}</span>
                      <span className="text-[10px] opacity-75">(Global Clients Accepted)</span>
                    </div>
                  </div>

                  {/* Feature Bullet List */}
                  <div className="space-y-3.5 mb-8">
                    {tier.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-light">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${tier.popular ? 'text-[#C8A96A]' : 'text-[#1B1B1B]'}`} />
                        <span className={tier.popular ? 'text-gray-200' : 'text-[#1B1B1B]'}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button - Direct WhatsApp Link */}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 group ${
                    tier.popular
                      ? 'bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B]'
                      : 'bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {tier.ctaText}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
