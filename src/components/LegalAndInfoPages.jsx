import React, { useState } from 'react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import { ArrowLeft, CheckCircle2, Phone, Mail, Clock, MessageCircle, Sparkles } from 'lucide-react';

function PageShell({ eyebrow, title, updated, onBack, children }) {
  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#FBF9F5] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C554E] hover:text-[#161618] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9A7430] block mb-2">
            {eyebrow}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#161618] leading-tight">
            {title}
          </h1>
          {updated && (
            <p className="text-xs text-[#6E675F] mt-2">Last Updated: {updated}</p>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E2D8] shadow-sm space-y-6 text-sm text-[#4A453E] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export function AboutPage({ onBack, onOpenOrder }) {
  return (
    <PageShell eyebrow="ABOUT WEDWEBSTUDIO" title="Crafting Memorable Digital Wedding Welcomes" onBack={onBack}>
      <p>
        WedWebStudio was created to solve a simple, frustrating problem faced by modern Indian families: printed wedding cards are expensive and hard to update, while generic PDF files look cramped on mobile phones and leave guests calling endlessly for Google Maps directions.
      </p>
      <p>
        We combine refined editorial design with fast, mobile-first web engineering so couples receive a polished, custom wedding website in just 24 to 48 hours—without ever touching a confusing DIY builder.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#EAE2D6] text-center">
          <span className="font-heading text-3xl font-bold text-[#9A7430] block">Custom</span>
          <span className="text-xs font-semibold text-[#161618]">Websites &amp; Video Invites</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#EAE2D6] text-center">
          <span className="font-heading text-3xl font-bold text-[#9A7430] block">24–48 Hrs</span>
          <span className="text-xs font-semibold text-[#161618]">Express Preview Turnaround</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#EAE2D6] text-center">
          <span className="font-heading text-3xl font-bold text-[#9A7430] block">4.9★</span>
          <span className="text-xs font-semibold text-[#161618]">Rated by Couples & Families</span>
        </div>
      </div>
      <div className="pt-4">
        <button
          onClick={() => onOpenOrder()}
          className="px-6 py-3.5 rounded-full bg-[#161618] hover:bg-[#C5A059] text-white hover:text-[#161618] text-xs font-bold transition-all inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Start Your Wedding Website
        </button>
      </div>
    </PageShell>
  );
}

export function ContactPage({ onBack }) {
  const [sent, setSent] = useState(false);

  return (
    <PageShell eyebrow="STUDIO CONCIERGE" title="Contact & Support" onBack={onBack}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 bg-[#161618] text-white p-6 rounded-2xl space-y-4">
          <h2 className="font-heading text-2xl font-bold text-[#E8C987]">Direct Studio Desk</h2>
          <div className="space-y-3 text-xs text-gray-300">
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>{SITE_CONFIG.contactPhone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>{SITE_CONFIG.contactEmail}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>{SITE_CONFIG.supportHours}</span>
            </p>
          </div>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-full bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-2 mt-2"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-7">
          {!sent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-3.5"
            >
              <h2 className="font-heading text-2xl font-bold text-[#161618]">Request a Callback</h2>
              <input
                type="text"
                required
                placeholder="Your Full Name"
                className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#E5DEC9] text-xs outline-none focus:border-[#C5A059]"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp / Phone Number"
                className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#E5DEC9] text-xs outline-none focus:border-[#C5A059]"
              />
              <textarea
                rows="4"
                required
                placeholder="Tell us your wedding month and which design you liked..."
                className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#E5DEC9] text-xs outline-none focus:border-[#C5A059]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#161618] hover:bg-[#C5A059] text-white hover:text-[#161618] text-xs font-bold transition-colors"
              >
                Submit Callback Request
              </button>
            </form>
          ) : (
            <div className="text-center py-10">
              <CheckCircle2 className="w-12 h-12 text-[#2E7D4F] mx-auto mb-3" />
              <h3 className="font-heading text-2xl font-bold text-[#161618]">Request Received!</h3>
              <p className="text-xs text-[#5C554E] mt-1">
                Our design consultant will reach out to you shortly on WhatsApp.
              </p>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

export function TermsPage({ onBack }) {
  return (
    <PageShell eyebrow="LEGAL & POLICIES" title="Terms & Conditions" updated="December 2026" onBack={onBack}>
      <p>
        Welcome to WedWebStudio. By booking a wedding website package or paying a booking advance, you agree to the transparent terms below designed to protect both your celebration timeline and our studio quality.
      </p>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">1. Order Confirmation & Intake</h2>
        <p>
          Your production slot is reserved upon receipt of the 50% booking advance (or full booking). The 24–48 hour delivery timeline begins once your complete event details, venue links, and curated photos are submitted via our intake form.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">2. Design Scope & Personalization</h2>
        <p>
          Essential and Signature packages are built around the specific layout and aesthetic of your chosen design style from our collection, personalized with your couple names, family hosts, event schedule, Google Maps pins, and photos. Custom layout structural changes, additional pages, or post-approval theme switches are available as optional paid add-ons.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">3. Content Rights & Accuracy</h2>
        <p>
          Couples confirm they hold rights to share submitted pre-wedding photographs and music preferences. While we verify every spelling carefully, couples are requested to review their live preview link and confirm dates, timings, and venue locations prior to sharing with guests.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">4. Hosting & Domains</h2>
        <p>
          Active hosting is included for every website until 2 months after your wedding function, regardless of how early we start building. Optional custom domain registrations (.com / .in) remain valid for 1 year and can be renewed annually if desired.
        </p>
      </section>
    </PageShell>
  );
}

export function PrivacyPage({ onBack }) {
  return (
    <PageShell eyebrow="LEGAL & POLICIES" title="Privacy Policy" updated="December 2026" onBack={onBack}>
      <p>
        At WedWebStudio, we treat your family memories and guest contact lists with complete confidentiality. We never sell, rent, or share couple details, photographs, or guest RSVP logs with third-party marketers.
      </p>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">1. Information Collected</h2>
        <p>
          We collect only the details needed to build and support your wedding website: couple names, WhatsApp/contact numbers, ceremony schedules, venue addresses, uploaded wedding photographs, and guest RSVP submissions (names, attendance choices, and dietary notes).
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">2. Search Engine & Guest Privacy</h2>
        <p>
          Live client wedding websites can be configured with search-engine indexing disabled upon request so family details remain discreet.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">3. Removal Requests</h2>
        <p>
          Couples may request complete removal or archiving of their wedding website and uploaded photos anytime after their celebration by emailing {SITE_CONFIG.contactEmail} or messaging us on WhatsApp.
        </p>
      </section>
    </PageShell>
  );
}

export function RefundPolicyPage({ onBack }) {
  return (
    <PageShell eyebrow="LEGAL & POLICIES" title="Refund, Cancellation & Revision Policy" updated="December 2026" onBack={onBack}>
      <p>
        We want every couple to feel 100% confident when booking with WedWebStudio. Our revision and refund policy is structured fairly so you always approve your website before final handover.
      </p>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">1. Guided Revision Rounds Included</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Essential Website (₹1,999) / Classic Video (₹1,499):</strong> Includes 1 dedicated consolidated polish &amp; text/photo update round before final launch.</li>
          <li><strong>Signature Website (₹3,999) / Royal 3D Video (₹2,999):</strong> Includes 2 guided consolidated revision rounds during your preview window before final launch.</li>
          <li><strong>Royal Bespoke Website (₹9,999):</strong> Destination resort-themed bespoke site with resort &amp; family videos, 3D photo gallery, and <strong>unlimited revisions till satisfaction</strong>.</li>
          <li><strong>Pre-Wedding Safety Net (All Plans):</strong> Minor typo fixes, ceremony time adjustments, or venue map updates before your wedding day are always handled free of charge.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">2. Consolidating Feedback</h2>
        <p>
          To keep your delivery super fast, we invite couples to share feedback as a single consolidated list per revision round after reviewing the live preview with family. Requests for switching to an entirely different design theme or adding extra custom sections after build completion are quoted transparently beforehand.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">3. Cancellations & Refunds</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Before Design Work Starts:</strong> Full refund of your booking advance (minus any non-refundable custom domain already purchased at your request).</li>
          <li><strong>After Preview Delivery:</strong> Because every site is custom-built with your personal photos and details, if we are unable to resolve a documented technical issue within your chosen package scope, we issue a fair refund of the unutilized balance minus setup & domain registration costs.</li>
        </ul>
      </section>
    </PageShell>
  );
}

export function DeliveryPolicyPage({ onBack }) {
  return (
    <PageShell eyebrow="LEGAL & POLICIES" title="Delivery & Hosting Policy" updated="December 2026" onBack={onBack}>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">1. Preview Turnaround Time</h2>
        <p>
          Essential and Signature preview websites are delivered within 24–48 hours of receiving your completed intake form and photo folder. Royal Bespoke sites are delivered within 48–72 hours.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">2. Final Handover & QR Code</h2>
        <p>
          Once you review and approve the preview link and settle any remaining balance, your final live website link and high-resolution printable QR code are delivered immediately on WhatsApp and Email.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-heading text-xl font-bold text-[#161618]">3. Uptime & Mobile Compatibility</h2>
        <p>
          All websites are hosted on high-speed global edge servers with SSL encryption (HTTPS) so guests can open your link safely on Chrome, Safari, and WhatsApp in-app browsers worldwide.
        </p>
      </section>
    </PageShell>
  );
}

export function SEOLandingPage({ pageData, onBack, onOpenOrder, onBrowseDesigns }) {
  if (!pageData) return null;

  return (
    <PageShell eyebrow={pageData.eyebrow} title={pageData.h1} onBack={onBack}>
      <p className="text-base text-[#2B2723] font-medium leading-relaxed">{pageData.intro}</p>

      <div className="p-5 sm:p-6 rounded-2xl bg-[#FBF9F5] border border-[#E5DEC9]">
        <h2 className="font-heading text-2xl font-bold text-[#161618] mb-3">
          What’s Included for Your Celebration
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {pageData.highlights.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#2B2723]">
              <CheckCircle2 className="w-4 h-4 text-[#2E7D4F] shrink-0 mt-0.5" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {pageData.bodyParagraphs.map((para, idx) => (
        <p key={idx}>{para}</p>
      ))}

      <div className="pt-4 border-t border-[#EFEAE1] flex flex-col sm:flex-row gap-3">
        <button
          onClick={onBrowseDesigns}
          className="px-6 py-3.5 rounded-full bg-[#F4EFE6] hover:bg-[#E7DEC9] text-[#161618] text-xs font-bold transition-colors"
        >
          Browse All 11 Designs
        </button>
        <button
          onClick={() => onOpenOrder()}
          className="px-6 py-3.5 rounded-full bg-[#161618] hover:bg-[#C5A059] text-white hover:text-[#161618] text-xs font-bold transition-all inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Book Starting at ₹1,499
        </button>
      </div>
    </PageShell>
  );
}
