import React, { useState } from 'react';
import { Sparkles, ArrowRight, Instagram, Facebook, Twitter, Mail, CheckCircle2 } from 'lucide-react';

export default function Footer({ setActivePage, onOpenInquiry }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 5000);
    }
  };

  return (
    <footer className="bg-[#141414] text-white pt-20 pb-12 border-t border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1B1B1B] to-[#333333] flex items-center justify-center text-[#C8A96A] border border-[#C8A96A]/40">
                <Sparkles className="w-4 h-4 text-[#C8A96A]" />
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">
                WedWeb<span className="text-[#C8A96A] italic font-normal">Studio</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 font-light max-w-sm leading-relaxed mb-6">
              We craft haute-couture, interactive digital wedding websites & invitations for discerning couples celebrating in India and worldwide destinations.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="max-w-sm">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                Subscribe for Wedding Design Inspiration
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/10 border border-white/15 rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#C8A96A]"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#C8A96A] text-[#1B1B1B] font-bold rounded-xl text-xs hover:bg-[#EAD7AA] transition-colors shrink-0"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-green-400 font-medium mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Welcome! You are now subscribed.
                </p>
              )}
            </form>
          </div>

          {/* Column 2: Templates */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#C8A96A] mb-4">Templates</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li><button onClick={() => setActivePage('templates')} className="hover:text-white transition-colors">Royal Palace Jaipur</button></li>
              <li><button onClick={() => setActivePage('templates')} className="hover:text-white transition-colors">Minimalist Ivory</button></li>
              <li><button onClick={() => setActivePage('templates')} className="hover:text-white transition-colors">Udaipur Garden Bloom</button></li>
              <li><button onClick={() => setActivePage('templates')} className="hover:text-white transition-colors">Heritage Marigold</button></li>
              <li><button onClick={() => setActivePage('templates')} className="hover:text-white transition-colors">Midnight Gold Luxury</button></li>
              <li><button onClick={() => setActivePage('templates')} className="hover:text-white transition-colors">Goa Coastal Sun</button></li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#C8A96A] mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li><button onClick={() => setActivePage('about')} className="hover:text-white transition-colors">About WedWebStudio</button></li>
              <li><button onClick={() => setActivePage('features')} className="hover:text-white transition-colors">Features Overview</button></li>
              <li><button onClick={() => setActivePage('pricing')} className="hover:text-white transition-colors">Pricing Tiers</button></li>
              <li><button onClick={() => setActivePage('portfolio')} className="hover:text-white transition-colors">Real Weddings Portfolio</button></li>
              <li><button onClick={() => setActivePage('blog')} className="hover:text-white transition-colors">Wedding Insights Blog</button></li>
              <li><button onClick={onOpenInquiry} className="hover:text-white transition-colors">Custom Inquiry</button></li>
            </ul>
          </div>

          {/* Column 4: Support & Legal */}
          <div>
            <h4 className="font-heading text-lg font-bold text-[#C8A96A] mb-4">Support & Legal</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li><button onClick={() => setActivePage('faq')} className="hover:text-white transition-colors">Help Center & FAQ</button></li>
              <li><button onClick={() => setActivePage('contact')} className="hover:text-white transition-colors">Contact Concierge</button></li>
              <li><button onClick={() => setActivePage('privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => setActivePage('terms')} className="hover:text-white transition-colors">Terms of Service</button></li>
              <li><button onClick={() => setActivePage('refund')} className="hover:text-white transition-colors">Refund Policy</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-light gap-4">
          <p>© {new Date().getFullYear()} WedWebStudio Technologies Pvt. Ltd. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#C8A96A] hover:bg-white/10 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#C8A96A] hover:bg-white/10 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#C8A96A] hover:bg-white/10 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="mailto:hello@wedweb.studio" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#C8A96A] hover:bg-white/10 transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
