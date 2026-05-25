import React from "react";

const chefs = [
  {
    name: "Marco Rossi",
    role: "Executive Chef",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    description: "With over 20 years of experience in Michelin-starred restaurants, Marco brings a passion for authentic Italian flavors with a modern twist."
  },
  {
    name: "Sarah Chen",
    role: "Head Pastry Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
    description: "Sarah's creations are more than just desserts; they are edible art pieces that perfectly balance sweetness and texture."
  },
  {
    name: "Vikram Singh",
    role: "Master of Spices",
    image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80",
    description: "A scholar of traditional Indian cuisine, Vikram ensures that every spice blend at Royal Spice is crafted to perfection."
  }
];

export default function ChefSection() {
  return (
    <section className="py-28 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] text-xs font-bold tracking-[0.4em] uppercase mb-3">The Culinary Masters</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">Meet Our Chefs</h2>
          <div className="divider-gold w-24 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {chefs.map((chef, index) => (
            <div key={index} className="group relative">
              <div className="relative h-[450px] rounded-3xl overflow-hidden mb-6 border border-white/5 transition-all duration-500 group-hover:border-[#D4AF37]/30">
                <img 
                  src={chef.image} 
                  alt={chef.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
                
                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-1">{chef.role}</p>
                  <h3 className="font-serif text-2xl font-bold text-white mb-3">{chef.name}</h3>
                  <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3">
                    {chef.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
