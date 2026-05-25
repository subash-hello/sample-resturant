import React from "react";
import Link from "next/link";
import { Share2, Rss, Send, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] flex items-center justify-center">
                <span className="font-serif italic text-[#D4AF37] font-bold leading-none pt-0.5">R</span>
              </div>
              <span className="font-serif text-lg font-bold text-white">Royal <span className="text-[#D4AF37]">Spice</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Experience the finest culinary artistry. Where tradition meets innovation in every dish.
            </p>
            <div className="flex gap-3">
            {[Share2, Rss, Send].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-white/10 hover:border-[#D4AF37] flex items-center justify-center text-gray-500 hover:text-[#D4AF37] transition">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Menu", href: "/menu" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-500 hover:text-[#D4AF37] text-sm transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>123 Flavor Lane, Gourmet City, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <Clock className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span>Mon – Sun: 11:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-xs border-t border-white/5 pt-8 mt-12">
          <p>&copy; {new Date().getFullYear()} Royal Spice Restaurant. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="http://localhost:5173" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-[#D4AF37] px-4 py-2 rounded-full border border-white/5 transition-all duration-300 group">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] opacity-50 group-hover:opacity-100" />
              Admin Portal
            </a>
            <span className="text-gray-800">|</span>
            <span className="uppercase tracking-widest text-[10px]">Internal Use Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
