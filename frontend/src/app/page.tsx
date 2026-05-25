import React from "react";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";
import ChefAndTestimonials from "@/components/ChefAndTestimonials";
import ContactSection from "@/components/ContactSection";
import ReservationCTA from "@/components/ReservationCTA";
import Newsletter from "@/components/Newsletter";

async function getMenuItems() {
  try {
    const res = await fetch("http://localhost:5000/api/menu", {
      cache: "no-store",
      next: { revalidate: 0 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const menuItems = await getMenuItems();

  return (
    <>
      <HeroSection />
      <MenuSection items={menuItems} featured={true} />
      <GallerySection />
      <ReservationCTA />
      <AboutSection />
      <ChefAndTestimonials />
      <Newsletter />
      <ContactSection />
    </>
  );
}
