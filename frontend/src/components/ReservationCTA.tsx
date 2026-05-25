import React from "react";
import Link from "next/link";
import { Calendar, Clock, Star, ArrowRight } from "lucide-react";

const highlights = [
  { icon: <Star className="w-5 h-5 text-[#D4AF37]" />, label: "Michelin Starred", desc: "Awarded 2022–2025" },
  { icon: <Clock className="w-5 h-5 text-[#D4AF37]" />, label: "Open Daily", desc: "11 AM – 10 PM" },
  { icon: <Calendar className="w-5 h-5 text-[#D4AF37]" />, label: "Easy Booking", desc: "Instant confirmation" },
];

export default function ReservationCTA() {
  return (
    <section className="py-32 bg-[#0F0F0F] relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1550966842-2849a2233a6c?auto=format&fit=crop&w=1920&q=80"
          alt="Restaurant interior"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/95 to-[#0F0F0F]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-[#0F0F0F]" />
      </div>

      {/* Decorative glow */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Secure Your Seat</p>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Reserve Your{" "}
              <span className="text-gradient-gold">Perfect Evening</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
              From intimate dinners for two to grand celebrations, we craft every visit into an unforgettable memory. Secure your table today.
            </p>

            {/* Highlights */}
            <div className="space-y-5 mb-10">
              {highlights.map(({ icon, label, desc }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center shrink-0 border border-[#D4AF37]/20">
                    {icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{label}</p>
                    <p className="text-gray-500 text-xs">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/reservations"
                className="group inline-flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-10 py-4 rounded-full text-base transition-all duration-300 shadow-2xl shadow-yellow-900/30 hover:shadow-yellow-900/60 hover:-translate-y-1"
              >
                Book a Table
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#D4AF37]/50 text-white hover:text-[#D4AF37] font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right — Reservation preview card */}
          <div className="hidden lg:block">
            <div className="glass rounded-3xl p-8 border border-white/8 shadow-2xl max-w-md ml-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#c9a227] flex items-center justify-center">
                  <span className="font-serif text-[#0F0F0F] font-bold text-lg">R</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Royal Spice</p>
                  <p className="text-gray-500 text-xs">Quick Reservation</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Date", placeholder: "Select Date", icon: <Calendar className="w-4 h-4" /> },
                  { label: "Time", placeholder: "7:00 PM", icon: <Clock className="w-4 h-4" /> },
                ].map(({ label, placeholder, icon }) => (
                  <div key={label}>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">{label}</p>
                    <div className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-2xl px-4 py-3.5">
                      <span className="text-[#D4AF37]">{icon}</span>
                      <span className="text-gray-500 text-sm">{placeholder}</span>
                    </div>
                  </div>
                ))}
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Guests</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map(n => (
                      <div key={n} className={`flex-1 py-3 rounded-xl text-center text-sm font-bold border transition ${n === 2 ? "bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37]" : "bg-white/5 text-gray-500 border-white/8"}`}>
                        {n}
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/reservations" className="block w-full bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold py-4 rounded-2xl text-sm text-center transition hover:from-red-500 hover:to-orange-400 shadow-lg shadow-red-900/20 mt-2">
                  Reserve Now →
                </Link>
              </div>

              <div className="flex items-center gap-2 justify-center mt-6 pt-6 border-t border-white/5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-500 text-xs">4.9/5 from 2,400+ reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
