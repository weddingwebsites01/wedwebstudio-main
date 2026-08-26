import React, { useState } from 'react';
import { ESSENTIAL_FAQS } from '../config/siteConfig';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            GOT QUESTIONS?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[#666666] font-light">
            Quick answers to help you choose your wedding website.
          </p>
        </div>

        {/* Essential FAQ Accordion */}
        <div className="space-y-3.5">
          {ESSENTIAL_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-[#ECECEC] overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-heading text-lg sm:text-xl font-bold text-[#1B1B1B] flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#C8A96A] shrink-0" />
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#1B1B1B] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#1B1B1B] text-[#C8A96A]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#555555] font-light leading-relaxed border-t border-gray-100 animate-fade-up">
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
