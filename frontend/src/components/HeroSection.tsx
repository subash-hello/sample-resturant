"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Star, Play } from "lucide-react";

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0"
           style={{ transform: `translateY(${scrollY * 0.4}px)` }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=90"
          alt="Fine dining restaurant"
          className="w-full h-[120%] object-cover"
          style={{ transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px) scale(1.1)`, transition: 'transform 0.1s ease-out' }}
        />
        {/* Multi-layer gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/80 via-[#0F0F0F]/50 to-[#0F0F0F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F]/60 via-transparent to-[#0F0F0F]/30" />
      </div>

      {/* Floating 3D Dish Cards */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-left floating card */}
        <div className="absolute top-32 left-8 lg:left-20 hidden lg:block"
             style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`, transition: 'transform 0.15s ease-out' }}>
          <div className="glass rounded-2xl overflow-hidden w-52 shadow-2xl shadow-black/50 rotate-[-6deg] hover:rotate-0 transition-transform duration-700">
            <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80"
                 alt="Wagyu" className="w-full h-32 object-cover" />
            <div className="p-3">
              <p className="text-white text-xs font-semibold">Wagyu Striploin</p>
              <p className="text-[#D4AF37] text-xs">$120.00</p>
            </div>
          </div>
        </div>

        {/* Top-right floating card */}
        <div className="absolute top-24 right-8 lg:right-24 hidden lg:block"
             style={{ transform: `translate(${mousePos.x * -0.6}px, ${mousePos.y * 0.4}px)`, transition: 'transform 0.2s ease-out' }}>
          <div className="glass rounded-2xl overflow-hidden w-44 shadow-2xl shadow-black/50 rotate-[8deg] hover:rotate-0 transition-transform duration-700">
            <img src="https://images.unsplash.com/photo-1551024506-0cb9a1c5040e?auto=format&fit=crop&w=300&q=80"
                 alt="Dessert" className="w-full h-28 object-cover" />
            <div className="p-3">
              <p className="text-white text-xs font-semibold">Gold Tiramisu</p>
              <p className="text-[#D4AF37] text-xs">$28.00</p>
            </div>
          </div>
        </div>

        {/* Bottom-left floating card */}
        <div className="absolute bottom-48 left-12 lg:left-28 hidden lg:block"
             style={{ transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * -0.5}px)`, transition: 'transform 0.25s ease-out' }}>
          <div className="glass rounded-2xl overflow-hidden w-48 shadow-2xl shadow-black/50 rotate-[5deg] hover:rotate-0 transition-transform duration-700">
            <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=300&q=80"
                 alt="Pasta" className="w-full h-28 object-cover" />
            <div className="p-3">
              <p className="text-white text-xs font-semibold">Truffle Pasta</p>
              <p className="text-[#D4AF37] text-xs">$35.00</p>
            </div>
          </div>
        </div>

        {/* Bottom-right floating card */}
        <div className="absolute bottom-44 right-10 lg:right-28 hidden lg:block"
             style={{ transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.4}px)`, transition: 'transform 0.18s ease-out' }}>
          <div className="glass rounded-2xl overflow-hidden w-44 shadow-2xl shadow-black/50 rotate-[-7deg] hover:rotate-0 transition-transform duration-700">
            <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=300&q=80"
                 alt="Cocktail" className="w-full h-24 object-cover" />
            <div className="p-3">
              <p className="text-white text-xs font-semibold">Royal Cocktail</p>
              <p className="text-[#D4AF37] text-xs">$16.00</p>
            </div>
          </div>
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Rating badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 backdrop-blur-sm mb-8">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />)}
          </div>
          <span className="text-[#D4AF37] text-xs font-semibold tracking-widest uppercase">5-Star Fine Dining</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-6xl md:text-8xl font-bold text-white leading-tight mb-6">
          <span className="block" style={{ transform: `translateY(${scrollY * -0.1}px)` }}>Royal</span>
          <span className="block text-gradient-gold" style={{ transform: `translateY(${scrollY * -0.15}px)` }}>Spice</span>
          <span className="block text-4xl md:text-6xl text-gray-300 font-light tracking-widest" style={{ transform: `translateY(${scrollY * -0.08}px)` }}>Restaurant</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Where every dish tells a story of passion, tradition, and the finest ingredients. An unforgettable culinary journey awaits.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#menu"
            className="group bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-10 py-4 rounded-full text-base transition-all duration-300 shadow-2xl shadow-yellow-900/40 hover:shadow-yellow-900/70 hover:-translate-y-1">
            Explore Menu
          </a>
          <a href="#about"
            className="group flex items-center justify-center gap-3 border border-white/20 hover:border-[#D4AF37]/60 text-white hover:text-[#D4AF37] font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 backdrop-blur-sm hover:-translate-y-1">
            <div className="w-9 h-9 rounded-full border border-white/30 group-hover:border-[#D4AF37]/60 flex items-center justify-center">
              <Play className="w-3 h-3 fill-current ml-0.5" />
            </div>
            Our Story
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: "15+", label: "Years" },
            { value: "200+", label: "Dishes" },
            { value: "50k+", label: "Guests" },
          ].map(({ value, label }) => (
            <div key={label} className="glass rounded-2xl py-4 px-2 text-center">
              <p className="font-serif text-3xl font-bold text-[#D4AF37]">{value}</p>
              <p className="text-gray-400 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#menu" className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-500 hover:text-[#D4AF37] transition-colors group">
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#D4AF37]/60 to-transparent group-hover:h-14 transition-all duration-300" />
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
