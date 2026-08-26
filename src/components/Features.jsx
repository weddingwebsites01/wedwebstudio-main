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
    <section id="features" className="py-16 lg:py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            ENGINEERED FOR LUXURY
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Everything Your Guests Need in One Seamless Digital Suite
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#666666] font-light">
            Every feature is crafted to elevate guest experience while removing planning headaches for you.
          </p>
        </div>

        {/* 2-Column Mobile Grid for Compact Fast Skimming */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {FEATURES_LIST.map((feat) => {
            const IconComponent = ICON_MAP[feat.icon] || CheckCircle2;
            return (
              <div
                key={feat.id}
                className="p-4 sm:p-6 rounded-2xl bg-white border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-300 group hover:-translate-y-1 hover:shadow-md flex flex-col justify-start"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#FAF8F5] border border-[#ECECEC] flex items-center justify-center text-[#1B1B1B] group-hover:bg-[#1B1B1B] group-hover:text-[#C8A96A] group-hover:border-[#1B1B1B] transition-all duration-300 mb-3 sm:mb-4 shadow-sm shrink-0">
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="font-heading text-base sm:text-xl font-bold text-[#1B1B1B] mb-1 sm:mb-2 group-hover:text-[#C8A96A] transition-colors leading-tight">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
