import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Web Design, Hotel Booking & Digital Marketing in Owerri, Imo",
  description:
    "Trusted web development, hotel direct booking websites, mobile apps, and digital marketing agency in Owerri, Imo State. Visit our Owerri office or chat on WhatsApp.",
  keywords:
    "web design Owerri, website developer Imo State, digital marketing Owerri, hotel website Owerri, app development Owerri",
  alternates: {
    canonical: "/web-design-owerri/",
  },
};

export default function WebDesignOwerriPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Web Design & Digital Marketing in Owerri, Imo State",
    provider: {
      "@type": "LocalBusiness",
      name: "Sales Cowboy Marketing Solutions",
      url: "https://salescowboy.com.ng",
    },
    areaServed: { "@type": "City", name: "Owerri", addressCountry: "NG" },
    serviceType: "Web Design, Hotel Booking Systems, Digital Marketing, SEO",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            Web Design, Apps &amp; Digital Marketing in <span className="text-accent">Owerri, Imo State.</span>
          </>
        }
        subtitle="Local engineering and marketing excellence right here in Owerri — building high-converting websites, hotel direct booking engines, school ERPs, and ad campaigns across the South-East."
        features={[
          { title: "Owerri Hotel Booking Engines", text: "Direct Paystack hotel websites + 24/7 WhatsApp AI Concierges with 0% OTA commission." },
          { title: "Affordable Business Websites", text: "Launch a fast, credible website for your Owerri brand starting at ₦75,000." },
          { title: "School & Church Platforms", text: "Custom school portals, CBT engines, and church engagement mobile apps." },
          { title: "Google Maps & Local SEO", text: "Dominate local searches across Owerri, New Owerri, Orji, and Imo State." },
          { title: "Social Media & Video Ads", text: "Turn local Instagram, Facebook, and TikTok attention into daily walk-ins and bookings." },
          { title: "Local Owerri Support", text: "Direct access to our team at Uratta East, Owerri North, Imo State." },
        ]}
        plans={[
          {
            name: "Owerri Starter Website",
            price: "₦75,000",
            note: "complete launch bundle",
            features: [
              "5 responsive pages + SSL certificate",
              "1-year .com.ng domain & cloud hosting",
              "Professional business email",
              "WhatsApp inquiry button & Google indexing",
            ],
            whatsapp: "Hi Sales Cowboy! I want the ₦75k Website Bundle in Owerri.",
          },
          {
            name: "Hotel Direct Booking System",
            price: "₦250,000",
            note: "one-time license",
            featured: true,
            features: [
              "Custom hotel booking website (0% commission)",
              "Paystack instant card & bank transfer checkout",
              "Owerri Google Maps & SEO optimization",
              "Upgradable to 24/7 WhatsApp AI Concierge",
            ],
            whatsapp: "Hi Sales Cowboy! I want a Hotel Direct Booking Website in Owerri.",
          },
          {
            name: "Custom Mobile / Web App",
            price: "₦550,000+",
            note: "milestone billing",
            features: [
              "Android & iOS app or custom web ERP",
              "Admin console & automated payment ledger",
              "Full training & 30-day warranty",
              "4 to 5 weeks turnaround",
            ],
            whatsapp: "Hi Sales Cowboy! I want to build a custom app or software in Owerri.",
          },
        ]}
        steps={[
          { title: "Meet or Chat", text: "Connect via WhatsApp or schedule a consultation in Owerri." },
          { title: "Build Fast", text: "We design and build your platform with weekly progress demos." },
          { title: "Launch & Grow", text: "Go live on Google Search and start converting local & diaspora customers." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I am in Owerri and want to discuss a website, app, or marketing."
      />
    </>
  );
}
