import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const photos = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=90", label: "Ambiance", desc: "The atmosphere", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=90", label: "Signature Dishes", desc: "Culinary excellence" },
  { src: "https://images.unsplash.com/photo-1551024506-0cb9a1c5040e?auto=format&fit=crop&w=800&q=90", label: "Desserts", desc: "Sweet perfection" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=90", label: "Our Chefs", desc: "Masters at work" },
  { src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=90", label: "Wine Cellar", desc: "Finest selections", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=90", label: "Private Dining", desc: "Intimate elegance" },
];

export default function GallerySection() {
  return (
    <section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/3 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-3">Visual Story</p>
            <h2 className="font-serif text-5xl md:text-7xl font-bold text-white">Gallery</h2>
            <div className="divider-gold w-24 mt-5" />
          </div>
          <Link href="/gallery" className="group flex items-center gap-2 text-[#D4AF37] font-semibold text-sm hover:gap-3 transition-all duration-300 shrink-0">
            View Full Gallery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Enhanced Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[240px]">
          {photos.map(({ src, label, desc, span }, i) => (
            <div key={i} className={`relative overflow-hidden rounded-3xl group cursor-pointer ${span || ''}`}>
              <img src={src} alt={label}
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              {/* Multi-layer overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/0 group-hover:from-[#D4AF37]/5 transition-all duration-500" />
              
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-gray-400 text-xs mb-1">{desc}</p>
                <span className="text-white font-serif font-bold text-lg">{label}</span>
                <div className="w-8 h-0.5 bg-[#D4AF37] mt-2 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
              
              {/* Gold border on hover */}
              <div className="absolute inset-0 rounded-3xl border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
