import React, { useState } from 'react';
import { TEMPLATES_DATA, getWhatsAppLink } from '../data/mockData';
import { SITE_CONFIG } from '../config/siteConfig';
import { ExternalLink, ArrowRight, Check, MessageCircle } from 'lucide-react';

export default function TemplateCollection({ onOpenInquiry }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Royal', 'Minimal', 'Floral', 'Traditional', 'Luxury', 'Modern'];

  const filteredTemplates = selectedCategory === 'All'
    ? TEMPLATES_DATA
    : TEMPLATES_DATA.filter(t => t.category === selectedCategory);

  return (
    <section id="templates" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            CURATED DESIGN THEMES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1B1B]">
            Explore Our Signature Wedding Collection
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light">
            Each theme is tailored for specific wedding styles — from royal palace maharani grandeur to sleek minimalist galas.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[#1B1B1B] text-[#C8A96A] shadow-md'
                  : 'bg-white text-[#666666] border border-[#ECECEC] hover:border-[#C8A96A] hover:text-[#1B1B1B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((tpl) => {
            const demoUrl = tpl.demoUrl || SITE_CONFIG.defaultDemoUrl;
            const whatsappLink = getWhatsAppLink(`Hi, I'm interested in the ${tpl.name} wedding website theme.`);

            return (
              <div
                key={tpl.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#ECECEC] hover:border-[#C8A96A] transition-all duration-500 group hover:-translate-y-2 hover:shadow-luxury flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    <img
                      src={tpl.heroImage}
                      alt={tpl.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    {tpl.popular && (
                      <div className="absolute top-4 left-4 px-3 py-1 bg-[#1B1B1B] text-[#C8A96A] text-[10px] font-bold uppercase tracking-widest rounded-full shadow-md border border-[#C8A96A]/30">
                        Popular Theme
                      </div>
                    )}
                    {/* Category Pill */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md text-[#1B1B1B] text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                      {tpl.category}
                    </div>

                    {/* Hover Overlay Buttons */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                      <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-white text-[#1B1B1B] font-bold text-xs rounded-full shadow-lg hover:bg-[#C8A96A] transition-all flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-[#1B1B1B] text-white font-bold text-xs rounded-full shadow-lg hover:bg-[#C8A96A] hover:text-[#1B1B1B] transition-all flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#C8A96A]" />
                        Book Theme
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-heading text-2xl font-bold text-[#1B1B1B] mb-2 group-hover:text-[#C8A96A] transition-colors">
                      {tpl.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#666666] font-light leading-relaxed mb-4">
                      {tpl.tagline}
                    </p>

                    {/* Features badges */}
                    <div className="space-y-1.5 border-t border-gray-100 pt-4">
                      {tpl.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-600 font-light">
                          <Check className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gray-50">
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#1B1B1B] hover:text-[#C8A96A] transition-colors flex items-center gap-1"
                  >
                    View Live Demo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#FAF8F5] hover:bg-[#1B1B1B] hover:text-[#C8A96A] text-[#1B1B1B] text-xs font-semibold rounded-full border border-[#ECECEC] transition-all flex items-center gap-1"
                  >
                    Select Theme
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
