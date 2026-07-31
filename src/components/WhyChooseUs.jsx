import React from 'react';
import { XCircle, CheckCircle2, MapPin, Calendar, Users, Send } from 'lucide-react';

export default function WhyChooseUs({ onOpenInquiry }) {
  const problems = [
    { title: 'Paper Invites Get Lost', desc: 'Couriers delay delivery, cards get misplaced, or relatives lose physical invites.' },
    { title: 'Guests Forget Timings', desc: 'Constant WhatsApp calls asking "What time is Sangeet?" or "What is the dress code?"' },
    { title: 'Maps Become Confusing', desc: 'Outstation guests struggle finding palace venues or resort gates.' },
    { title: 'RSVP Management Is Painful', desc: 'Manually calling 400+ guests to ask for headcount, dietary choices, and stay info.' }
  ];

  const solutions = [
    { title: '1-Click WhatsApp Instant Link', desc: 'Send your stunning wedding link in seconds to guests worldwide.' },
    { title: 'Multi-Day Interactive Itinerary', desc: 'Clear event schedules for Haldi, Mehendi, Sangeet, Pheras & Reception with dress codes.' },
    { title: 'Direct Google Maps Navigation', desc: 'Guests click once for precise turn-by-turn directions directly to resort gates.' },
    { title: 'Automated Instant RSVP Sheet', desc: 'Real-time guest tracking with dietary choices & stay requests synced instantly.' }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            REDEFINING INDIAN WEDDING INVITATIONS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B] leading-tight">
            Why Modern Luxury Couples Are Moving Away From Paper
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            Traditional wedding invites are static and easily forgotten. WedWebStudio turns your wedding into an interactive luxury experience.
          </p>
        </div>

        {/* Split Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Traditional Card Problems */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-red-100 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full mb-6">
                <XCircle className="w-4 h-4" />
                TRADITIONAL PHYSICAL INVITES
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#1B1B1B] mb-6">
                The Frustrations of Paper & Static PDFs
              </h3>
              <div className="space-y-5">
                {problems.map((p, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                      <XCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-[#1B1B1B]">{p.title}</h4>
                      <p className="text-xs sm:text-sm text-[#666666] font-light mt-0.5">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-gray-500">
              *Paper invitations also generate unnecessary environmental waste & heavy courier expense.
            </div>
          </div>

          {/* WedWebStudio Solution */}
          <div className="bg-[#1B1B1B] text-white p-8 sm:p-10 rounded-3xl border border-[#C8A96A]/30 shadow-luxury flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8A96A]/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C8A96A]/20 text-[#C8A96A] text-xs font-bold rounded-full mb-6 border border-[#C8A96A]/30">
                <CheckCircle2 className="w-4 h-4" />
                WEDWEBSTUDIO DIGITAL SUITE
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-6">
                How WedWebStudio Solves Every Problem
              </h3>
              <div className="space-y-5">
                {solutions.map((s, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-7 h-7 rounded-full bg-[#C8A96A]/20 text-[#C8A96A] flex items-center justify-center shrink-0 mt-0.5 border border-[#C8A96A]/40">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-[#C8A96A]">{s.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-light">
                Ready to upgrade your wedding invite?
              </span>
              <button
                onClick={onOpenInquiry}
                className="px-5 py-2 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-xs rounded-full transition-all shadow-md"
              >
                Create Your Website ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
