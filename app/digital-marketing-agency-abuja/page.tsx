import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Digital Marketing, SEO & Web Design Agency in Abuja",
  description:
    "Results-driven digital marketing, SEO, web development, and paid ads agency serving businesses in Abuja (Wuse, Maitama, Garki, Gwarinpa, Jabi). Get a transparent Naira proposal.",
  keywords:
    "digital marketing agency Abuja, web design Abuja, SEO company Abuja, real estate marketing Abuja, app developer Abuja",
  alternates: {
    canonical: "/digital-marketing-agency-abuja/",
  },
};

export default function DigitalMarketingAgencyAbujaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital Marketing, SEO & Web Development in Abuja",
    provider: {
      "@type": "LocalBusiness",
      name: "Sales Cowboy Marketing Solutions",
      url: "https://salescowboy.com.ng",
    },
    areaServed: { "@type": "City", name: "Abuja", addressCountry: "NG" },
    serviceType: "Digital Marketing, SEO, Web Development, Paid Ads",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            Digital Marketing, SEO &amp; Web Engineering in <span className="text-accent">Abuja, FCT.</span>
          </>
        }
        subtitle="Helping Abuja real estate developers, hotels, corporate firms, clinics, and high-growth SMEs across Maitama, Wuse, Garki, and Gwarinpa attract qualified leads and automate sales."
        features={[
          { title: "Abuja Google Search Dominance", text: "Rank at the top of Google when Abuja decision-makers search for your services." },
          { title: "High-ROI Meta & Google Ads", text: "Targeted lead-generation campaigns engineered for real estate, hospitality, and B2B." },
          { title: "Corporate Websites & Portals", text: "Executive-grade Next.js websites built for institutional trust and fast conversion." },
          { title: "Social Media Management", text: "Structured monthly content retainers (₦50k, ₦100k, ₦150k) with Reels and DM routing." },
          { title: "CRM & WhatsApp Automation", text: "24/7 AI WhatsApp response systems so no Abuja inquiry goes cold." },
          { title: "CAC & Corporate Branding", text: "Complete company registration, brand identity, and proposal/invoice systems." },
        ]}
        plans={[
          {
            name: "Social Media Retainer",
            price: "₦100,000",
            note: "per month (5 posts/week)",
            features: [
              "20 branded posts & 4 Reels/month",
              "Instagram, Facebook & LinkedIn management",
              "Active DM & comment lead routing",
              "Monthly performance analytics report",
            ],
            whatsapp: "Hi Sales Cowboy! I want the ₦100k Social Media Growth plan for my Abuja business.",
          },
          {
            name: "Abuja SEO & Ads Engine",
            price: "₦150,000",
            note: "per month management",
            featured: true,
            features: [
              "Local Abuja SEO & Google Business Profile",
              "Facebook, Instagram & Google Ads management",
              "Landing page conversion optimization",
              "Bi-weekly ROI & lead quality reporting",
            ],
            whatsapp: "Hi Sales Cowboy! I want SEO & Paid Ads management in Abuja.",
          },
          {
            name: "Custom Website / Web App",
            price: "₦250,000+",
            note: "one-time build",
            features: [
              "Corporate website or custom software portal",
              "Paystack payment & WhatsApp integration",
              "Full technical SEO & sitemap indexing",
              "2 to 4 weeks turnaround",
            ],
            whatsapp: "Hi Sales Cowboy! I need a corporate website or web app in Abuja.",
          },
        ]}
        steps={[
          { title: "Audit", text: "We review your Abuja competitors, search demand, and conversion leaks." },
          { title: "Launch", text: "We deploy your website, SEO architecture, and lead-gen ad funnels." },
          { title: "Scale", text: "We optimize campaigns monthly to lower cost-per-lead and grow revenue." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I want to discuss digital marketing or web development in Abuja."
      />
    </>
  );
}
