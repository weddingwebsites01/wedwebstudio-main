import React from 'react';
import { Sparkles, Heart, CheckCircle2, MessageCircle } from 'lucide-react';

export default function AboutSection() {
  const WHATSAPP_LINK = "https://wa.me/919653915659?text=Hi%2C%20I%27m%20interested%20in%20getting%20a%20wedding%20website.%20Please%20share%20the%20details.";

  return (
    <section id="about" className="py-20 bg-[#FAF8F5] border-t border-[#ECECEC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#ECECEC] shadow-luxury flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF8F5] border border-[#C8A96A]/40 rounded-full text-xs font-semibold text-[#1B1B1B]">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />
              ABOUT WEDWEBSTUDIO
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
              Creating Elegant, Modern & Personalized Wedding Websites
            </h2>

            <p className="text-sm sm:text-base text-[#555555] font-light leading-relaxed">
              At <strong className="text-[#1B1B1B]">WedWebStudio</strong>, we create elegant, modern, and personalized wedding websites that help couples share their special day beautifully with guests worldwide. From RSVP management to event timelines and Google Maps directions, we make wedding invitations interactive, memorable, and stress-free.
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#1B1B1B]">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#C8A96A]" /> 24-Hour Turnaround</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#C8A96A]" /> 100% Mobile Friendly</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#C8A96A]" /> Unlimited Revisions</span>
            </div>
          </div>

          <div className="shrink-0 w-full md:w-auto text-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-8 py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-bold text-xs rounded-full transition-all shadow-md flex items-center justify-center gap-2 group"
            >
              <MessageCircle className="w-4 h-4 text-[#C8A96A] group-hover:text-[#1B1B1B]" />
              Start Your Wedding Website
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
