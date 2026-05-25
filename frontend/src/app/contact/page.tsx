import type { Metadata } from "next";
import React from "react";
import ContactSection from "@/components/ContactSection";
import Link from "next/link";
import { MapPin, Clock, Phone, Mail, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Royal Spice Restaurant",
  description: "Get in touch with Royal Spice Restaurant. Make a reservation, ask a question, or plan your next event with us.",
};

const HOURS = [
  { days: "Monday – Thursday", time: "11:00 AM – 10:00 PM" },
  { days: "Friday – Saturday", time: "11:00 AM – 11:30 PM" },
  { days: "Sunday", time: "12:00 PM – 9:00 PM" },
];

const FAQS = [
  { q: "Do you accept walk-ins?", a: "Yes, we welcome walk-ins based on availability. For peak hours (Fri–Sat evenings), we strongly recommend reservations." },
  { q: "Is there a dress code?", a: "Smart casual to formal attire is preferred. We aim to maintain an elevated atmosphere for all our guests." },
  { q: "Do you cater to dietary restrictions?", a: "Absolutely. Our kitchen is fully equipped to handle vegetarian, vegan, gluten-free, and allergen-specific needs. Please inform us when booking." },
  { q: "Can I host private events?", a: "Our private dining room accommodates up to 20 guests. Contact us to arrange a bespoke event tailored to your needs." },
];

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#050505]">
      {/* Hero */}
      <div className="relative py-32 text-center px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#D4AF37]/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-red-900/8 blur-[80px] rounded-full" />
        </div>
        <div className="relative z-10">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Reach Out</p>
          <h1 className="font-serif text-7xl md:text-9xl font-bold text-white mb-6 leading-none">
            Get in <span className="text-gradient-gold">Touch</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Whether you're planning a romantic dinner, a corporate event, or simply want to say hello — we'd love to hear from you.
          </p>
          <div className="divider-gold w-24 mx-auto mt-8" />
        </div>
      </div>

      {/* Quick Info Strip */}
      <div className="bg-[#0F0F0F] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <MapPin className="w-5 h-5 text-[#D4AF37]" />, label: "Address", value: "123 Flavor Lane, Gourmet City, NY 10001" },
            { icon: <Phone className="w-5 h-5 text-[#D4AF37]" />, label: "Phone", value: "+1 (555) 123-4567" },
            { icon: <Mail className="w-5 h-5 text-[#D4AF37]" />, label: "Email", value: "hello@royalspice.com" },
            { icon: <Clock className="w-5 h-5 text-[#D4AF37]" />, label: "Today's Hours", value: "11:00 AM – 10:00 PM" },
          ].map(({ icon, label, value }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">
                {icon}
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-0.5">{label}</p>
                <p className="text-gray-300 text-sm font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reservation Form */}
      <ContactSection />

      {/* Hours + FAQ Grid */}
      <section className="py-28 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hours */}
          <div className="glass rounded-3xl p-10 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4AF37]/5 blur-3xl rounded-full" />
            <div className="relative z-10">
              <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-2">We're Open</p>
              <h3 className="font-serif text-3xl font-bold text-white mb-8">Opening Hours</h3>
              <div className="space-y-5">
                {HOURS.map(({ days, time }) => (
                  <div key={days} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                    <span className="text-gray-400 text-sm">{days}</span>
                    <span className="text-white font-semibold text-sm tabular-nums">{time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-2xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
                <p className="text-gray-300 text-xs font-medium">Holiday hours may vary. Follow us on social media for updates.</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="space-y-4">
            <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] mb-2">Common Questions</p>
            <h3 className="font-serif text-3xl font-bold text-white mb-8">FAQ</h3>
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group glass border border-white/5 rounded-2xl overflow-hidden hover:border-[#D4AF37]/20 transition-all duration-300">
                <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
                  <span className="text-white font-semibold text-sm pr-4">{q}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0 group-open:rotate-90 transition-transform duration-300" />
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Reserve CTA */}
      <section className="py-20 px-6 text-center bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#D4AF37]/5 blur-[80px] rounded-full" />
        <div className="relative z-10 max-w-lg mx-auto">
          <h2 className="font-serif text-4xl font-bold text-white mb-4">Ready to Dine?</h2>
          <p className="text-gray-500 text-sm mb-8">Secure your spot for an unforgettable evening at Royal Spice.</p>
          <Link href="/reservations" className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-10 py-4 rounded-full transition-all shadow-xl shadow-yellow-900/30 hover:-translate-y-1">
            Reserve a Table →
          </Link>
        </div>
      </section>
    </div>
  );
}
