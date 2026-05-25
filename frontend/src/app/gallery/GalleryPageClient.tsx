"use client";
import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";

const GALLERY_ITEMS = [
  {
    id: 1,
    category: "Food",
    title: "Wagyu Striploin",
    description: "Perfectly seared A5 Wagyu with truffle jus",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=90",
    size: "large",
  },
  {
    id: 2,
    category: "Interior",
    title: "Main Dining Hall",
    description: "Our elegantly appointed main dining space",
    image: "https://images.unsplash.com/photo-1550966842-2849a2233a6c?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 3,
    category: "Food",
    title: "Gold Tiramisu",
    description: "24-karat gold dusted Italian classic",
    image: "https://images.unsplash.com/photo-1551024506-0cb9a1c5040e?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 4,
    category: "Chefs",
    title: "Our Kitchen",
    description: "Where culinary masterpieces come to life",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 5,
    category: "Food",
    title: "Truffle Pasta",
    description: "House-made pappardelle with black truffle",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=90",
    size: "large",
  },
  {
    id: 6,
    category: "Drinks",
    title: "Royal Cocktails",
    description: "Signature handcrafted cocktail collection",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 7,
    category: "Interior",
    title: "Private Dining",
    description: "Intimate settings for special occasions",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 8,
    category: "Food",
    title: "Lobster Bisque",
    description: "Velvety bisque with Maine lobster",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 9,
    category: "Chefs",
    title: "Chef Marco at Work",
    description: "Our Executive Chef crafting perfection",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=90",
    size: "large",
  },
  {
    id: 10,
    category: "Interior",
    title: "Wine Cellar",
    description: "Over 500 curated wines from 30 countries",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 11,
    category: "Food",
    title: "Dessert Platter",
    description: "Our signature dessert tasting selection",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
  {
    id: 12,
    category: "Drinks",
    title: "Fine Wine Selection",
    description: "World-class wines to complement every dish",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=90",
    size: "normal",
  },
];

const CATEGORIES = ["All", "Food", "Interior", "Chefs", "Drinks"];

export default function GalleryPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  const filtered = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-20 min-h-screen bg-[#050505]">
      {/* Hero Header */}
      <div className="relative py-24 text-center px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-red-900/10 blur-[80px] rounded-full" />
        </div>
        <div className="relative z-10">
          <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Visual Journey</p>
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-white mb-6">
            Our <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            A feast for the eyes — from our stunning interiors to the artistry on every plate.
          </p>
          <div className="divider-gold w-24 mx-auto mt-8" />
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-20 z-30 bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37] shadow-lg shadow-yellow-900/40 scale-105"
                  : "border-white/10 text-gray-400 hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl cursor-pointer border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-500 hover:shadow-2xl hover:shadow-[#D4AF37]/10"
              style={{ aspectRatio: item.size === "large" ? "3/4" : "4/3" }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ minHeight: item.size === "large" ? "400px" : "260px" }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-block text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 rounded-full mb-2">
                  {item.category}
                </span>
                <h3 className="text-white font-serif font-bold text-xl mb-1">{item.title}</h3>
                <p className="text-gray-400 text-xs">{item.description}</p>
              </div>
              {/* Zoom icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/40">
                <ZoomIn className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-5xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition border border-white/10"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
            />
            <div className="mt-4 text-center">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest">{lightbox.category}</span>
              <h3 className="text-white font-serif text-2xl font-bold mt-1">{lightbox.title}</h3>
              <p className="text-gray-400 text-sm mt-1">{lightbox.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
