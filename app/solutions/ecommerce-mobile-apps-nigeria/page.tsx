import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "E-Commerce Web & Mobile App Development in Nigeria (Skincare, Fashion & Retail)",
  description:
    "Launch a synchronized Web Storefront + Android & iOS Mobile E-Commerce App for your Nigerian skincare, fashion, or retail brand with Paystack, WhatsApp checkout, and refill push alerts.",
  keywords:
    "ecommerce mobile app Nigeria, skincare ecommerce website Lagos, online store developer Nigeria, Paystack ecommerce app",
  alternates: {
    canonical: "/solutions/ecommerce-mobile-apps-nigeria/",
  },
};

export default function EcommerceMobileAppsNigeriaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "E-Commerce Web & Mobile App Development in Nigeria",
    provider: { "@type": "Organization", name: "Sales Cowboy Marketing Solutions", url: "https://salescowboy.com.ng" },
    areaServed: { "@type": "Country", name: "Nigeria" },
    serviceType: "E-Commerce Web & Mobile App Development",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            E-Commerce Web &amp; Mobile Apps Built to <span className="text-accent">Sell Every Day.</span>
          </>
        }
        subtitle="Engineered for Nigerian skincare, beauty, fashion, foodstuff, and retail brands — combining instant web checkout for Instagram/TikTok clicks with a dedicated Android & iOS app for repeat orders."
        features={[
          { title: "Synchronized Web + Mobile App", text: "One inventory and order database powers both your SEO web storefront and Android/iOS app." },
          { title: "Kit Bundles & Cart Upsells", text: "Increase average order value with routine kits, combo packs, and smart checkout cross-sells." },
          { title: "Local & Diaspora Paystack", text: "Accept Naira cards, bank transfers, USSD, and international Visa/Mastercard seamlessly." },
          { title: "Zero-Cost Refill Push Alerts", text: "Bring past buyers back automatically with free Firebase push reminders and flash-sale blasts." },
          { title: "WhatsApp Sales Desk Fallback", text: "Let hesitant buyers tap straight into WhatsApp with their cart details pre-filled." },
          { title: "Multi-Vendor Ready", text: "Scale from a single-brand D2C store to a full multi-vendor marketplace with split settlements." },
        ]}
        plans={[
          {
            name: "Web E-Commerce Store",
            price: "₦350,000",
            note: "2 to 3 weeks delivery",
            features: [
              "Fast Next.js mobile-first web store",
              "Paystack / Moniepoint + WhatsApp checkout",
              "Inventory, coupons & order admin desk",
              "SEO setup for Google product searches",
            ],
            whatsapp: "Hi Sales Cowboy! I want a Web E-Commerce Store (₦350k).",
          },
          {
            name: "Web + Mobile E-Commerce App",
            price: "₦850,000",
            note: "4 to 5 weeks delivery",
            featured: true,
            features: [
              "Android & iOS Mobile App (React Native)",
              "Synchronized SEO Web Storefront",
              "Bundle builder & 30-day refill push alerts",
              "Master Inventory & Courier Admin Console",
            ],
            whatsapp: "Hi Sales Cowboy! I want the ₦850k Web + Mobile E-Commerce App package.",
          },
          {
            name: "Multi-Vendor Marketplace",
            price: "₦1,000,000+",
            note: "5 to 6 weeks delivery",
            features: [
              "Vendor onboarding & individual storefronts",
              "Automated commission split & payout wallet",
              "Web + Mobile buyer experience",
              "Master Super-Admin moderation desk",
            ],
            whatsapp: "Hi Sales Cowboy! I want to build a Multi-Vendor E-Commerce Marketplace.",
          },
        ]}
        steps={[
          { title: "Store Strategy", text: "We map your product categories, bundles, delivery zones, and checkout flow." },
          { title: "Build & Sync", text: "We build your Web Store + Mobile App connected to live Paystack payments." },
          { title: "Launch & Convert", text: "Go live with Play Store/App Store builds, Google indexing, and social ad links." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I want to build an E-Commerce website or mobile app in Nigeria."
      />
    </>
  );
}
