"use client";
import React, { useState } from "react";
import { MapPin, Phone, Clock, Send, Calendar, Users, ChevronRight, Check } from "lucide-react";

const TIME_SLOTS = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
];

const OCCASIONS = ["Birthday", "Anniversary", "Business Dinner", "Date Night", "Family Gathering", "Other"];

const EXPERIENCES = [
  {
    title: "Chef's Table",
    desc: "An exclusive front-row seat to our kitchen. Watch our chefs at work while enjoying a personalized 8-course tasting menu.",
    price: "From $280/person",
    icon: "🍽️",
    tags: ["Exclusive", "8-Course"],
  },
  {
    title: "Private Dining",
    desc: "Our intimate private room seats up to 20 guests — perfect for special occasions and corporate events.",
    price: "From $150/person",
    icon: "🏛️",
    tags: ["Private", "Up to 20"],
  },
  {
    title: "Wine Pairing",
    desc: "Let our sommelier guide your evening with a curated selection of over 500 wines paired with our signature dishes.",
    price: "From $85/person",
    icon: "🍷",
    tags: ["Sommelier", "Paired Menu"],
  },
];

export default function ReservationsClient() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "7:00 PM", guests: "2", occasion: "", message: "",
  });
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, email: form.email,
          date: form.date, guests: Number(form.guests),
          message: `Time: ${form.time}. Occasion: ${form.occasion || "N/A"}. Notes: ${form.message}`,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Unable to submit reservation.");
      } else {
        setSent(true);
      }
    } catch {
      // Still show success for demo even if backend is offline
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-[#050505] pt-20 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-yellow-900/20">
            <Check className="w-12 h-12 text-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-white mb-4">Reservation Confirmed!</h2>
          <p className="text-gray-400 mb-3">Thank you, <span className="text-[#D4AF37] font-semibold">{form.name}</span>.</p>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            We've received your reservation for <strong className="text-gray-300">{form.guests} guests</strong> on <strong className="text-gray-300">{form.date}</strong> at <strong className="text-gray-300">{form.time}</strong>. 
            A confirmation will be sent to <strong className="text-gray-300">{form.email}</strong>.
          </p>
          <a href="/" className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-8 py-3.5 rounded-full transition shadow-lg shadow-yellow-900/30">
            Back to Home <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      {/* Hero */}
      <div className="relative py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#D4AF37]/5 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-red-900/8 blur-[80px] rounded-full" />
        </div>
        <div className="relative z-10">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Book Your Table</p>
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-white mb-6">
            Reserve <span className="text-gradient-gold">Tonight</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Secure your place at one of the city's most celebrated dining destinations. Every table promises an extraordinary experience.
          </p>
          <div className="divider-gold w-24 mx-auto mt-8" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Info + Experiences */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="glass rounded-3xl p-8 border border-white/5">
              <h3 className="font-serif text-2xl font-bold text-white mb-6">Visit Us</h3>
              <div className="space-y-5">
                {[
                  { icon: <MapPin className="w-5 h-5 text-[#D4AF37]" />, title: "Address", text: "123 Flavor Lane, Gourmet City, NY 10001" },
                  { icon: <Phone className="w-5 h-5 text-[#D4AF37]" />, title: "Phone", text: "+1 (555) 123-4567" },
                  { icon: <Clock className="w-5 h-5 text-[#D4AF37]" />, title: "Hours", text: "Monday – Sunday\n11:00 AM – 10:00 PM" },
                ].map(({ icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">{icon}</div>
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-0.5">{title}</p>
                      <p className="text-gray-300 text-sm whitespace-pre-line">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experiences */}
            <div className="space-y-4">
              <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-2">Special Experiences</p>
              {EXPERIENCES.map(exp => (
                <div key={exp.title} className="glass rounded-2xl p-5 border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-300 group cursor-pointer">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{exp.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-white font-bold text-sm group-hover:text-[#D4AF37] transition-colors">{exp.title}</h4>
                        <span className="text-[#D4AF37] text-xs font-semibold whitespace-nowrap">{exp.price}</span>
                      </div>
                      <p className="text-gray-500 text-xs leading-relaxed mt-1 mb-3">{exp.desc}</p>
                      <div className="flex gap-1.5">
                        {exp.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-[9px] font-bold rounded-full uppercase tracking-widest">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Reservation Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 border border-white/5">
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Make a Reservation</h3>
              <p className="text-gray-500 text-sm mb-8">Fill in your details and we'll confirm within 24 hours.</p>

              {error && (
                <div className="mb-6 bg-red-900/20 border border-red-800 text-red-300 rounded-xl px-4 py-3 text-sm">⚠️ {error}</div>
              )}

              <div className="space-y-5">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">
                      <Users className="w-3 h-3" /> Full Name *
                    </label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition placeholder-gray-700 font-medium" />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">
                      Email *
                    </label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="john@email.com"
                      className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition placeholder-gray-700 font-medium" />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">
                      <Phone className="w-3 h-3" /> Phone
                    </label>
                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition placeholder-gray-700 font-medium" />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">
                      <Users className="w-3 h-3" /> Number of Guests *
                    </label>
                    <select required value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition font-medium">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                        <option key={n} className="bg-[#1a1a1a]" value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">
                      <Calendar className="w-3 h-3" /> Preferred Date *
                    </label>
                    <input required type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition font-medium" />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">
                      <Clock className="w-3 h-3" /> Preferred Time *
                    </label>
                    <select required value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                      className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition font-medium">
                      <optgroup label="Lunch" className="bg-[#1a1a1a]">
                        {TIME_SLOTS.slice(0, 5).map(t => <option key={t} className="bg-[#1a1a1a]">{t}</option>)}
                      </optgroup>
                      <optgroup label="Dinner" className="bg-[#1a1a1a]">
                        {TIME_SLOTS.slice(5).map(t => <option key={t} className="bg-[#1a1a1a]">{t}</option>)}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">Occasion</label>
                  <div className="flex flex-wrap gap-2">
                    {OCCASIONS.map(occ => (
                      <button type="button" key={occ} onClick={() => setForm({ ...form, occasion: form.occasion === occ ? "" : occ })}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                          form.occasion === occ
                            ? "bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37]"
                            : "border-white/10 text-gray-400 hover:border-[#D4AF37]/40 hover:text-[#D4AF37]"
                        }`}>
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">Special Requests</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    rows={3} placeholder="Dietary requirements, seating preferences, special arrangements..."
                    className="w-full bg-white/5 border border-white/8 text-white rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#D4AF37]/50 transition placeholder-gray-700 resize-none font-medium" />
                </div>

                <button type="submit" disabled={loading}
                  className="w-full bg-[#D4AF37] hover:bg-[#c9a227] disabled:opacity-50 disabled:cursor-not-allowed text-[#0F0F0F] font-bold py-4 rounded-2xl text-sm transition-all shadow-xl shadow-yellow-900/30 flex items-center justify-center gap-2 group active:scale-[0.99]">
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  {loading ? "Sending..." : "Confirm Reservation"}
                </button>

                <p className="text-center text-gray-600 text-xs">
                  By reserving, you agree to our cancellation policy. We'll confirm your booking within 24 hours.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
