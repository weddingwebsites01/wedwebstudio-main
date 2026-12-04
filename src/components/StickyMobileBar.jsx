import React from 'react';
import { getWhatsAppLink } from '../config/siteConfig';
import { Eye, Sparkles, MessageCircle } from 'lucide-react';

export default function StickyMobileBar({ onBrowseDesigns, onOpenOrder }) {
  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6DFD3] px-3 py-2.5 shadow-[0_-6px_24px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <button
            onClick={onBrowseDesigns}
            className="py-2.5 px-3 rounded-full bg-[#F4EFE6] text-[#161618] font-bold text-xs flex items-center justify-center gap-1.5 min-h-[42px]"
          >
            <Eye className="w-4 h-4 text-[#9A7430]" />
            <span>View Samples</span>
          </button>
          <button
            onClick={() => onOpenOrder()}
            className="py-2.5 px-3 rounded-full bg-[#161618] text-[#E8C987] font-bold text-xs flex items-center justify-center gap-1.5 min-h-[42px]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book Now</span>
          </button>
        </div>
      </div>

      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-5 right-5 z-40 px-4 py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-xl items-center gap-2 text-xs font-bold transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4 fill-current" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
