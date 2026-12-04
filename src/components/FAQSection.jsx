import React, { useState } from 'react';
import { ESSENTIAL_FAQS } from '../config/siteConfig';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-12 sm:py-16 bg-[#FBF9F5] border-t border-[#EFEAE1]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7430] block mb-1.5">
            FAQ
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#161618]">
            Quick Answers
          </h2>
        </div>

        <div className="space-y-2.5">
          {ESSENTIAL_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-[#EAE2D6] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-heading text-lg font-bold text-[#161618]">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C554E] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#161618]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-[#575049] leading-relaxed border-t border-[#F4EFE6] pt-2.5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
