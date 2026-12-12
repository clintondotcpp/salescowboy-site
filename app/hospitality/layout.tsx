import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hotel & Shortlet Direct Booking Websites + 24/7 WhatsApp AI Concierge",
  description:
    "Direct booking websites and 24/7 WhatsApp AI Concierge systems for Nigerian hotels and shortlet apartments. Accept Paystack payments with 0% Booking.com or Airbnb commission.",
  keywords:
    "hotel website design Nigeria, shortlet booking website Lagos, WhatsApp AI hotel concierge, direct hotel bookings Nigeria",
  alternates: {
    canonical: "/hospitality/",
  },
};

export default function HospitalityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
