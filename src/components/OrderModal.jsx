import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  WEDDING_DESIGNS,
  ALL_VIDEO_SAMPLES,
  WEBSITE_PRICING_TIERS,
  VIDEO_PRICING_TIERS,
  getWhatsAppLink
} from '../config/siteConfig';
import { X, Sparkles, CheckCircle2, Heart, Phone, Calendar, MessageCircle } from 'lucide-react';

export default function OrderModal({ isOpen, onClose, initialDesign, initialVideo, initialTier }) {
  const [formData, setFormData] = useState({
    coupleNames: '',
    whatsappNumber: '',
    weddingDate: '',
    orderType: 'Wedding Website',
    selectedSample: WEDDING_DESIGNS[0].name,
    selectedPlan: 'Signature Website (₹3,999)'
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);

    if (initialVideo) {
      setFormData((prev) => ({
        ...prev,
        orderType: 'Video Invitation',
        selectedSample: `${initialVideo.name} (${initialVideo.price})`,
        selectedPlan:
          initialVideo.price === '₹1,499'
            ? 'Classic Video Invite (₹1,499)'
            : 'Royal 3D Video Invite (₹2,999)'
      }));
    } else if (initialDesign) {
      setFormData((prev) => ({
        ...prev,
        orderType: 'Wedding Website',
        selectedSample: initialDesign.name,
        selectedPlan: 'Signature Website (₹3,999)'
      }));
    } else if (initialTier) {
      const isVideoTier = initialTier.id.includes('video');
      setFormData((prev) => ({
        ...prev,
        orderType: isVideoTier ? 'Video Invitation' : 'Wedding Website',
        selectedSample: isVideoTier
          ? `${ALL_VIDEO_SAMPLES[0].name} (${ALL_VIDEO_SAMPLES[0].price})`
          : WEDDING_DESIGNS[0].name,
        selectedPlan: `${initialTier.name} (${initialTier.priceINR})`
      }));
    }
  }, [isOpen, initialDesign, initialVideo, initialTier]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#C5A059', '#161618', '#EAD7AA']
    });
  };

  const whatsappText = `Hi WedWebStudio! I want to place an order:\n• Couple: ${formData.coupleNames}\n• WhatsApp: ${formData.whatsappNumber}\n• Wedding Date: ${formData.weddingDate}\n• Type: ${formData.orderType}\n• Selected Sample: ${formData.selectedSample}\n• Plan: ${formData.selectedPlan}\n\nPlease share the booking advance UPI & intake details.`;

  const sampleOptions =
    formData.orderType === 'Video Invitation'
      ? ALL_VIDEO_SAMPLES.map((v) => `${v.name} (${v.price})`)
      : WEDDING_DESIGNS.map((d) => d.name);

  const planOptions =
    formData.orderType === 'Video Invitation'
      ? VIDEO_PRICING_TIERS.map((t) => `${t.name} (${t.priceINR})`)
      : [
          ...WEBSITE_PRICING_TIERS.map((t) => `${t.name} (${t.priceINR})`),
          'Website + Video Combo (Custom Quote)'
        ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#C5A059]/40">
        <div className="bg-[#161618] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#C5A059] text-[#161618] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold leading-none">Book Your Design</h3>
              <p className="text-[11px] text-[#E5C687] mt-0.5">
                Websites ₹1,999+ • Video Invites ₹1,499+
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 max-h-[82vh] overflow-y-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#4A453E] mb-1">
                    Couple Names *
                  </label>
                  <div className="relative">
                    <Heart className="w-4 h-4 text-[#A6803A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Rahul & Ananya"
                      value={formData.coupleNames}
                      onChange={(e) => setFormData({ ...formData, coupleNames: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#4A453E] mb-1">
                    WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#A6803A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#4A453E] mb-1">
                    Wedding Date / Month *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#A6803A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="18 Dec 2026"
                      value={formData.weddingDate}
                      onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#4A453E] mb-1">
                    Invitation Type
                  </label>
                  <select
                    value={formData.orderType}
                    onChange={(e) => {
                      const nextType = e.target.value;
                      setFormData({
                        ...formData,
                        orderType: nextType,
                        selectedSample:
                          nextType === 'Video Invitation'
                            ? `${ALL_VIDEO_SAMPLES[0].name} (${ALL_VIDEO_SAMPLES[0].price})`
                            : WEDDING_DESIGNS[0].name,
                        selectedPlan:
                          nextType === 'Video Invitation'
                            ? 'Royal 3D Video Invite (₹2,999)'
                            : 'Signature Website (₹3,999)'
                      });
                    }}
                    className="w-full px-3 py-2.5 bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                  >
                    <option>Wedding Website</option>
                    <option>Video Invitation</option>
                    <option>Website + Video Combo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#4A453E] mb-1">
                  Selected Sample Style
                </label>
                <select
                  value={formData.selectedSample}
                  onChange={(e) => setFormData({ ...formData, selectedSample: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                >
                  {sampleOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#4A453E] mb-1">
                  Choose Package
                </label>
                <select
                  value={formData.selectedPlan}
                  onChange={(e) => setFormData({ ...formData, selectedPlan: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                >
                  {planOptions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#161618] hover:bg-[#C5A059] text-white hover:text-[#161618] font-bold text-sm rounded-full transition-colors"
              >
                Continue to Confirm on WhatsApp →
              </button>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#2E7D4F] mx-auto" />
              <div>
                <h4 className="font-heading text-2xl font-bold text-[#161618]">
                  Almost Done, {formData.coupleNames}!
                </h4>
                <p className="text-xs text-[#575049] mt-1">
                  Tap below to send your booking details to our WhatsApp desk and receive your slot confirmation.
                </p>
              </div>

              <a
                href={getWhatsAppLink(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm rounded-full flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Confirm Order on WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
