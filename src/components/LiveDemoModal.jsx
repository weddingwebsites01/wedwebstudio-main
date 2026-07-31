import React, { useState } from 'react';
import { X, Calendar, MapPin, Music, Heart, CheckCircle2, Image, Send, Volume2, VolumeX, Sparkles, Smartphone, Monitor } from 'lucide-react';

export default function LiveDemoModal({ isOpen, onClose, onOpenInquiry }) {
  const [demoTab, setDemoTab] = useState('home'); // home, itinerary, rsvp, gallery
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [demoGuestName, setDemoGuestName] = useState('');
  const [demoGuestAttendance, setDemoGuestAttendance] = useState('Attending All Events');

  if (!isOpen) return null;

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (demoGuestName) {
      setRsvpSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-up">
      {/* Container */}
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#FAF8F5] rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-[#C8A96A]/40">
        
        {/* Modal Navigation Header */}
        <div className="bg-[#1B1B1B] text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#C8A96A] text-[#1B1B1B] flex items-center justify-center font-bold text-xs">
              DEMO
            </div>
            <div>
              <span className="font-heading text-lg font-bold text-white block leading-none">
                Aarav & Ananya's Wedding
              </span>
              <span className="text-[10px] text-gray-400 font-mono">wedweb.studio/aarav-ananya</span>
            </div>
          </div>

          {/* Tab Navigation Inside Demo */}
          <div className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-full text-xs font-medium border border-white/10">
            <button
              onClick={() => setDemoTab('home')}
              className={`px-3 py-1 rounded-full transition-all ${demoTab === 'home' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300 hover:text-white'}`}
            >
              Cover
            </button>
            <button
              onClick={() => setDemoTab('itinerary')}
              className={`px-3 py-1 rounded-full transition-all ${demoTab === 'itinerary' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300 hover:text-white'}`}
            >
              Event Itinerary
            </button>
            <button
              onClick={() => setDemoTab('rsvp')}
              className={`px-3 py-1 rounded-full transition-all ${demoTab === 'rsvp' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300 hover:text-white'}`}
            >
              RSVP Form
            </button>
            <button
              onClick={() => setDemoTab('gallery')}
              className={`px-3 py-1 rounded-full transition-all ${demoTab === 'gallery' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300 hover:text-white'}`}
            >
              Gallery
            </button>
          </div>

          {/* Right Header controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlayingMusic(!isPlayingMusic)}
              className="p-2 rounded-full bg-white/10 text-[#C8A96A] hover:bg-white/20 transition-all text-xs flex items-center gap-1"
              title="Toggle Audio Simulation"
            >
              {isPlayingMusic ? <Volume2 className="w-4 h-4 text-green-400 animate-pulse" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
              <span className="hidden sm:inline text-[10px]">Sitar Raga</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-red-500 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Submenu tabs */}
        <div className="md:hidden flex bg-[#1B1B1B] px-3 py-2 text-xs gap-1 border-b border-white/10 overflow-x-auto shrink-0">
          <button
            onClick={() => setDemoTab('home')}
            className={`px-3 py-1 rounded-full shrink-0 ${demoTab === 'home' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300'}`}
          >
            Cover
          </button>
          <button
            onClick={() => setDemoTab('itinerary')}
            className={`px-3 py-1 rounded-full shrink-0 ${demoTab === 'itinerary' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300'}`}
          >
            Itinerary
          </button>
          <button
            onClick={() => setDemoTab('rsvp')}
            className={`px-3 py-1 rounded-full shrink-0 ${demoTab === 'rsvp' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300'}`}
          >
            RSVP
          </button>
          <button
            onClick={() => setDemoTab('gallery')}
            className={`px-3 py-1 rounded-full shrink-0 ${demoTab === 'gallery' ? 'bg-[#C8A96A] text-[#1B1B1B] font-bold' : 'text-gray-300'}`}
          >
            Gallery
          </button>
        </div>

        {/* Simulated Website Screen Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#FAF8F5]">
          
          {/* TAB 1: COVER */}
          {demoTab === 'home' && (
            <div className="max-w-3xl mx-auto space-y-8 animate-fade-up">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-[#C8A96A]/40">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
                  alt="Aarav and Ananya"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white text-center">
                  <span className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold mb-1">
                    TOGETHER WITH OUR FAMILIES
                  </span>
                  <h1 className="font-heading text-4xl sm:text-6xl font-bold mb-2">
                    Aarav & Ananya
                  </h1>
                  <p className="text-sm sm:text-base text-gray-200 font-light">
                    December 18 - 20, 2026 • Umaid Bhawan Palace, Jodhpur
                  </p>
                  
                  {/* Countdown Timer */}
                  <div className="my-6 grid grid-cols-4 gap-2 max-w-sm mx-auto">
                    <div className="bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/20">
                      <span className="block font-heading text-2xl font-bold text-[#C8A96A]">142</span>
                      <span className="text-[10px] uppercase text-gray-300">Days</span>
                    </div>
                    <div className="bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/20">
                      <span className="block font-heading text-2xl font-bold text-[#C8A96A]">18</span>
                      <span className="text-[10px] uppercase text-gray-300">Hours</span>
                    </div>
                    <div className="bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/20">
                      <span className="block font-heading text-2xl font-bold text-[#C8A96A]">45</span>
                      <span className="text-[10px] uppercase text-gray-300">Mins</span>
                    </div>
                    <div className="bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/20">
                      <span className="block font-heading text-2xl font-bold text-[#C8A96A]">22</span>
                      <span className="text-[10px] uppercase text-gray-300">Secs</span>
                    </div>
                  </div>

                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => setDemoTab('rsvp')}
                      className="px-6 py-2.5 bg-[#C8A96A] text-[#1B1B1B] font-bold text-xs rounded-full shadow-lg hover:bg-[#EAD7AA] transition-all"
                    >
                      RSVP Now ↗
                    </button>
                    <button
                      onClick={() => setDemoTab('itinerary')}
                      className="px-6 py-2.5 bg-white/20 text-white font-bold text-xs rounded-full backdrop-blur-md hover:bg-white/30 transition-all"
                    >
                      View Schedule
                    </button>
                  </div>
                </div>
              </div>

              {/* Story Teaser */}
              <div className="bg-white p-8 rounded-3xl border border-[#ECECEC] text-center shadow-sm">
                <Heart className="w-6 h-6 text-[#C8A96A] mx-auto mb-2 fill-[#C8A96A]" />
                <h2 className="font-heading text-2xl font-bold text-[#1B1B1B] mb-2">Our Love Story</h2>
                <p className="text-sm text-[#666666] font-light max-w-lg mx-auto leading-relaxed">
                  "From our first meeting at Oxford University to a romantic proposal under the Tuscan sky, we are overjoyed to embark on our forever journey."
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: ITINERARY */}
          {demoTab === 'itinerary' && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
              <div className="text-center mb-8">
                <h2 className="font-heading text-3xl font-bold text-[#1B1B1B]">Wedding Itinerary & Dress Codes</h2>
                <p className="text-xs text-[#666666]">Dec 18 - 20, 2026 • Umaid Bhawan Palace</p>
              </div>

              {/* Event 1 */}
              <div className="bg-white p-6 rounded-2xl border border-[#ECECEC] shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider block">DAY 1 • DEC 18 • 11:00 AM</span>
                  <h3 className="font-heading text-2xl font-bold text-[#1B1B1B]">Welcome Haldi & Phoolon Ki Holi</h3>
                  <p className="text-xs text-gray-500 font-light mt-1">Palace Courtyard • Dress Code: Festive Yellow & Pastel Kurta/Lehenga</p>
                </div>
                <button
                  onClick={() => alert('Launching Google Maps GPS to Umaid Bhawan Palace Courtyard Gate 1')}
                  className="px-4 py-2 bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] text-xs font-semibold text-[#1B1B1B] rounded-full flex items-center gap-1.5 shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" /> Map Location
                </button>
              </div>

              {/* Event 2 */}
              <div className="bg-white p-6 rounded-2xl border border-[#ECECEC] shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider block">DAY 1 • DEC 18 • 7:00 PM</span>
                  <h3 className="font-heading text-2xl font-bold text-[#1B1B1B]">Royal Sangeet & Musical Night</h3>
                  <p className="text-xs text-gray-500 font-light mt-1">Grand Ballroom • Dress Code: Indo-Western Glamour / Sequins</p>
                </div>
                <button
                  onClick={() => alert('Launching Google Maps GPS to Umaid Bhawan Palace Grand Ballroom')}
                  className="px-4 py-2 bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] text-xs font-semibold text-[#1B1B1B] rounded-full flex items-center gap-1.5 shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" /> Map Location
                </button>
              </div>

              {/* Event 3 */}
              <div className="bg-white p-6 rounded-2xl border border-[#ECECEC] shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider block">DAY 2 • DEC 19 • 4:00 PM</span>
                  <h3 className="font-heading text-2xl font-bold text-[#1B1B1B]">Sacred Pheras & Royal Mandap</h3>
                  <p className="text-xs text-gray-500 font-light mt-1">Baradari Lawns • Dress Code: Traditional Royal Indian Attire</p>
                </div>
                <button
                  onClick={() => alert('Launching Google Maps GPS to Baradari Lawns')}
                  className="px-4 py-2 bg-[#FAF8F5] border border-[#ECECEC] hover:border-[#C8A96A] text-xs font-semibold text-[#1B1B1B] rounded-full flex items-center gap-1.5 shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" /> Map Location
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: RSVP FORM */}
          {demoTab === 'rsvp' && (
            <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-[#ECECEC] shadow-luxury animate-fade-up">
              {!rsvpSubmitted ? (
                <>
                  <div className="text-center mb-6">
                    <Heart className="w-6 h-6 text-[#C8A96A] fill-[#C8A96A] mx-auto mb-2" />
                    <h2 className="font-heading text-2xl font-bold text-[#1B1B1B]">Kindly Respond</h2>
                    <p className="text-xs text-gray-500 font-light">Please confirm your attendance by November 15, 2026.</p>
                  </div>

                  <form onSubmit={handleRsvpSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Vikram & Priya Sharma"
                        value={demoGuestName}
                        onChange={(e) => setDemoGuestName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] text-xs outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Attendance Status</label>
                      <select
                        value={demoGuestAttendance}
                        onChange={(e) => setDemoGuestAttendance(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] text-xs outline-none"
                      >
                        <option>Joyfully Attending All Events</option>
                        <option>Attending Sangeet & Pheras Only</option>
                        <option>Regretfully Unable to Attend</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Dietary Preferences</label>
                      <input
                        type="text"
                        placeholder="e.g. Jain Veg / Pure Veg / No Nuts"
                        className="w-full px-4 py-3 rounded-xl border border-[#ECECEC] focus:border-[#C8A96A] text-xs outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#1B1B1B] hover:bg-[#C8A96A] text-white hover:text-[#1B1B1B] text-xs font-bold rounded-xl transition-all shadow-md"
                    >
                      Submit RSVP Response ↗
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3 animate-bounce" />
                  <h3 className="font-heading text-2xl font-bold text-[#1B1B1B]">RSVP Received!</h3>
                  <p className="text-xs text-gray-600 font-light mt-2">
                    Thank you {demoGuestName}! Your RSVP response has been recorded and synced to Aarav & Ananya's guest sheet.
                  </p>
                  <button
                    onClick={() => setRsvpSubmitted(false)}
                    className="mt-6 text-xs text-[#C8A96A] font-semibold underline"
                  >
                    Test Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {demoTab === 'gallery' && (
            <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
              <div className="text-center mb-6">
                <h2 className="font-heading text-3xl font-bold text-[#1B1B1B]">Pre-Wedding Photo Album</h2>
                <p className="text-xs text-gray-500 font-light">Captured at Lake Como & Taj Falaknuma</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                  alt="Gallery 1"
                  className="rounded-2xl aspect-square object-cover hover:scale-105 transition-transform"
                />
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80"
                  alt="Gallery 2"
                  className="rounded-2xl aspect-square object-cover hover:scale-105 transition-transform"
                />
                <img
                  src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80"
                  alt="Gallery 3"
                  className="rounded-2xl aspect-square object-cover hover:scale-105 transition-transform"
                />
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom CTA Bar */}
        <div className="bg-[#1B1B1B] text-white p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-gray-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C8A96A]" />
            <span>Love this website? Get your custom wedding website in 24 hours.</span>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#C8A96A] hover:bg-[#EAD7AA] text-[#1B1B1B] font-bold text-xs rounded-full transition-all shadow-md"
          >
            Create Your Wedding Website Now ↗
          </button>
        </div>
      </div>
    </div>
  );
}
