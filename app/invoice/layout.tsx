import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Nigerian Invoice Generator (Naira ₦, VAT & PDF Download)",
  description:
    "Create and download professional Nigerian business invoices in Naira (₦), USD, GBP, or EUR for free. Instant PDF export, 7.5% Nigerian VAT toggle, bank details, and shareable client links.",
  keywords:
    "free invoice generator Nigeria, Nigerian invoice template Naira, VAT invoice generator Nigeria, online invoice maker Lagos, PDF invoice Nigeria",
  alternates: {
    canonical: "/invoice/",
  },
  openGraph: {
    title: "Free Nigerian Invoice Generator (Naira ₦ & VAT) | Sales Cowboy",
    description:
      "Generate clean, shareable Naira (₦) invoices with instant PDF download and Nigerian VAT support — 100% free.",
    url: "https://salescowboy.com.ng/invoice/",
    type: "website",
  },
};

export default function InvoiceLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Sales Cowboy Free Nigerian Invoice Generator",
    url: "https://salescowboy.com.ng/invoice/",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NGN",
    },
    provider: {
      "@type": "Organization",
      name: "Sales Cowboy Marketing Solutions",
      url: "https://salescowboy.com.ng",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </>
  );
}
