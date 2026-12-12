import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hotel Direct Booking Website & AI Concierge in Nigeria",
  description:
    "Eliminate 15-20% Booking.com commissions. Launch a direct Paystack hotel booking website and 24/7 WhatsApp AI reception desk for your Nigerian hotel.",
  alternates: {
    canonical: "/hotels/",
  },
};

export default function HotelsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
