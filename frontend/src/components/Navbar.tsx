"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#0F0F0F]/95 backdrop-blur-md shadow-lg shadow-black/40 border-b border-white/5" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full border-2 border-[#D4AF37] flex items-center justify-center">
            <span className="font-serif italic text-[#D4AF37] text-lg font-bold leading-none pt-0.5">R</span>
          </div>
          <span className="font-serif text-xl font-bold text-white">Royal <span className="text-[#D4AF37]">Spice</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label, external }: any) => (
            external ? (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest transition-colors duration-200">
                {label}
              </a>
            ) : (
              <Link key={href} href={href} className="text-gray-400 hover:text-[#D4AF37] text-sm font-medium transition-colors duration-200 relative group">
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
              </Link>
            )
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/reservations" className="text-sm text-gray-400 hover:text-white transition px-4 py-2">Reserve</Link>
          <Link href="/reservations" className="bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] text-sm font-bold px-5 py-2.5 rounded-full transition shadow-lg shadow-yellow-900/30">
            Book a Table
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-400 hover:text-white transition">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0F0F0F]/98 border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {navLinks.map(({ href, label }: any) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="text-gray-300 hover:text-[#D4AF37] font-medium transition">{label}</Link>
          ))}
          <Link href="/reservations" onClick={() => setOpen(false)} className="bg-[#D4AF37] text-[#0F0F0F] font-bold px-6 py-2.5 rounded-full text-center mt-2">Book a Table</Link>
        </div>
      )}
    </header>
  );
}
