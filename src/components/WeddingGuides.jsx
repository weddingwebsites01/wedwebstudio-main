import React, { useState } from 'react';
import { Sparkles, BookOpen, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { getWhatsAppLink } from '../config/siteConfig';

export default function WeddingGuides() {
  const [activeGuide, setActiveGuide] = useState(0);

  const WHATSAPP_LINK = getWhatsAppLink();

  const guides = [
    {
      title: "Digital Wedding Invitation Wording for Indian Families",
      category: "Etiquette & Wording",
      readTime: "3 min read",
      summary: "Traditional Indian weddings require delicate invitation wording for grandparents, parents, and modern friends.",
      points: [
        "Include formal host names (Parents & Grandparents) at the top of the Haldi and Main Wedding invitation card.",
        "Add clear dress codes for each ceremony (e.g. Traditional Yellow for Haldi, Indo-Western for Sangeet, Royal Ethnic for Pheras).",
        "Provide direct Google Maps venue pins so elders and outstation guests never get lost.",
        "Add a polite note for digital RSVP submissions to help with catering arrangements."
      ]
    },
    {
      title: "How to Collect RSVPs for 400+ Guests Without Chaos",
      category: "Planning & Logistics",
      readTime: "4 min read",
      summary: "Managing plus-ones, meal preferences, and hotel room requirements across multiple events.",
      points: [
        "Use single-click WhatsApp RSVP buttons on your website so guests respond instantly without creating accounts.",
        "Filter dietary preferences (Pure Vegetarian, Jain, Non-Vegetarian) per event for precise catering counts.",
        "Track flight arrival times and hotel check-in requests for outstation family members.",
        "Automate friendly RSVP reminder messages 2 weeks before your big day."
      ]
    },
    {
      title: "Top Destination Wedding Website Tips: Rajasthan & Goa",
      category: "Destination Weddings",
      readTime: "5 min read",
      summary: "Essential features for palace weddings in Jaipur/Udaipur and beach weddings in Goa.",
      points: [
        "Include hotel room allocation details and airport shuttle timing for guests landing in Udaipur/Goa.",
        "Embed ambient sitar ragas or acoustic tunes to create an emotional connection as guests open your site.",
        "Provide local sightseeing tips, weather advisory, and dress recommendations for open-air lawn events.",
        "Add a live photo pool where guests can upload their candid camera captures on wedding night."
      ]
    }
  ];

  return (
    <section id="guides" className="py-20 bg-white border-t border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5] text-[#C8A96A] border border-[#C8A96A]/30 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            WEDDING PLANNING & ETIQUETTE GUIDES
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
            Expert Advice for Your Digital Invitation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#666666] font-light">
            Tips, wording samples, and RSVP strategies to make your wedding celebration effortless.
          </p>
        </div>

        {/* Interactive Guide Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Guide Selector List */}
          <div className="space-y-3">
            {guides.map((g, idx) => (
              <button
                key={idx}
                onClick={() => setActiveGuide(idx)}
                className={`w-full p-5 rounded-2xl text-left border transition-all duration-300 flex items-center justify-between ${
                  activeGuide === idx
                    ? 'bg-[#1B1B1B] text-white border-[#1B1B1B] shadow-md'
                    : 'bg-[#FAF8F5] text-[#1B1B1B] border-[#ECECEC] hover:border-[#C8A96A]'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${activeGuide === idx ? 'text-[#C8A96A]' : 'text-[#666666]'}`}>
                    {g.category}
                  </span>
                  <h3 className="font-heading text-base font-bold leading-snug">
                    {g.title}
                  </h3>
                </div>
                <ChevronRight className={`w-5 h-5 shrink-0 ${activeGuide === idx ? 'text-[#C8A96A]' : 'text-gray-400'}`} />
              </button>
            ))}
          </div>

          {/* Active Guide Content Display */}
          <div className="lg:col-span-2 bg-[#FAF8F5] p-8 sm:p-10 rounded-3xl border border-[#ECECEC] shadow-sm">
            <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-[#ECECEC]">
              <span className="px-3 py-1 bg-white text-[#C8A96A] text-[10px] font-bold uppercase tracking-widest rounded-full border border-[#C8A96A]/30">
                {guides[activeGuide].category}
              </span>
              <span className="text-xs text-[#666666] font-mono">
                {guides[activeGuide].readTime}
              </span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1B1B1B] mb-3">
              {guides[activeGuide].title}
            </h3>

            <p className="text-sm text-[#555555] font-light leading-relaxed mb-6">
              {guides[activeGuide].summary}
            </p>

            <div className="space-y-3.5 mb-8">
              {guides[activeGuide].points.map((pt, i) => (
                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#1B1B1B] font-light">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#ECECEC] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#666666]">Ready to build your custom wedding website?</span>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-xs rounded-full transition-all flex items-center gap-2 group shadow-sm"
              >
                Create My Wedding Website ❤️
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
