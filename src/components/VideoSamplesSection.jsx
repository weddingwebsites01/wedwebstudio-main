import React, { useState } from 'react';
import {
  ALL_VIDEO_SAMPLES,
  VIDEO_SAMPLES_1499,
  VIDEO_SAMPLES_2999,
  getWhatsAppLink,
  trackLead,
  trackMetaEvent
} from '../config/siteConfig';
import { Play, X, Video, MessageCircle } from 'lucide-react';

export default function VideoSamplesSection() {
  const [filter, setFilter] = useState('all');
  const [activeVideo, setActiveVideo] = useState(null);

  const visibleVideos =
    filter === '2999'
      ? VIDEO_SAMPLES_2999
      : filter === '1499'
      ? VIDEO_SAMPLES_1499
      : ALL_VIDEO_SAMPLES;

  const bookVideoOnWhatsApp = (vid) => {
    trackLead(`${vid.name} (${vid.price})`, 'Video Invitation');
    const msg = `Hi WedWebStudio, please make my wedding video invitation in the "${vid.name}" (${vid.price}) style.`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="videos" className="py-10 sm:py-14 bg-[#FBF9F5] border-t border-[#EFEAE1]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#9A7430] mb-1">
            <Video className="w-3.5 h-3.5" />
            WHATSAPP VIDEO INVITATIONS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#161618]">
            Custom Wedding Video Invites
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5C554E]">
            <strong>₹2,999 Royal 3D</strong> multi-scene animations &amp; <strong>₹1,499 Classic</strong> HD motion invites.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
              filter === 'all'
                ? 'bg-[#161618] text-[#E8C987] border-[#161618]'
                : 'bg-white text-[#5C554E] border-[#E5DEC9]'
            }`}
          >
            All Videos
          </button>
          <button
            onClick={() => setFilter('2999')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
              filter === '2999'
                ? 'bg-[#161618] text-[#E8C987] border-[#161618]'
                : 'bg-white text-[#5C554E] border-[#E5DEC9]'
            }`}
          >
            Royal 3D • ₹2,999
          </button>
          <button
            onClick={() => setFilter('1499')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
              filter === '1499'
                ? 'bg-[#161618] text-[#E8C987] border-[#161618]'
                : 'bg-white text-[#5C554E] border-[#E5DEC9]'
            }`}
          >
            Classic • ₹1,499
          </button>
        </div>

        {/* Side-by-Side Mixed Video Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {visibleVideos.map((vid) => {
            const isRoyal = vid.price === '₹2,999';
            return (
              <div
                key={vid.id}
                className={`bg-white rounded-2xl overflow-hidden border transition-all flex flex-col justify-between group ${
                  isRoyal
                    ? 'border-[#C5A059] shadow-sm'
                    : 'border-[#EAE2D6] hover:border-[#C5A059]'
                }`}
              >
                <div
                  onClick={() => {
                    trackMetaEvent('ViewContent', { content_name: vid.name, content_category: 'Video Sample' });
                    setActiveVideo(vid);
                  }}
                  className="relative aspect-[9/15] bg-[#161618] cursor-pointer overflow-hidden"
                >
                  <video
                    src={`${vid.src}#t=0.5`}
                    preload="metadata"
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex items-center justify-center">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 text-[#161618] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] transition-colors">
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold ${
                        isRoyal
                          ? 'bg-[#C5A059] text-[#161618]'
                          : 'bg-white/95 text-[#161618]'
                      }`}
                    >
                      {vid.tier}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/80 text-white text-[10px] font-bold">
                      {vid.price}
                    </span>
                  </div>

                  <div className="absolute bottom-2 left-2.5 right-2.5">
                    <h3 className="font-heading text-sm sm:text-base font-bold text-white leading-tight truncate">
                      {vid.name}
                    </h3>
                    <p className="text-[10px] text-gray-300 truncate">{vid.tierDesc}</p>
                  </div>
                </div>

                <div className="p-2">
                  <button
                    onClick={() => bookVideoOnWhatsApp(vid)}
                    className={`w-full py-2 rounded-full text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5 min-h-[36px] group/btn ${
                      isRoyal
                        ? 'bg-[#161618] hover:bg-[#25D366] text-white border border-[#C5A059]'
                        : 'bg-[#161618] hover:bg-[#25D366] text-white'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover/btn:text-white fill-current shrink-0" />
                    <span>Book {vid.price}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* On-Demand Video Player Modal */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm bg-[#161618] rounded-3xl overflow-hidden border border-[#C5A059]/40 shadow-2xl"
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-white/10">
              <div>
                <h3 className="font-heading text-lg font-bold text-white leading-none">
                  {activeVideo.name}
                </h3>
                <span className="text-[11px] text-[#E5C687] font-semibold">
                  {activeVideo.tier} • {activeVideo.price}
                </span>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20"
                aria-label="Close Video"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center">
              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[68vh] object-contain"
              />
            </div>

            <div className="p-3.5 bg-[#161618] border-t border-white/10">
              <button
                onClick={() => {
                  const chosen = activeVideo;
                  setActiveVideo(null);
                  bookVideoOnWhatsApp(chosen);
                }}
                className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Book {activeVideo.tier} ({activeVideo.price})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
