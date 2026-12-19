import type { Metadata } from "next";
import EbookShopClient from "@/components/EbookShopClient";

export const metadata: Metadata = {
  title: "Ebook Shop & Digital Growth Playbooks | Sales Cowboy",
  description:
    "Buy practical Nigerian digital growth playbooks on WhatsApp AI sales automation, Google Maps Local SEO, and direct booking funnels. Instant PDF download via Paystack.",
  alternates: {
    canonical: "/shop/",
  },
};

export default function EbookShopPage() {
  return <EbookShopClient />;
}

