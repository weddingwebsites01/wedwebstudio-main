import React from 'react';
import { SITE_CONFIG, WEDDING_DESIGNS, getWhatsAppLink } from '../config/siteConfig';
import { Sparkles, MessageCircle } from 'lucide-react';

export default function Footer({ onNavigate, onOpenOrder }) {
  const featuredDesigns = WEDDING_DESIGNS.slice(0, 5);

  const openOriginalSample = (sampleUrl) => {
    window.open(sampleUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-[#161618] text-white pt-12 pb-24 md:pb-10 border-t border-[#2A2A2E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#C5A059] text-[#161618] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-heading text-2xl font-bold text-white">
                WedWeb<span className="text-[#E5C687] italic font-normal">Studio</span>
              </span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Interactive Indian wedding websites (₹1,999–₹9,999) &amp; custom video invitations (₹1,499–₹2,999).
            </p>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => onOpenOrder()}
                className="px-4 py-2 rounded-full bg-[#C5A059] text-[#161618] text-xs font-bold flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#161618] fill-current" />
                <span>Book Now</span>
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-[#E5C687] mb-3">Popular Styles</h3>
            <ul className="space-y-2 text-xs text-gray-300">
              {featuredDesigns.map((design) => (
                <li key={design.id}>
                  <button
                    onClick={() => openOriginalSample(design.sampleUrl)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {design.name} ↗
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-[#E5C687] mb-3">Wedding Guides</h3>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button onClick={() => onNavigate('/indian-wedding-websites')} className="hover:text-white text-left">
                  Indian Wedding Websites
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/digital-wedding-invitation')} className="hover:text-white text-left">
                  Digital Wedding Invitations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/destination-wedding-website')} className="hover:text-white text-left">
                  Destination Resort Websites
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/nri-wedding-website')} className="hover:text-white text-left">
                  NRI Wedding Websites
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-[#E5C687] mb-3">Policies &amp; Support</h3>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-white text-left">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-white text-left">
                  Contact ({SITE_CONFIG.contactPhone})
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/terms')} className="hover:text-white text-left">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/privacy')} className="hover:text-white text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/refund-policy')} className="hover:text-white text-left">
                  Refund &amp; Revision Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/delivery-policy')} className="hover:text-white text-left">
                  Delivery &amp; Hosting Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-gray-400">
          <p>© {new Date().getFullYear()} WedWebStudio. All rights reserved.</p>
          <p>{SITE_CONFIG.contactEmail} • {SITE_CONFIG.supportHours}</p>
        </div>
      </div>
    </footer>
  );
}
