import React from 'react';
import { FEATURES_LIST } from '../data/siteData';
import { CheckCircle2, MapPin, Image, Calendar, Music, QrCode, Sparkles } from 'lucide-react';

const ICON_MAP = {
  CheckCircle2,
  MapPin,
  Image,
  Calendar,
  Music,
  QrCode
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-10 sm:py-14 bg-white border-t border-[#EFEAE1]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7430] block mb-1">
            WHAT YOU GET
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#161618]">
            Simple for You. Effortless for Guests.
          </h2>
        </div>

        {/* All 6 Features Side by Side (2 cols mobile, 3 tablet, 6 desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {FEATURES_LIST.map((feat) => {
            const Icon = ICON_MAP[feat.icon] || Sparkles;
            return (
              <div
                key={feat.id}
                className="p-3.5 sm:p-4 rounded-2xl bg-[#FBF9F5] border border-[#EAE2D6] text-center flex flex-col items-center"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-[#E5DEC9] text-[#9A7430] flex items-center justify-center mb-2.5">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#161618] leading-tight">
                  {feat.title}
                </h3>
                <p className="text-[11px] text-[#575049] mt-1 leading-snug">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
