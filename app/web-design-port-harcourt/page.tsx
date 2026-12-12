import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Web Design, Software & SEO Agency in Port Harcourt",
  description:
    "Professional web design, e-commerce, mobile app development, and SEO services for businesses in Port Harcourt, Rivers State (GRA, Trans-Amadi, Rumuola). Transparent Naira pricing.",
  keywords:
    "web design Port Harcourt, website developer Port Harcourt, digital marketing Port Harcourt, SEO Rivers State, oil and gas website Nigeria",
  alternates: {
    canonical: "/web-design-port-harcourt/",
  },
};

export default function WebDesignPortHarcourtPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Web Design & Software Development in Port Harcourt",
    provider: {
      "@type": "LocalBusiness",
      name: "Sales Cowboy Marketing Solutions",
      url: "https://salescowboy.com.ng",
    },
    areaServed: { "@type": "City", name: "Port Harcourt", addressCountry: "NG" },
    serviceType: "Web Design, Software Development, SEO",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingPage
        title={
          <>
            Web Design, Software &amp; SEO in <span className="text-accent">Port Harcourt.</span>
          </>
        }
        subtitle="Executive corporate websites, oil & gas servicing portals, hospitality booking engines, and mobile apps built for businesses across GRA, Trans-Amadi, Peter Odili, and Rivers State."
        features={[
          { title: "Corporate & Oil-Servicing Sites", text: "Clean, credible company profiles engineered to win corporate tenders and B2B contracts." },
          { title: "E-Commerce & Direct Bookings", text: "Sell products or hotel rooms online with instant Paystack bank settlements." },
          { title: "Port Harcourt Local SEO", text: "Capture Google searches across Port Harcourt and the South-South region." },
          { title: "Custom Business Software", text: "Inventory, logistics, HR, and ERP dashboards tailored to your workflow." },
          { title: "Social Media & Paid Ads", text: "Consistent content and targeted Meta/Google ads that generate real inquiries." },
          { title: "Fast Remote & On-Demand Support", text: "Reliable engineering support, cloud hosting setup, and post-launch warranty." },
        ]}
        plans={[
          {
            name: "Business Website Bundle",
            price: "₦75,000",
            note: "all-in starter package",
            features: [
              "5 responsive pages + SSL security",
              "1-year .com.ng domain & hosting setup",
              "Professional business email",
              "WhatsApp integration & Google indexing",
            ],
            whatsapp: "Hi Sales Cowboy! I want the ₦75k Website Bundle in Port Harcourt.",
          },
          {
            name: "Corporate Website + SEO",
            price: "₦250,000",
            note: "one-time investment",
            featured: true,
            features: [
              "8+ bespoke corporate pages (Next.js)",
              "Port Harcourt local SEO & schema markup",
              "Lead capture forms & corporate branding polish",
              "2 weeks turnaround",
            ],
            whatsapp: "Hi Sales Cowboy! I want a Corporate Website + SEO in Port Harcourt.",
          },
          {
            name: "Custom Web / Mobile App",
            price: "₦750,000+",
            note: "milestone billing",
            features: [
              "Full-stack web portal or mobile app",
              "Role-based admin & Paystack automation",
              "PostgreSQL cloud database",
              "4 to 6 weeks delivery",
            ],
            whatsapp: "Hi Sales Cowboy! I need a custom web or mobile app in Port Harcourt.",
          },
        ]}
        steps={[
          { title: "Discovery", text: "Tell us about your Port Harcourt business and project goals." },
          { title: "Engineering", text: "We design, build, and share live preview links for review." },
          { title: "Go-Live", text: "We deploy to production with SEO setup and team training." },
        ]}
        whatsappMessage="Hi Sales Cowboy! I need web design or software development in Port Harcourt."
      />
    </>
  );
}
