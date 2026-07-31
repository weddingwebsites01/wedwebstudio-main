import React, { useState } from 'react';
import { Shield, Sparkles, Phone, Mail, MapPin, Clock, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

export function AboutPage({ onOpenInquiry }) {
  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            OUR STORY & MISSION
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#1B1B1B]">
            Crafting Digital Elegance for Once-in-a-Lifetime Celebrations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#666666] font-light leading-relaxed">
            WedWebStudio was born out of a simple vision: Indian weddings are grand, romantic, and deeply emotional — your digital invitations should match that exact same standard of luxury.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#ECECEC] shadow-luxury space-y-8 text-sm text-[#666666] font-light leading-relaxed">
          <h2 className="font-heading text-2xl font-bold text-[#1B1B1B]">
            The WedWebStudio Promise
          </h2>
          <p>
            We don't sell cookie-cutter templates or automated automated drag-and-drop tools. Every single website created by WedWebStudio is hand-crafted by senior UI designers who understand high-fashion typography, color harmony, and seamless guest experience.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-gray-100 text-center">
            <div className="p-4 rounded-2xl bg-[#FAF8F5]">
              <span className="font-heading text-3xl font-bold text-[#C8A96A]">350+</span>
              <span className="block text-xs font-semibold text-[#1B1B1B] mt-1">Weddings Crafted</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8F5]">
              <span className="font-heading text-3xl font-bold text-[#C8A96A]">15,000+</span>
              <span className="block text-xs font-semibold text-[#1B1B1B] mt-1">RSVPs Processed</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8F5]">
              <span className="font-heading text-3xl font-bold text-[#C8A96A]">24 Hours</span>
              <span className="block text-xs font-semibold text-[#1B1B1B] mt-1">Average Turnaround</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onOpenInquiry }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            CONCIERGE & SUPPORT
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#1B1B1B]">
            Get In Touch With Our Studio
          </h1>
          <p className="mt-2 text-base text-[#666666] font-light">
            Our wedding design consultants are available 7 days a week on WhatsApp and Email.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 bg-[#1B1B1B] text-white p-8 rounded-3xl border border-[#C8A96A]/30 space-y-6">
            <h3 className="font-heading text-2xl font-bold text-[#C8A96A]">Studio Concierge</h3>
            
            <div className="space-y-4 text-xs font-light text-gray-300">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C8A96A]" />
                <span>+91 98765 43210 (WhatsApp Available)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C8A96A]" />
                <span>concierge@wedweb.studio</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                <span>WedWebStudio Atelier, Jubilee Hills, Hyderabad & Connaught Place, New Delhi</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C8A96A]" />
                <span>10:00 AM - 9:00 PM IST (Mon - Sun)</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white p-8 rounded-3xl border border-[#ECECEC] shadow-luxury">
            {!submitted ? (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <h3 className="font-heading text-xl font-bold text-[#1B1B1B] mb-2">Send Direct Message</h3>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Your Name</label>
                  <input type="text" required className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs outline-none focus:border-[#C8A96A]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">WhatsApp / Phone Number</label>
                  <input type="tel" required className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs outline-none focus:border-[#C8A96A]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">How can we help?</label>
                  <textarea rows="4" required className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs outline-none focus:border-[#C8A96A]" />
                </div>
                <button type="submit" className="w-full py-3 bg-[#1B1B1B] text-white hover:bg-[#C8A96A] hover:text-[#1B1B1B] font-bold text-xs rounded-xl transition-all">
                  Send Message
                </button>
              </form>
            ) : (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-[#C8A96A] mx-auto mb-3" />
                <h4 className="font-heading text-2xl font-bold text-[#1B1B1B]">Message Sent!</h4>
                <p className="text-xs text-gray-600 font-light mt-1">Our concierge team will reply on WhatsApp within 15 minutes.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalPage({ title, lastUpdated, content }) {
  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            LEGAL & POLICIES
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#1B1B1B]">{title}</h1>
          <p className="text-xs text-gray-500 font-light mt-1">Last Updated: {lastUpdated}</p>
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#ECECEC] shadow-sm space-y-6 text-sm text-[#666666] font-light leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
}
