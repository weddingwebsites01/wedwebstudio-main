import React from 'react';
import { FEATURES_LIST } from '../data/mockData';
import {
  CheckCircle2, Clock, MapPin, Image, Heart, Calendar,
  Building2, Music, QrCode, Smartphone, Globe, MessageSquareHeart
} from 'lucide-react';

const ICON_MAP = {
  CheckCircle2,
  Clock,
  MapPin,
  Image,
  Heart,
  Calendar,
  Building2,
  Music,
  QrCode,
  Smartphone,
  Globe,
  MessageSquareHeart
};

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            ENGINEERED FOR LUXURY
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Everything Your Guests Need in One Seamless Digital Suite
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            Every feature is crafted to elevate guest experience while removing planning headaches for you.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_LIST.map((feat) => {
            const IconComponent = ICON_MAP[feat.icon] || CheckCircle2;
            return (
              <div
                key={feat.id}
                className="p-8 rounded-3xl bg-white border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#FAF8F5] border border-[#ECECEC] flex items-center justify-center text-[#1B1B1B] group-hover:bg-[#1B1B1B] group-hover:text-[#C8A96A] group-hover:border-[#1B1B1B] transition-all duration-300 mb-6 shadow-sm">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#1B1B1B] mb-2 group-hover:text-[#C8A96A] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#666666] font-light leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#1B1B1B] group-hover:text-[#C8A96A]">
                  <span>Explore Feature</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
