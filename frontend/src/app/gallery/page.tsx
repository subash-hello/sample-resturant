import React from "react";
import type { Metadata } from "next";
import GalleryPageClient from "./GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery | Royal Spice Restaurant",
  description: "Explore our beautiful restaurant space, exquisite dishes, and memorable dining moments through our gallery.",
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
