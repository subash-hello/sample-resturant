"use client";
import React, { useState } from "react";
import { Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", date: "", guests: "2", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          date: form.date,
          guests: Number(form.guests),
          message: form.message,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Unable to submit reservation.');
      } else {
        setSent(true);
        setForm({ name: '', email: '', date: '', guests: '2', message: '' });
        setTimeout(() => setSent(false), 4000);
      }
    } catch {
      setError('Cannot connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">Reserve a Table</h2>
          <div className="divider-gold w-24 mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <div className="glass rounded-2xl p-8 mb-6">
              <h3 className="text-white font-serif text-2xl font-bold mb-6">Visit Us</h3>
              <div className="space-y-5">
                {[
                  { icon: <MapPin className="w-5 h-5 text-[#D4AF37]" />, text: "123 Flavor Lane, Gourmet City, NY 10001" },
                  { icon: <Phone className="w-5 h-5 text-[#D4AF37]" />, text: "+1 (555) 123-4567" },
                  { icon: <Clock className="w-5 h-5 text-[#D4AF37]" />, text: "Monday – Sunday: 11:00 AM – 10:00 PM" },
                ].map(({ icon, text }, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">{icon}</div>
                    <p className="text-gray-400 text-sm leading-relaxed mt-2">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps embed placeholder */}
            <div className="rounded-2xl overflow-hidden border border-white/5 h-52 bg-[#1E1E1E] flex items-center justify-center">
              <p className="text-gray-600 text-sm">Google Maps Embed Here</p>
            </div>
          </div>

          {/* Reservation Form */}
          <div className="glass rounded-2xl p-8">
            <h3 className="text-white font-serif text-2xl font-bold mb-6">Make a Reservation</h3>
            {sent && (
              <div className="mb-5 bg-green-900/30 border border-green-800 text-green-400 rounded-xl px-4 py-3 text-sm">
                ✓ Reservation request sent! We'll confirm via email shortly.
              </div>
            )}
            {error && (
              <div className="mb-5 bg-red-900/20 border border-red-800 text-red-300 rounded-xl px-4 py-3 text-sm">
                ⚠️ {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Full Name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe"
                    className="w-full bg-[#1E1E1E] border border-white/8 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37] transition placeholder-gray-700" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@email.com"
                    className="w-full bg-[#1E1E1E] border border-white/8 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37] transition placeholder-gray-700" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Date</label>
                  <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-[#1E1E1E] border border-white/8 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37] transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Guests</label>
                  <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full bg-[#1E1E1E] border border-white/8 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37] transition">
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5">Special Requests</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3}
                  placeholder="Any dietary requirements or special occasions..."
                  className="w-full bg-[#1E1E1E] border border-white/8 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37] transition placeholder-gray-700 resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-[#D4AF37] hover:bg-[#c9a227] disabled:opacity-50 disabled:cursor-not-allowed text-[#0F0F0F] font-bold py-3.5 rounded-xl text-sm transition shadow-lg shadow-yellow-900/30 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> {loading ? 'Sending...' : 'Confirm Reservation'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
