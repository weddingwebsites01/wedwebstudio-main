import React from 'react';
import { Eye, Video, Sparkles, MessageCircle } from 'lucide-react';
import { getWhatsAppLink, trackLead } from '../config/siteConfig';

export default function Hero({ onBrowseDesigns, onBrowseVideos }) {
  const directBookUrl = getWhatsAppLink(
    'Hi WedWebStudio, please make my wedding invitation website or video.'
  );

  return (
    <section className="pt-24 pb-10 sm:pt-28 sm:pb-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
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

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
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

          <a
            href={directBookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead('Hero Book on WhatsApp', 'Hero CTA')}
            className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-xs sm:text-sm rounded-full transition-all flex items-center justify-center gap-2 min-h-[46px] shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Book on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
