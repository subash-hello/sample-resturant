import React from "react";
import AboutSection from "@/components/AboutSection";
import ChefSection from "@/components/ChefSection";

export default function AboutPage() {
  return (
    <div className="pt-20">
      <div className="py-24 bg-[#050505] text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-900/10 blur-[120px] rounded-full" />
        <h1 className="font-serif text-6xl md:text-7xl font-bold text-white mb-6 relative z-10">Our <span className="text-gradient-gold">Legacy</span></h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto relative z-10">Since 2011, Royal Spice has been a sanctuary for those who appreciate the finer details of dining. Our journey is one of spice, soul, and uncompromising excellence.</p>
      </div>
      
      <AboutSection />
      
      <section className="py-28 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1550966842-2849a2233a6c?auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant interior" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="space-y-8">
            <p className="text-[#D4AF37] text-xs font-bold tracking-[0.4em] uppercase">Our Mission</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">Authenticity in Every <span className="text-gradient-gold">Bite</span></h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              We believe that food is a bridge between cultures. At Royal Spice, we source our ingredients globally but prepare them with techniques passed down through generations. Our mission is to provide an escape from the ordinary through extraordinary flavors.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <h4 className="text-white font-bold text-xl mb-1">Sustainable</h4>
                <p className="text-gray-500 text-sm">Sourcing local produce whenever possible.</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-xl mb-1">Passionate</h4>
                <p className="text-gray-500 text-sm">Every dish is a labor of love.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChefSection />
    </div>
  );
}
