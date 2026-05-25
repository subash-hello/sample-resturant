import React from "react";

const chefs = [
  {
    name: "Chef Marco Rossi",
    title: "Executive Chef",
    specialty: "Italian Cuisine & Pasta",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80",
    exp: "20 Years",
  },
  {
    name: "Chef Amara Osei",
    title: "Head Pastry Chef",
    specialty: "French Patisserie",
    image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&w=400&q=80",
    exp: "15 Years",
  },
  {
    name: "Chef Yuki Tanaka",
    title: "Sous Chef",
    specialty: "Japanese Fusion",
    image: "https://images.unsplash.com/photo-1595257841889-eca2678454e2?auto=format&fit=crop&w=400&q=80",
    exp: "12 Years",
  },
];

const testimonials = [
  {
    text: "The Wagyu steak was the best I've ever had. The ambiance is absolutely breathtaking — truly a fine dining experience worth every penny.",
    author: "Emily R.",
    location: "New York",
    stars: 5,
  },
  {
    text: "Celebrated our anniversary here. The Gold Tiramisu had me speechless. This restaurant deserves every Michelin star it can get.",
    author: "James & Priya K.",
    location: "London",
    stars: 5,
  },
  {
    text: "From the lobster bisque to the chocolate fondant, every course was perfection. The staff made us feel like royalty all evening.",
    author: "David M.",
    location: "Sydney",
    stars: 5,
  },
];

export default function ChefAndTestimonials() {
  return (
    <>
      {/* Chef Section */}
      <section className="py-28 bg-[#0F0F0F] relative overflow-hidden">
        {/* Big watermark text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-serif text-[20vw] font-bold text-white/[0.02] uppercase tracking-widest whitespace-nowrap">
            Chefs
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-3">Meet The Team</p>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-white">Our Chefs</h2>
            <div className="divider-gold w-24 mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map((chef) => (
              <div key={chef.name} className="group text-center">
                {/* Photo with 3D tilt-hover */}
                <div className="relative mx-auto w-52 h-52 mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#D4AF37]/30 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img src={chef.image} alt={chef.name}
                       className="w-full h-full object-cover rounded-full border-4 border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-all duration-500 shadow-2xl" />
                  <div className="absolute -bottom-2 -right-2 bg-[#D4AF37] text-[#0F0F0F] text-xs font-bold px-3 py-1 rounded-full">
                    {chef.exp}
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{chef.name}</h3>
                <p className="text-[#D4AF37] text-sm font-medium mb-1">{chef.title}</p>
                <p className="text-gray-500 text-sm">{chef.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase mb-3">What Guests Say</p>
            <h2 className="font-serif text-5xl font-bold text-white">Testimonials</h2>
            <div className="divider-gold w-24 mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass rounded-3xl p-8 hover:border-[#D4AF37]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#D4AF37]/5 group">
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.stars)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-[#D4AF37] fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {/* Quote */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37]/40 to-[#D4AF37]/10 flex items-center justify-center">
                    <span className="text-[#D4AF37] font-bold text-sm">{t.author[0]}</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.author}</p>
                    <p className="text-gray-600 text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
