import React from 'react';
import { Palette, FileText, Rocket, Send, ArrowRight } from 'lucide-react';

export default function HowItWorks({ onOpenInquiry }) {
  const steps = [
    {
      num: '01',
      icon: Palette,
      title: 'Choose Your Design',
      desc: 'Select from our signature luxury collection or request a bespoke custom design tailored to your venue.'
    },
    {
      num: '02',
      icon: FileText,
      title: 'Share Details & Photos',
      desc: 'Fill our simple WhatsApp form with your wedding dates, venue locations, pre-wedding photos, & story.'
    },
    {
      num: '03',
      icon: Rocket,
      title: 'Website Ready in 24 Hours',
      desc: 'Our design studio builds and deploys your personalized high-speed interactive wedding website.'
    },
    {
      num: '04',
      icon: Send,
      title: 'Share With Your Guests',
      desc: 'Broadcast your custom link on WhatsApp or print the high-res vector QR code inside physical invite boxes.'
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-[#ECECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            EFFORTLESS 4-STEP PROCESS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            From Selection to Shareable Luxury in 24 Hours
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            We handle 100% of technical design, domain hosting, and asset layout so you can focus on enjoying your celebrations.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((st, index) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-300 group hover:-translate-y-2 hover:shadow-luxury relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-heading text-4xl font-bold text-[#C8A96A]/60 group-hover:text-[#C8A96A] transition-colors">
                      {st.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-white border border-[#ECECEC] flex items-center justify-center text-[#1B1B1B] group-hover:bg-[#1B1B1B] group-hover:text-[#C8A96A] transition-all shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-[#1B1B1B] mb-2 group-hover:text-[#C8A96A] transition-colors">
                    {st.title}
                  </h3>
                  <p className="text-sm text-[#666666] font-light leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 text-gray-300 z-10">
                    →
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenInquiry}
            className="px-8 py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-bold text-sm rounded-full transition-all shadow-luxury flex items-center gap-2 mx-auto group"
          >
            Start Step 1: Choose Your Theme
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#C8A96A] group-hover:text-[#1B1B1B]" />
          </button>
        </div>
      </div>
    </section>
  );
}
