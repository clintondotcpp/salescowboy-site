import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Real Estate & PropTech App Development in Nigeria (MLS & Affiliate Apps)",
  description:
    "Custom real estate mobile apps, affiliate/broker sales networks, pay-per-location unlock platforms, and verified land/property portals engineered for Nigerian real estate companies.",
  keywords:
    "real estate app development Nigeria, PropTech developer Lagos, real estate affiliate software Nigeria, property listing app Nigeria",
  alternates: {
    canonical: "/solutions/real-estate-proptech-apps/",
  },
};

export default function RealEstatePropTechAppsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Real Estate & PropTech App Development in Nigeria",
    provider: { "@type": "Organization", name: "Sales Cowboy Marketing Solutions", url: "https://salescowboy.com.ng" },
    areaServed: { "@type": "Country", name: "Nigeria" },
    serviceType: "PropTech Software & Mobile App Development",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            Real Estate &amp; PropTech Apps Built for <span className="text-accent">Nigerian Developers.</span>
          </>
        }
        subtitle="From company-owned estate & affiliate sales apps to pay-per-location unlock marketplaces and verified MLS portals — engineered for Lagos, Abuja, and diaspora buyers."
        features={[
          { title: "Multi-Tier Affiliate & Broker Engine", text: "Support in-house staff, freelance agents, bankers, diaspora connectors, and broker net-price markups." },
          { title: "Flexible No-Pricing & Broker Links", text: "Hide public prices or let accredited brokers share custom-priced links with locked lead attribution." },
          { title: "Verified Title & Plot Availability", text: "Display C of O, Gazette, Survey badges, interactive Available/Reserved/Sold plot grids, and digital receipts." },
          { title: "Pay-Per-Location Unlocking", text: "Monetize property listings with Paystack micro-payments before revealing exact addresses and contacts." },
          { title: "Real-Time Sale Broadcasts", text: "Instant push alerts whenever an affiliate closes a deal to boost network motivation and sales velocity." },
          { title: "Single Unified Mobile App", text: "One Android & iOS React Native app serving both buyers and accredited partners via role switching." },
        ]}
        plans={[
          {
            name: "Real Estate Website + Portal",
            price: "₦350,000",
            note: "one-time investment",
            features: [
              "High-SEO Next.js property & estate portal",
              "Verified title badges & inspection booking",
              "WhatsApp lead capture & CRM routing",
              "Admin listing & plot status dashboard",
            ],
            whatsapp: "Hi Sales Cowboy! I want a Real Estate Website & Property Portal (₦350k).",
          },
          {
            name: "Company Real Estate & Affiliate App",
            price: "₦1,000,000",
            note: "5 to 6 weeks delivery",
            featured: true,
            features: [
              "Unified Android & iOS React Native app",
              "6-tier Partner, Broker & Affiliate network",
              "Lead-lock protection & commission wallet",
              "Interactive plot grid & Master Admin console",
            ],
            whatsapp: "Hi Sales Cowboy! I want the ₦1M Real Estate & Affiliate Mobile App.",
          },
          {
            name: "Enterprise PropTech Ecosystem",
            price: "₦2,200,000+",
            note: "custom phased rollout",
            features: [
              "National MLS + Pay-Per-Unlock + Wallets",
              "Multi-tier State/LGA/Ward commission ledger",
              "Web marketplace + Customer & Agent apps",
              "Dedicated engineering & SLA support",
            ],
            whatsapp: "Hi Sales Cowboy! I want to scope an Enterprise PropTech Ecosystem.",
          },
        ]}
        steps={[
          { title: "Map Deal Flow", text: "We align on your estates, title verification rules, and agent/broker commission structure." },
          { title: "Build & Stage", text: "Weekly testable mobile and web staging builds with Paystack verification." },
          { title: "Launch & Scale", text: "Publish to Google Play & Apple App Store with team & affiliate onboarding." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I want to build a Real Estate or PropTech app in Nigeria."
      />
    </>
  );
}
