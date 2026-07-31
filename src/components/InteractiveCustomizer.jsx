import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Calendar, Heart, Globe, ArrowRight, Check } from 'lucide-react';

export default function InteractiveCustomizer({ onOpenInquiry }) {
  const [groomName, setGroomName] = useState('Aarav');
  const [brideName, setBrideName] = useState('Diya');
  const [weddingDate, setWeddingDate] = useState('2026-12-18');
  const [selectedTheme, setSelectedTheme] = useState('Royal Palace Gold');
  const [previewGenerated, setPreviewGenerated] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    setPreviewGenerated(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C8A96A', '#D9A5A5', '#1B1B1B']
    });
  };

  const formattedUrl = `wedweb.studio/${groomName.toLowerCase().trim().replace(/\s+/g, '')}-${brideName.toLowerCase().trim().replace(/\s+/g, '')}`;

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#FAF8F5] border-b border-[#ECECEC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#C8A96A]/40 rounded-full text-xs font-semibold text-[#1B1B1B] shadow-sm mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
            INSTANT PERSONALIZED PREVIEW TOOL
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            See Your Own Wedding Website Live Now
          </h2>
          <p className="mt-3 text-base text-[#666666] font-light">
            Type your names and select your theme below to visualize your custom URL and luxury digital invitation card instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Panel */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[#ECECEC] shadow-luxury">
            <h3 className="font-heading text-xl font-bold text-[#1B1B1B] mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#C8A96A] fill-[#C8A96A]" />
              Personalization Details
            </h3>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                  Groom's First Name
                </label>
                <input
                  type="text"
                  value={groomName}
                  onChange={(e) => setGroomName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] bg-[#FAF8F5] text-[#1B1B1B] font-medium text-sm outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                  Bride's First Name
                </label>
                <input
                  type="text"
                  value={brideName}
                  onChange={(e) => setBrideName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] bg-[#FAF8F5] text-[#1B1B1B] font-medium text-sm outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                  Wedding Date
                </label>
                <input
                  type="date"
                  value={weddingDate}
                  onChange={(e) => setWeddingDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] bg-[#FAF8F5] text-[#1B1B1B] font-medium text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
                  Select Theme Aesthetic
                </label>
                <select
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] bg-[#FAF8F5] text-[#1B1B1B] font-medium text-sm outline-none transition-all"
                >
                  <option>Royal Palace Gold</option>
                  <option>Minimalist Ivory</option>
                  <option>Udaipur Garden Bloom</option>
                  <option>Heritage Marigold</option>
                  <option>Midnight Gold Luxury</option>
                  <option>Goa Coastal Sun</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group mt-2"
              >
                <Sparkles className="w-4 h-4 text-[#C8A96A] group-hover:text-[#1B1B1B]" />
                Generate Live Card Preview
              </button>
            </form>
          </div>

          {/* Right Live Preview Card */}
          <div className="lg:col-span-7 bg-[#1B1B1B] text-white p-6 sm:p-10 rounded-3xl border border-[#C8A96A]/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#C8A96A]/10 rounded-bl-full pointer-events-none" />

            <div>
              {/* Domain URL Bar */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-xs text-gray-300 font-mono mb-8">
                <Globe className="w-4 h-4 text-[#C8A96A]" />
                <span className="text-gray-400">https://</span>
                <span className="text-[#C8A96A] font-bold">{formattedUrl}</span>
              </div>

              {/* Personalized Banner Card */}
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/15 text-center relative overflow-hidden">
                <span className="text-[11px] uppercase tracking-widest text-[#C8A96A] font-semibold block mb-2">
                  TOGETHER WITH THEIR FAMILIES
                </span>
                <h3 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-2">
                  {groomName || 'Aarav'} & {brideName || 'Diya'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 font-light tracking-wide uppercase">
                  INVITE YOU TO CELEBRATE THEIR WEDDING
                </p>
                <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#C8A96A]/60 to-transparent w-3/4 mx-auto" />
                <p className="text-sm font-semibold text-[#C8A96A] flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {weddingDate ? new Date(weddingDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'December 18, 2026'}
                </p>
                <p className="text-xs text-gray-400 mt-1">Theme: {selectedTheme}</p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-gray-400 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-400" />
                Custom domain ready for your couple names
              </span>
              <button
                onClick={onOpenInquiry}
                className="w-full sm:w-auto px-6 py-3 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-xs rounded-full transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                Claim This Custom Domain ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
