import React from 'react';
import { getWhatsAppLink } from '../config/siteConfig';
import { Sparkles, MessageCircle } from 'lucide-react';

export default function HowItWorks() {
  const WHATSAPP_LINK = getWhatsAppLink();

  const steps = [
    {
      num: '1',
      title: 'Choose Your Design',
      desc: 'Select from our 4 live demo styles or request custom colors.'
    },
    {
      num: '2',
      title: 'Share Your Details',
      desc: 'Send your event dates, venue maps, and photos on WhatsApp.'
    },
    {
      num: '3',
      title: 'We Build Your Website',
      desc: 'Our design studio delivers your live website within 24 hours.'
    },
    {
      num: '4',
      title: 'Share It With Your Guests',
      desc: 'Send your link via WhatsApp or print the custom QR code.'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-white border-b border-[#ECECEC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            SIMPLE & FAST PROCESS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
            How It Works
          </h2>
          <p className="text-sm text-[#666666] font-light mt-2">
            Get your live interactive wedding website delivered in 4 simple steps.
          </p>
        </div>

        {/* 4 Minimal Step Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((st, index) => (
            <div
              key={st.num}
              className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#ECECEC] text-center flex flex-col justify-between items-center relative"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#1B1B1B] text-[#C8A96A] font-heading font-bold text-lg flex items-center justify-center mx-auto mb-4 shadow-sm">
                  {st.num}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B] mb-2">
                  {st.title}
                </h3>
                <p className="text-xs text-[#666666] font-light leading-relaxed">
                  {st.desc}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-gray-300 font-bold z-10">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-bold text-xs rounded-full transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            Create My Wedding Website ❤️
          </a>
        </div>
      </div>
    </section>
  );
}
