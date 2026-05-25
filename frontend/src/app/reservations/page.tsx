import type { Metadata } from "next";
import ReservationsClient from "./ReservationsClient";

export const metadata: Metadata = {
  title: "Reserve a Table | Royal Spice Restaurant",
  description: "Book your unforgettable dining experience at Royal Spice Restaurant. Reserve a table for special occasions, business dinners, or a romantic evening.",
};

export default function ReservationsPage() {
  return <ReservationsClient />;
}
