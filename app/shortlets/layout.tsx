import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shortlet Apartment Booking Website & AI Concierge in Lagos & Abuja",
  description:
    "Direct booking website and 24/7 WhatsApp AI booking bot for Lagos and Abuja shortlet hosts. Automated caution fees, Paystack checkout, and calendar sync.",
  alternates: {
    canonical: "/shortlets/",
  },
};

export default function ShortletsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
