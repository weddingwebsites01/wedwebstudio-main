import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/mockData';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQ_ITEMS.filter(
    item =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            GOT QUESTIONS?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#666666] font-light">
            Everything you need to know about setting up your WedWebStudio digital invitation.
          </p>

          {/* Search Bar */}
          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. RSVP, speed, domains)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#ECECEC] rounded-full text-xs font-medium text-[#1B1B1B] focus:border-[#C8A96A] focus:outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#ECECEC] overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-heading text-xl font-bold text-[#1B1B1B] flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#C8A96A] shrink-0" />
                      {faq.q}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#1B1B1B] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#1B1B1B] text-[#C8A96A]' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-sm text-[#666666] font-light leading-relaxed border-t border-gray-100 animate-fade-up">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-gray-500 text-sm">
              No matching questions found. Contact our WhatsApp concierge for instant answers!
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
