import React from "react";
import { Award, Users, Leaf } from "lucide-react";

const features = [
  { icon: <Award className="w-7 h-7 text-[#D4AF37]" />, title: "Award Winning", desc: "Recognized by top culinary institutions for excellence in fine dining." },
  { icon: <Users className="w-7 h-7 text-[#D4AF37]" />, title: "Master Chefs", desc: "Our team of world-class chefs bring decades of experience to every plate." },
  { icon: <Leaf className="w-7 h-7 text-[#D4AF37]" />, title: "Fresh & Local", desc: "Ingredients sourced daily from local farms and premium global suppliers." },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-28 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image mosaic */}
          <div className="relative grid grid-cols-2 gap-4 h-[480px]">
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"
              alt="Chef" className="rounded-2xl w-full h-full object-cover col-span-1 row-span-2" />
            <div className="flex flex-col gap-4">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
                alt="Food" className="rounded-2xl w-full h-40 object-cover" />
              <img src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=400&q=80"
                alt="Interior" className="rounded-2xl w-full flex-1 object-cover" />
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 glass rounded-2xl px-5 py-4 text-center shadow-2xl">
              <p className="font-serif text-3xl font-bold text-[#D4AF37]">15+</p>
              <p className="text-gray-400 text-xs mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h2 className="font-serif text-5xl font-bold text-white mb-6 leading-tight">
              A Legacy of<br />
              <span className="text-gradient-gold">Culinary Passion</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              Founded in 2009, Royal Spice Restaurant was born from a simple desire — to share the extraordinary flavors of our heritage with the world. From a modest kitchen, we have grown into one of the most celebrated dining destinations in the city.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              Every dish we craft is an expression of our commitment to quality, tradition, and the relentless pursuit of culinary perfection.
            </p>

            {/* Feature List */}
            <div className="space-y-5">
              {features.map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-4 items-start">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center shrink-0">{icon}</div>
                  <div>
                    <h4 className="text-white font-semibold text-base mb-0.5">{title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
