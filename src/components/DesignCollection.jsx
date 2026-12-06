import React from 'react';
import { WEDDING_DESIGNS, getWhatsAppLink, trackLead, trackMetaEvent } from '../config/siteConfig';
import { ExternalLink, Sparkles, Crown, MessageCircle } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Destination Wedding',
  'Royal & Resort',
  'Interactive',
  'Traditional',
  'Modern'
];

export default function DesignCollection({ activeCategory, onCategoryChange }) {
  const filteredDesigns =
    activeCategory === 'All'
      ? WEDDING_DESIGNS
      : WEDDING_DESIGNS.filter((d) => d.category === activeCategory);

  const openOriginalSample = (design) => {
    trackMetaEvent('ViewContent', { content_name: design.name, content_category: 'Website Sample' });
    window.open(design.sampleUrl, '_blank', 'noopener,noreferrer');
  };

  const bookDesignOnWhatsApp = (design) => {
    trackLead(design.name, 'Website Sample');
    const msg = `Hi WedWebStudio, please make my wedding invitation website in the "${design.name}" style.`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="designs" className="py-10 sm:py-14 bg-white border-t border-[#EFEAE1]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7430] block mb-1">
            LIVE WEBSITE COLLECTION
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#161618]">
            Choose Your Wedding Website Style
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const isDestination = cat === 'Destination Wedding';

            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 border flex items-center gap-1.5 ${isDestination
                    ? isActive
                      ? 'bg-[#161618] text-[#E8C987] border-[#C5A059] shadow-sm'
                      : 'bg-gradient-to-r from-[#C5A059]/25 to-[#E8C987]/35 text-[#161618] border-[#C5A059] hover:bg-[#C5A059]/40'
                    : isActive
                      ? 'bg-[#161618] text-[#E8C987] border-[#161618]'
                      : 'bg-[#FBF9F5] text-[#5C554E] border-[#E6DFD3] hover:border-[#C5A059]'
                  }`}
              >
                {isDestination && <Crown className="w-3.5 h-3.5 text-[#9A7430]" />}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Compact Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredDesigns.map((design) => (
            <article
              key={design.id}
              className={`rounded-2xl overflow-hidden border transition-all flex flex-col justify-between group ${design.isBespoke
                  ? 'bg-[#FAF5EB] border-[#C5A059] shadow-sm'
                  : 'bg-[#FBF9F5] border-[#EAE2D6] hover:border-[#C5A059]'
                }`}
            >
              <div>
                <div
                  onClick={() => openOriginalSample(design)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openOriginalSample(design);
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D1B18] cursor-pointer"
                >
                  <img
                    src={design.thumbnail}
                    alt={`${design.name} Wedding Website`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${design.isBespoke
                        ? 'bg-[#161618] text-[#E8C987] border border-[#C5A059]'
                        : 'bg-[#C5A059] text-[#161618]'
                      }`}
                  >
                    {design.badge}
                  </span>
                  <div className="absolute bottom-2 left-2.5 right-2.5">
                    <h3 className="font-heading text-base sm:text-xl font-bold text-white leading-tight truncate">
                      {design.name}
                    </h3>
                  </div>
                </div>

                <div className="px-2.5 pt-2.5 pb-1.5 sm:px-3.5 sm:pt-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-1.5 ${design.isBespoke
                        ? 'bg-[#C5A059] text-[#161618]'
                        : 'bg-[#161618] text-[#E8C987]'
                      }`}
                  >
                    {design.priceRange}
                  </span>

                  {design.customizableNote && (
                    <p className="text-[10px] font-bold text-[#8A6623] flex items-center gap-1 mb-1">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span>{design.customizableNote}</span>
                    </p>
                  )}

                  <p className="text-[11px] sm:text-xs text-[#575049] leading-snug line-clamp-2">
                    {design.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-2.5 pb-2.5 pt-2 sm:px-3.5 sm:pb-3.5 flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => openOriginalSample(design)}
                  className="flex-1 py-2 px-2 rounded-full bg-white border border-[#DED5C6] hover:border-[#161618] text-[#161618] font-bold text-[11px] sm:text-xs transition-colors flex items-center justify-center gap-1 min-h-[38px]"
                >
                  <span>Demo</span>
                  <ExternalLink className="w-3 h-3 text-[#9A7430]" />
                </button>
                <button
                  onClick={() => bookDesignOnWhatsApp(design)}
                  className="flex-1 py-2 px-2 rounded-full bg-[#161618] hover:bg-[#25D366] text-white font-bold text-[11px] sm:text-xs transition-colors flex items-center justify-center gap-1.5 min-h-[38px] group/btn"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover/btn:text-white fill-current shrink-0" />
                  <span>Book</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
