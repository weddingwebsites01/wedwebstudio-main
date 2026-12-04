import React, { useState } from 'react';
import { WEBSITE_PRICING_TIERS, VIDEO_PRICING_TIERS } from '../config/siteConfig';
import { Check, Clock, Globe, ArrowRight, Sparkles } from 'lucide-react';

export default function PricingSection({ onSelectTier }) {
  const [currency, setCurrency] = useState('INR');

  return (
    <section id="pricing" className="py-12 sm:py-16 bg-[#FBF9F5] border-t border-[#EFEAE1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7430] block mb-1.5">
            CLEAR PRICING
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#161618]">
            Wedding Website &amp; Video Invite Plans
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-semibold text-[#9A7430]">
            Hire your personal developer for your special day invitation — 100% custom-crafted for you.
          </p>

          <div className="mt-5 inline-flex items-center p-1 bg-white rounded-full border border-[#E5DEC9] shadow-sm">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'INR' ? 'bg-[#161618] text-[#E8C987]' : 'text-[#5C554E]'
              }`}
            >
              🇮🇳 India (₹ INR)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                currency === 'USD' ? 'bg-[#161618] text-[#E8C987]' : 'text-[#5C554E]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              Global ($ USD)
            </button>
          </div>
        </div>

        {/* Part 1: Wedding Website Packages (₹1,999 / ₹3,999 / ₹9,999) */}
        <div className="mb-12">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#161618] text-center mb-6">
            1. Wedding Website Packages
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {WEBSITE_PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative ${
                  tier.popular
                    ? 'bg-[#161618] text-white border-2 border-[#C5A059] shadow-xl'
                    : 'bg-white text-[#161618] border border-[#E8E2D8] shadow-sm'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-[#C5A059] text-[#161618] font-bold text-[10px] uppercase tracking-widest rounded-full">
                    {tier.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-heading text-2xl font-bold">{tier.name}</h4>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C5A059]">
                      <Clock className="w-3.5 h-3.5" />
                      {tier.delivery}
                    </span>
                  </div>

                  <p className={`text-xs mb-5 ${tier.popular ? 'text-gray-300' : 'text-[#5C554E]'}`}>
                    {tier.subtitle}
                  </p>

                  <div className={`pb-4 mb-5 border-b ${tier.popular ? 'border-white/15' : 'border-[#EFEAE1]'}`}>
                    <span className="font-heading text-4xl font-bold">
                      {currency === 'INR' ? tier.priceINR : tier.priceUSD}
                    </span>
                    <span className={`text-xs ml-2 ${tier.popular ? 'text-gray-300' : 'text-[#6E675F]'}`}>
                      / one-time
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-7">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.popular ? 'text-[#C5A059]' : 'text-[#2E7D4F]'
                          }`}
                        />
                        <span className={tier.popular ? 'text-gray-100' : 'text-[#2B2723]'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectTier(tier, 'website')}
                  className={`w-full py-3.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 min-h-[46px] ${
                    tier.popular
                      ? 'bg-[#C5A059] hover:bg-[#DFBE7B] text-[#161618]'
                      : 'bg-[#161618] hover:bg-[#C5A059] text-white hover:text-[#161618]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Video Invitation Packages (₹1,499 / ₹2,999) */}
        <div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#161618] text-center mb-6">
            2. Video Invitation Packages
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
            {VIDEO_PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative ${
                  tier.popular
                    ? 'bg-[#161618] text-white border-2 border-[#C5A059] shadow-xl'
                    : 'bg-white text-[#161618] border border-[#E8E2D8] shadow-sm'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-[#C5A059] text-[#161618] font-bold text-[10px] uppercase tracking-widest rounded-full">
                    {tier.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-heading text-2xl font-bold">{tier.name}</h4>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C5A059]">
                      <Clock className="w-3.5 h-3.5" />
                      {tier.delivery}
                    </span>
                  </div>

                  <p className={`text-xs mb-5 ${tier.popular ? 'text-gray-300' : 'text-[#5C554E]'}`}>
                    {tier.subtitle}
                  </p>

                  <div className={`pb-4 mb-5 border-b ${tier.popular ? 'border-white/15' : 'border-[#EFEAE1]'}`}>
                    <span className="font-heading text-4xl font-bold">
                      {currency === 'INR' ? tier.priceINR : tier.priceUSD}
                    </span>
                    <span className={`text-xs ml-2 ${tier.popular ? 'text-gray-300' : 'text-[#6E675F]'}`}>
                      / one-time
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-7">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.popular ? 'text-[#C5A059]' : 'text-[#2E7D4F]'
                          }`}
                        />
                        <span className={tier.popular ? 'text-gray-100' : 'text-[#2B2723]'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectTier(tier, 'video')}
                  className={`w-full py-3.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 min-h-[46px] ${
                    tier.popular
                      ? 'bg-[#C5A059] hover:bg-[#DFBE7B] text-[#161618]'
                      : 'bg-[#161618] hover:bg-[#C5A059] text-white hover:text-[#161618]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
