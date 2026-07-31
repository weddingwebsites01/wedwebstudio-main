import React, { useState } from 'react';
import { ArrowLeftRight, Sparkles, AlertCircle } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section className="py-20 bg-white border-b border-[#ECECEC] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            INTERACTIVE BEFORE & AFTER
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
            Drag to Experience the Difference
          </h2>
          <p className="text-sm text-[#666666] font-light mt-2">
            Slide left and right to see how traditional invitation cards compare against a WedWebStudio luxury website.
          </p>
        </div>

        {/* Interactive Drag Box Container */}
        <div
          className="relative aspect-[16/9] sm:aspect-[21/9] w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-[#ECECEC] cursor-ew-resize select-none touch-none"
          onMouseMove={handleSliderMove}
          onTouchMove={handleTouchMove}
        >
          {/* AFTER (Right side - WedWebStudio Luxury Website) */}
          <div className="absolute inset-0 bg-[#1B1B1B] text-white p-6 sm:p-12 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-3 py-1 bg-[#C8A96A] text-[#1B1B1B] font-bold text-[10px] uppercase tracking-widest rounded-full">
                  WEDWEBSTUDIO LUXURY WEBSITE
                </span>
                <h3 className="font-heading text-2xl sm:text-4xl font-bold mt-3 text-white">
                  Aarav & Ananya
                </h3>
                <p className="text-xs sm:text-sm text-gray-300">Dec 18, 2026 • Umaid Bhawan, Jodhpur</p>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs text-[#C8A96A] border border-[#C8A96A]/30">
                <Sparkles className="w-3.5 h-3.5" />
                Live Music Playing
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-4">
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
                <span className="text-xs text-gray-400 block">Instant RSVP</span>
                <span className="text-sm font-bold text-[#C8A96A]">1-Click Sheet</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
                <span className="text-xs text-gray-400 block">Google Maps</span>
                <span className="text-sm font-bold text-[#C8A96A]">GPS Direction</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center">
                <span className="text-xs text-gray-400 block">Itinerary</span>
                <span className="text-sm font-bold text-[#C8A96A]">Multi-Day Tabs</span>
              </div>
            </div>

            <div className="text-xs text-gray-400 font-light flex items-center justify-between">
              <span>✨ Includes Unlimited Edits & 1 Year Hosting</span>
              <span className="font-semibold text-[#C8A96A]">Modern Luxury ↗</span>
            </div>
          </div>

          {/* BEFORE (Left side - Plain Traditional Card) */}
          <div
            className="absolute inset-y-0 left-0 bg-[#FAF8F5] border-r-2 border-[#C8A96A] p-6 sm:p-12 flex flex-col justify-between overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="w-[800px]">
              <span className="px-3 py-1 bg-gray-200 text-gray-700 font-bold text-[10px] uppercase tracking-widest rounded-full">
                TRADITIONAL STATIC PAPER CARD
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mt-3 text-gray-600 line-through">
                Aarav & Ananya
              </h3>
              <p className="text-xs text-gray-500 mt-1">Printed on paper • Non-interactive</p>

              <div className="mt-6 space-y-2 text-xs text-gray-500 max-w-md">
                <p className="flex items-center gap-2 text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" /> No Google Maps navigation
                </p>
                <p className="flex items-center gap-2 text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" /> No instant RSVP tracking
                </p>
                <p className="flex items-center gap-2 text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" /> Courier delays & lost invites
                </p>
              </div>
            </div>
          </div>

          {/* Drag Handle Divider */}
          <div
            className="absolute inset-y-0 w-1 bg-[#C8A96A] cursor-ew-resize flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-10 h-10 rounded-full bg-[#1B1B1B] text-[#C8A96A] border-2 border-[#C8A96A] shadow-xl flex items-center justify-center -ml-[19px]">
              <ArrowLeftRight className="w-5 h-5 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
