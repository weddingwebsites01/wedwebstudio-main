import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Sparkles, CheckCircle2, Heart, Calendar, Phone, Mail, User, Send } from 'lucide-react';

export default function InquiryModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    groomName: '',
    brideName: '',
    email: '',
    phone: '',
    weddingDate: '',
    venue: '',
    theme: 'Royal Palace Gold',
    packageTier: 'Full Wedding Suite (₹18,999)',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#C8A96A', '#D9A5A5', '#1B1B1B']
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-up">
      <div className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#C8A96A]/30">
        
        {/* Header */}
        <div className="bg-[#1B1B1B] text-white p-6 flex items-center justify-between border-b border-[#C8A96A]/20">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#C8A96A] text-[#1B1B1B] flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold text-white leading-none">
                Start Your Website Order
              </h3>
              <span className="text-[11px] text-[#C8A96A] font-light">
                24-48 Hours Express Delivery • Unlimited Revisions
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-red-500 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Groom's Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Groom's name"
                      value={formData.groomName}
                      onChange={(e) => setFormData({ ...formData, groomName: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Bride's Name
                  </label>
                  <div className="relative">
                    <Heart className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Bride's name"
                      value={formData.brideName}
                      onChange={(e) => setFormData({ ...formData, brideName: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    WhatsApp Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Wedding Date
                  </label>
                  <input
                    type="date"
                    value={formData.weddingDate}
                    onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Select Package Tier
                  </label>
                  <select
                    value={formData.packageTier}
                    onChange={(e) => setFormData({ ...formData, packageTier: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                  >
                    <option>Digital Save-The-Date (₹7,999)</option>
                    <option>Full Wedding Suite (₹18,999)</option>
                    <option>Royal Bespoke Suite (₹34,999)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                  Venue Location & Special Notes
                </label>
                <textarea
                  rows="3"
                  placeholder="e.g. Umaid Bhawan Palace, Jodhpur • Multi-day events: Haldi, Mehendi, Sangeet & Pheras."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#ECECEC] rounded-xl text-xs font-medium focus:border-[#C8A96A] outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] font-bold text-sm rounded-xl transition-all shadow-luxury flex items-center justify-center gap-2 group mt-2"
              >
                Submit Inquiry & Get WhatsApp Preview ↗
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-[#C8A96A] mx-auto mb-4 animate-bounce" />
              <h3 className="font-heading text-3xl font-bold text-[#1B1B1B]">Thank You, {formData.groomName || 'Couple'}!</h3>
              <p className="text-sm text-[#666666] font-light mt-2 max-w-md mx-auto leading-relaxed">
                Your wedding website inquiry has been assigned to our Senior Lead Designer. We will send your initial layout draft & custom domain preview directly on WhatsApp ({formData.phone || 'your phone'}).
              </p>
              <div className="mt-6 p-4 rounded-2xl bg-[#FAF8F5] border border-[#ECECEC] text-xs text-gray-600 text-left space-y-1">
                <p><strong>Package:</strong> {formData.packageTier}</p>
                <p><strong>Couple:</strong> {formData.groomName} & {formData.brideName}</p>
                <p><strong>Status:</strong> Assigned to Designer (Delivery in 24h)</p>
              </div>
              <button
                onClick={onClose}
                className="mt-6 px-8 py-3 bg-[#1B1B1B] text-white text-xs font-bold rounded-full hover:bg-[#C8A96A] hover:text-[#1B1B1B] transition-all"
              >
                Close & Return To Website
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
