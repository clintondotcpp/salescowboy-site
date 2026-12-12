import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Logistics, Last-Mile Delivery & Fleet Dispatch Software in Nigeria",
  description:
    "Custom last-mile logistics web apps (PWA), hub-and-spoke dispatch systems, automated zone/weight pricing engines, digital waybills, and rider custody wallets built for Nigeria.",
  keywords:
    "logistics software development Nigeria, last-mile delivery app Lagos, dispatch management software Nigeria, courier waybill system Nigeria",
  alternates: {
    canonical: "/solutions/logistics-dispatch-software/",
  },
};

export default function LogisticsDispatchSoftwarePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Logistics & Last-Mile Dispatch Software Development in Nigeria",
    provider: { "@type": "Organization", name: "Sales Cowboy Marketing Solutions", url: "https://salescowboy.com.ng" },
    areaServed: { "@type": "Country", name: "Nigeria" },
    serviceType: "Logistics & Supply Chain Software Engineering",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            Last-Mile Logistics &amp; Hub Dispatch Software for <span className="text-accent">Nigerian Fleets.</span>
          </>
        }
        subtitle="Automate zone & weight pricing, enforce rider custody handshakes with 4-digit PIN/QR verification, track waybills live, and eliminate cash/return leakages across your hubs."
        features={[
          { title: "Automated Multi-Rule Pricing", text: "Real-time calculation for single vs. bulk tiers, zone tariffs, weight surcharges, and GIT insurance." },
          { title: "Field Rider PWA Workspace", text: "Tap-friendly mobile web app for riders/footmen with OTP/photo proof of delivery and rollover SMS." },
          { title: "Hub Custody & PIN Handshake", text: "Coordinators verify physical dispatch and end-of-day returns before unlocking rider earnings." },
          { title: "Gated Rider Earnings Wallet", text: "Hold funds in Payment In Process until returns/cash are reconciled, preventing field leakage." },
          { title: "Public Live Waybill Tracker", text: "No-login tracking links showing live parcel progress with masked rider phone numbers." },
          { title: "B2B Trade & Warehouse Sync", text: "Optional integration with wholesale ordering, batch stock ledgers, and printable digital waybills." },
        ]}
        plans={[
          {
            name: "Lean Pilot Web MVP (PWA)",
            price: "₦750,000",
            note: "3 to 4 weeks delivery",
            featured: true,
            features: [
              "5-role RBAC (Customer, Rider, Hub, Admin)",
              "Automated zone, weight & GIT pricing engine",
              "PIN/QR custody handshake & gated wallet",
              "Public waybill tracker & Termii SMS OTPs",
            ],
            whatsapp: "Hi Sales Cowboy! I want the ₦750k Last-Mile Logistics Lean Pilot Web MVP.",
          },
          {
            name: "Full Logistics + Marketplace",
            price: "₦1,100,000",
            note: "4 to 5 weeks delivery",
            features: [
              "Everything in Lean Pilot Web MVP",
              "Shop & Ship Affiliate Marketplace",
              "Paystack split payments & auto-waybills",
              "Zone-targeted Ad Banner CTR server",
            ],
            whatsapp: "Hi Sales Cowboy! I want the Full Logistics + Marketplace Web Platform (₦1.1M).",
          },
          {
            name: "Enterprise Fleet & Mobile Suite",
            price: "₦1,800,000+",
            note: "custom enterprise build",
            features: [
              "Native Android & iOS Rider/Customer apps",
              "Live GPS streaming & geofenced gate-in",
              "Multi-hub accounting & GIT underwriting desk",
              "Dedicated SLA & training",
            ],
            whatsapp: "Hi Sales Cowboy! I want to scope an Enterprise Fleet & Logistics platform.",
          },
        ]}
        steps={[
          { title: "Configure Rules", text: "We codify your zones, weight brackets, hub structure, and rider reconciliation policies." },
          { title: "Build PWA", text: "Launch a fast Next.js + PostgreSQL web platform riders can use immediately on Android." },
          { title: "Pilot & Expand", text: "Test across your first hubs and seamlessly add marketplace or native apps in Phase 2." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I want to build logistics or dispatch software in Nigeria."
      />
    </>
  );
}
