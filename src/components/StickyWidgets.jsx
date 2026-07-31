import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, Volume2, VolumeX } from 'lucide-react';

export default function StickyWidgets() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [ambientAudio, setAmbientAudio] = useState(false);

  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll Progress Bar at the top of viewport */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#C8A96A] via-[#EAD7AA] to-[#C8A96A] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Action Buttons (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* Scroll Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white border border-[#ECECEC] text-[#1B1B1B] shadow-md hover:bg-[#1B1B1B] hover:text-[#C8A96A] transition-all flex items-center justify-center animate-fade-up"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Ambient Audio Toggle */}
        <button
          onClick={() => setAmbientAudio(!ambientAudio)}
          className={`w-10 h-10 rounded-full border shadow-md flex items-center justify-center transition-all ${
            ambientAudio
              ? 'bg-[#1B1B1B] text-[#C8A96A] border-[#C8A96A]'
              : 'bg-white text-[#666666] border-[#ECECEC] hover:text-[#1B1B1B]'
          }`}
          title={ambientAudio ? 'Mute Sitar Melody' : 'Play Ambient Sitar Melody'}
        >
          {ambientAudio ? <Volume2 className="w-4 h-4 text-[#C8A96A] animate-pulse" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Sticky WhatsApp CTA */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl flex items-center gap-2 text-xs font-bold transition-all hover:scale-105 group border border-white/20"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="hidden sm:inline">Book on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
