import React from "react";
import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative bg-gradient-to-br from-[#1E1E1E] to-[#0F0F0F] rounded-[3rem] p-10 md:p-20 overflow-hidden border border-white/5 shadow-2xl">
          {/* Subtle light effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 blur-[100px] rounded-full" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest mb-4">
                <Mail className="w-3 h-3" />
                Join the Royal Circle
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                Get Exclusive <span className="text-gradient-gold">Offers</span> & Updates
              </h2>
              <p className="text-gray-400 text-sm md:text-base">
                Subscribe to our newsletter and receive a complimentary appetizer on your next visit.
              </p>
            </div>
            
            <div className="w-full md:w-auto shrink-0">
              <form className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="bg-white/5 border border-white/10 text-white px-6 py-4 rounded-2xl text-sm outline-none focus:border-[#D4AF37]/50 min-w-[280px] transition-all"
                />
                <button className="bg-[#D4AF37] hover:bg-[#c9a227] text-[#0F0F0F] font-bold px-8 py-4 rounded-2xl text-sm transition-all shadow-xl shadow-yellow-900/20 active:scale-95">
                  Subscribe
                </button>
              </form>
              <p className="text-gray-600 text-[10px] text-center md:text-left mt-4 uppercase tracking-widest">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
