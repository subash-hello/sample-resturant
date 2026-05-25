import React from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Alex Thompson",
    role: "Food Critic",
    text: "Royal Spice is a revelation. The balance of traditional spices with modern presentation is unmatched. A must-visit for any culinary enthusiast.",
    rating: 5
  },
  {
    name: "Elena Rodriguez",
    role: "Regular Guest",
    text: "The ambiance alone is worth the visit, but the food is what keeps us coming back. The signature cocktails are the best in the city.",
    rating: 5
  },
  {
    name: "David Miller",
    role: "Gourmet Enthusiast",
    text: "An exquisite dining experience from start to finish. The staff is knowledgeable and the attention to detail is truly impressive.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-[#0F0F0F] relative overflow-hidden">
      {/* Decorative background quote */}
      <Quote className="absolute top-10 left-10 w-64 h-64 text-white/5 -rotate-12 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] text-xs font-bold tracking-[0.4em] uppercase mb-3">Guest Experience</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">What Guests Say</h2>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="glass p-10 rounded-[2.5rem] border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-500 flex flex-col h-full">
              <div className="flex gap-1 mb-6 text-[#D4AF37]">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 italic text-lg leading-relaxed mb-8 flex-1">
                "{review.text}"
              </p>
              <div>
                <h4 className="text-white font-bold text-lg">{review.name}</h4>
                <p className="text-[#D4AF37] text-xs font-medium uppercase tracking-widest mt-1">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
