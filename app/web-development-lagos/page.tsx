import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Web Development & Mobile App Agency in Lagos, Nigeria",
  description:
    "Top-rated web design, custom software, mobile app development, and SEO agency in Lagos (Lekki, Victoria Island, Ikeja, Ajah). Transparent Naira pricing from ₦75,000.",
  keywords:
    "web development Lagos, web design agency Lagos, mobile app developers Lagos, software company Lekki Ikeja Victoria Island, SEO agency Lagos",
  alternates: {
    canonical: "/web-development-lagos/",
  },
};

export default function WebDevelopmentLagosPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Web & Mobile App Development in Lagos",
    provider: {
      "@type": "LocalBusiness",
      name: "Sales Cowboy Marketing Solutions",
      url: "https://salescowboy.com.ng",
    },
    areaServed: { "@type": "City", name: "Lagos", addressCountry: "NG" },
    serviceType: "Web Development, Mobile App Development, SEO",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            Web &amp; Mobile App Development in <span className="text-accent">Lagos, Nigeria.</span>
          </>
        }
        subtitle="High-converting websites, Paystack e-commerce stores, and React Native mobile apps engineered for ambitious brands across Lekki, Victoria Island, Ikeja, Yaba, and Ajah."
        features={[
          { title: "Fast Next.js Websites", text: "Mobile-first websites scoring 95+ on Google Lighthouse and built to rank in Lagos search results." },
          { title: "Android & iOS Mobile Apps", text: "Single cross-platform React Native apps compiled for Google Play and Apple App Store." },
          { title: "Paystack & Moniepoint Ready", text: "Instant Naira card, bank transfer, USSD, and virtual account reconciliation built in." },
          { title: "Lagos Local SEO & Maps", text: "Rank in the Google Map Pack for high-intent Lagos customer searches." },
          { title: "WhatsApp Lead Routing", text: "Convert Lagos Instagram, TikTok, and Google traffic straight into closed WhatsApp sales." },
          { title: "Transparent Naira Pricing", text: "Clear milestone billing with zero hidden agency surprises and 100% source code ownership." },
        ]}
        plans={[
          {
            name: "Lagos Starter Website",
            price: "₦75,000",
            note: "complete launch bundle",
            features: [
              "5-page responsive business website",
              "1-year .com.ng domain & SSL",
              "Professional business email setup",
              "WhatsApp lead button & Google indexing",
              "7-day turnaround",
            ],
            whatsapp: "Hi Sales Cowboy! I need the ₦75k Lagos Starter Website bundle.",
          },
          {
            name: "Growth Web App & SEO",
            price: "₦500,000",
            note: "one-time investment",
            featured: true,
            features: [
              "Custom Next.js web application or store",
              "Paystack / Moniepoint payment integration",
              "Admin dashboard & PostgreSQL database",
              "Lagos technical SEO & Search Console setup",
              "3 to 4 weeks delivery",
            ],
            whatsapp: "Hi Sales Cowboy! I want to build a custom web app in Lagos (₦500k).",
          },
          {
            name: "Web + Mobile App Suite",
            price: "₦850,000+",
            note: "milestone billing",
            features: [
              "Android & iOS mobile app (React Native)",
              "Synchronized web storefront or portal",
              "Master Admin console & push alerts",
              "Google Play & Apple Store submission",
              "4 to 6 weeks delivery + 30-day warranty",
            ],
            whatsapp: "Hi Sales Cowboy! I want a Web + Mobile App proposal for my Lagos business.",
          },
        ]}
        steps={[
          { title: "Scope & Quote", text: "Share your goals via WhatsApp and receive a structured proposal in 24 hours." },
          { title: "Build & Preview", text: "Review live staging links weekly from anywhere in Lagos or diaspora." },
          { title: "Launch & Rank", text: "Go live with full Search Console indexing, training, and warranty support." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I am based in Lagos and need web/app development."
      />
    </>
  );
}
