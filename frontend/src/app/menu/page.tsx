import type { Metadata } from "next";
import React from "react";
import MenuSection from "@/components/MenuSection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Menu | Royal Spice Restaurant",
  description: "Explore our full culinary menu — Starters, Main Course, Desserts, and Drinks. All crafted by master chefs with the finest seasonal ingredients.",
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

async function getMenuItems() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/menu`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function MenuPage() {
  const menuItems = await getMenuItems();

  return (
    <div className="pt-20 min-h-screen bg-[#050505]">
      {/* Full-width premium hero */}
      <div className="relative py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80"
            alt="Signature dishes"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/70 to-[#050505]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        </div>

        {/* Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.4em] uppercase mb-4">Curated for You</p>
          <h1 className="font-serif text-7xl md:text-9xl font-bold text-white mb-6 leading-none">
            The <span className="text-gradient-gold">Menu</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Discover a world of flavors — from traditional spices to contemporary masterpieces, all crafted with passion by our master chefs.
          </p>
          <div className="divider-gold w-24 mx-auto mb-10" />

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { value: "200+", label: "Unique Dishes" },
              { value: "4", label: "Categories" },
              { value: "15+", label: "Years Crafting" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-4xl font-bold text-[#D4AF37]">{value}</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <MenuSection items={menuItems} />

      {/* Bottom CTA */}
      <div className="py-24 px-6 bg-[#0A0A0A] text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#D4AF37]/5 blur-[80px] rounded-full" />
        <div className="relative z-10 max-w-lg mx-auto">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Ready to Dine?</p>
          <h2 className="font-serif text-4xl font-bold text-white mb-4">Reserve Your Table</h2>
          <p className="text-gray-500 text-sm mb-8">
            Secure your spot for an unforgettable dining experience at Royal Spice.
          </p>
          <Link
            href="/reservations"
            className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-10 py-4 rounded-full text-base transition-all duration-300 shadow-2xl shadow-yellow-900/30 hover:-translate-y-1"
          >
            Book a Table →
          </Link>
        </div>
      </div>
    </div>
  );
}
