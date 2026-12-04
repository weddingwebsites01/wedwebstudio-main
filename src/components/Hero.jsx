import React from 'react';
import { ArrowRight, Eye, Video, Sparkles, Crown } from 'lucide-react';

export default function Hero({
  onBrowseDesigns,
  onBrowseDestination,
  onBrowseVideos,
  onOpenOrder
}) {
  return (
    <section className="pt-24 pb-10 sm:pt-28 sm:pb-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Personal Developer Positioning Pill (Replaced old price line) */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2D6C1] text-xs font-bold text-[#161618] shadow-sm mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Hire Your Personal Developer for Your Special Day Invitation</span>
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#161618] leading-[1.08] mb-4">
          Digital Wedding Websites &amp; Video Invites.
        </h1>

        <p className="text-sm sm:text-base text-[#5C554E] leading-relaxed mb-7 max-w-2xl mx-auto">
          Shareable, mobile-first wedding websites and custom HD video invitations crafted personally for your celebration — delivered in 24–48 hours.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-7">
          <button
            onClick={onBrowseDesigns}
            className="px-6 py-3.5 bg-[#161618] hover:bg-[#2B2B2F] text-white font-bold text-xs sm:text-sm rounded-full transition-all flex items-center justify-center gap-2 min-h-[46px]"
          >
            <Eye className="w-4 h-4 text-[#C5A059]" />
            <span>Website Samples</span>
          </button>

          <button
            onClick={onBrowseVideos}
            className="px-6 py-3.5 bg-white hover:bg-[#F4EFE6] text-[#161618] border border-[#DDD4C6] font-bold text-xs sm:text-sm rounded-full transition-all flex items-center justify-center gap-2 min-h-[46px]"
          >
            <Video className="w-4 h-4 text-[#A6803A]" />
            <span>Video Invites</span>
          </button>

          <button
            onClick={() => onOpenOrder()}
            className="px-6 py-3.5 bg-[#C5A059] hover:bg-[#D5B575] text-[#161618] font-bold text-xs sm:text-sm rounded-full transition-all flex items-center justify-center gap-1.5 min-h-[46px]"
          >
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Highlighted Destination Wedding Big Circular-Image Spotlight Button (Royal Bespoke Package) */}
        <div className="flex justify-center">
          <button
            onClick={onBrowseDestination}
            className="group relative inline-flex items-center gap-4 sm:gap-5 p-2.5 pr-6 sm:pr-8 rounded-full bg-gradient-to-r from-[#161618] via-[#24201B] to-[#161618] text-white border-2 border-[#C5A059] shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-left max-w-full"
          >
            {/* Big Circular Destination Image */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#E8C987] shrink-0 shadow-md relative">
              <img
                src="/themes/kresort.jpg"
                alt="Destination Wedding Royal Bespoke"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#E8C987]">
                <Crown className="w-3.5 h-3.5" />
                <span>Royal Bespoke Package • ₹9,999</span>
              </div>
              <p className="font-heading text-xl sm:text-2xl font-bold text-white leading-tight mt-0.5">
                Destination Wedding Websites
              </p>
              <p className="text-[11px] text-gray-300 mt-0.5">
                Resort &amp; family videos • 3D Gallery • Customizable to your theme →
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
