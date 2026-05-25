"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
}

const CATEGORIES = ["All", "Starters", "Main Course", "Desserts", "Drinks"];

/* ── Full menu used on /menu page ──────────────────────────── */
function FullMenu({ items }: { items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" className="py-28 bg-[#0F0F0F] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37] shadow-lg shadow-yellow-900/40 scale-105"
                  : "border-white/10 text-gray-400 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] hover:scale-105"
              }`}
            >
              {cat}
              <span className="ml-2 text-[10px] opacity-60">
                ({cat === "All" ? items.length : items.filter(i => i.category === cat).length})
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-4xl mb-4">🍽️</p>
            <p className="text-gray-500 text-lg">No items in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <MenuCard
                key={item._id}
                item={item}
                hovered={hoveredId === item._id}
                onEnter={() => setHoveredId(item._id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Featured menu used on home page ──────────────────────── */
function FeaturedMenu({ items }: { items: MenuItem[] }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Pick 3 from Main Course + 1 Starter + 1 Dessert + 1 Drink = 6 showcase items
  const mainItems = items.filter((i) => i.category === "Main Course").slice(0, 3);
  const starter = items.filter((i) => i.category === "Starters").slice(0, 1);
  const dessert = items.filter((i) => i.category === "Desserts").slice(0, 1);
  const drink = items.filter((i) => i.category === "Drinks").slice(0, 1);
  const featured = [...mainItems, ...starter, ...dessert, ...drink].slice(0, 6);

  // Fallback: just take first 6
  const showcase = featured.length >= 3 ? featured : items.slice(0, 6);

  return (
    <section id="menu" className="py-28 bg-[#0F0F0F] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Chef's Selection
          </p>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4">
            Featured Dishes
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            A curated selection of our most celebrated creations. Explore our
            full menu for the complete experience.
          </p>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </div>

        {showcase.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-4xl mb-4">🍽️</p>
            <p className="text-gray-500 text-lg">
              Menu items loading — check back soon.
            </p>
            <p className="text-gray-700 text-sm mt-2">
              Add items from the{" "}
              <a
                href="http://localhost:5173"
                target="_blank"
                className="text-[#D4AF37] underline"
              >
                Admin Dashboard
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {showcase.map((item) => (
              <MenuCard
                key={item._id}
                item={item}
                hovered={hoveredId === item._id}
                onEnter={() => setHoveredId(item._id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        )}

        {/* View Full Menu CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-sm mb-6">
            Showing 6 of{" "}
            <span className="text-[#D4AF37] font-semibold">{items.length}+</span>{" "}
            dishes
          </p>
          <Link
            href="/menu"
            className="group inline-flex items-center gap-3 bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-10 py-4 rounded-full text-base transition-all duration-300 shadow-2xl shadow-yellow-900/30 hover:shadow-yellow-900/60 hover:-translate-y-1"
          >
            View Full Menu
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Shared card ───────────────────────────────────────────── */
function MenuCard({
  item,
  hovered,
  onEnter,
  onLeave,
}: {
  item: MenuItem;
  hovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group relative glass rounded-3xl overflow-hidden cursor-pointer transition-all duration-500"
      style={{
        transform: hovered
          ? "translateY(-12px) rotateX(2deg) rotateY(-1deg)"
          : "translateY(0) rotateX(0) rotateY(0)",
        transformStyle: "preserve-3d",
        transition:
          "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s ease",
        boxShadow: hovered
          ? "0 30px 60px -12px rgba(212,175,55,0.15), 0 18px 36px -18px rgba(0,0,0,0.8)"
          : "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="h-full bg-gradient-to-br from-[#1E1E1E] to-[#111] flex items-center justify-center">
            <span className="text-5xl">🍽️</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Price badge */}
        <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#0F0F0F] font-bold text-sm px-3 py-1.5 rounded-full shadow-lg transform group-hover:scale-110 transition-transform duration-300">
          ${item.price.toFixed(2)}
        </div>
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-[#0F0F0F]/60 backdrop-blur-sm border border-white/10 text-gray-300 text-xs px-3 py-1 rounded-full">
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-2">
          {item.description}
        </p>
        <Link
          href="/reservations"
          className="block w-full border border-[#D4AF37]/30 group-hover:bg-[#D4AF37] group-hover:text-[#0F0F0F] group-hover:border-[#D4AF37] text-[#D4AF37] font-semibold py-3 rounded-2xl text-sm text-center transition-all duration-300"
        >
          Reserve to Order
        </Link>
      </div>

      {/* Shine effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(212,175,55,0.05) 100%)",
        }}
      />
    </div>
  );
}

/* ── Default export — picks mode based on prop ─────────────── */
export default function MenuSection({
  items,
  featured = false,
}: {
  items: MenuItem[];
  featured?: boolean;
}) {
  return featured ? (
    <FeaturedMenu items={items} />
  ) : (
    <FullMenu items={items} />
  );
}
