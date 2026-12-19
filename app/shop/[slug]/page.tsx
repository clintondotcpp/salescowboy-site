import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EbookDetailClient, { type EbookDetailData } from "@/components/EbookDetailClient";

const SEEDED_EBOOKS: EbookDetailData[] = [
  {
    id: 1,
    slug: "whatsapp-ai-sales-playbook-nigeria",
    title: "The WhatsApp AI Sales & Follow-Up Playbook",
    subtitle: "How Nigerian Businesses Close Leads 24/7 Without Hiring Extra Staff",
    description:
      "Step-by-step blueprint for turning Meta ads and website traffic into instant WhatsApp conversations, automated 3-second AI replies, Paystack payment links, and compliant 0-60 day follow-up sequences.",
    price_ngn: 7500,
    original_price_ngn: 15000,
    cover_url: "",
    file_name: "",
    category: "AI & Automation",
    pages_count: 64,
    featured: 1,
    downloads_count: 0,
    highlights:
      "Build an automated 3-second WhatsApp AI sales concierge using Official Meta Cloud API & Gemini\nTurn Meta & Instagram ads directly into qualified WhatsApp conversations with zero missed leads\nSend instant Paystack payment links inside WhatsApp and verify orders automatically\nRun compliant 0-60 day follow-up sequences with 1-tap Stop buttons to keep your Meta rating Green",
    who_is_it_for:
      "Nigerian founders & agencies tired of losing paid leads to slow manual WhatsApp replies\nReal estate, hospitality, e-commerce & service businesses selling high-ticket offers\nSales teams who want 24/7 lead qualification and automated follow-ups without hiring more reps",
  },
  {
    id: 2,
    slug: "nigerian-local-seo-google-maps-blueprint",
    title: "Dominate Google Maps & Local SEO in Nigeria",
    subtitle: "Rank #1 in Lagos, Abuja, Port Harcourt & Owerri Without Burning Ad Spend",
    description:
      "The exact Google Business Profile optimization checklist, high-intent Nigerian keyword map, and weekly publishing system we use to generate inbound organic leads for Nigerian SMEs.",
    price_ngn: 5000,
    original_price_ngn: 10000,
    cover_url: "",
    file_name: "",
    category: "SEO & Organic Growth",
    pages_count: 48,
    featured: 0,
    downloads_count: 0,
    highlights:
      "Complete Google Business Profile optimization checklist for Lagos, Abuja, Port Harcourt & Owerri\nHigh-intent Nigerian commercial keyword map that captures buyers ready to pay today\nLocal landing page architecture and JSON-LD schema setup that outranks bigger competitors\nWeekly 30-minute review & GBP posting routine to lock in Top-3 Google Map Pack rankings",
    who_is_it_for:
      "Local Nigerian businesses tired of burning cash on ads with zero organic search traffic\nClinics, hotels, real estate firms, law/consulting practices, and agencies\nFounders who want a 24/7 inbound Google lead engine that compounds every month",
  },
  {
    id: 3,
    slug: "direct-booking-playbook-hotels-shortlets",
    title: "Zero-Commission Direct Bookings for Hotels & Shortlets",
    subtitle: "Stop Losing 20% to OTAs and Fill Mid-Week Rooms Automatically",
    description:
      "A practical operational guide for Nigerian hoteliers and shortlet hosts covering direct booking funnels, Paystack checkout setup, Google Hotel search visibility, and automated WhatsApp guest concierges.",
    price_ngn: 10000,
    original_price_ngn: 20000,
    cover_url: "",
    file_name: "",
    category: "Hospitality & Real Estate",
    pages_count: 72,
    featured: 0,
    downloads_count: 0,
    highlights:
      "Eliminate 15-20% Booking.com & Airbnb commissions with your own direct booking funnel\nAccept Nigerian debit cards, instant transfers & USSD via Paystack straight into your bank\nDeploy a 24/7 WhatsApp AI room concierge that quotes rates, shares photos & confirms dates\nFill empty mid-week rooms using Google Hotel Search, local maps SEO & automated guest remarketing",
    who_is_it_for:
      "Boutique hotel owners and general managers across Nigeria\nShortlet & serviced apartment operators managing 1 to 50+ units\nHospitality brands ready to own their guest database and stop paying middleman commissions",
  },
];

export function generateStaticParams() {
  return SEEDED_EBOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = SEEDED_EBOOKS.find((b) => b.slug === slug);
  if (!book) return { title: "Ebook Not Found" };
  return {
    title: `${book.title} | Sales Cowboy Ebook Shop`,
    description: book.description,
    alternates: { canonical: `/shop/${book.slug}/` },
    openGraph: {
      title: book.title,
      description: book.subtitle || book.description,
      url: `https://salescowboy.com.ng/shop/${book.slug}/`,
      type: "website",
    },
  };
}

export default async function EbookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = SEEDED_EBOOKS.find((b) => b.slug === slug);
  if (!book) notFound();

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: book.title,
    description: book.description,
    brand: { "@type": "Brand", name: "Sales Cowboy Marketing Solutions" },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: String(book.price_ngn),
      availability: "https://schema.org/InStock",
      url: `https://salescowboy.com.ng/shop/${book.slug}/`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <EbookDetailClient initialBook={book} />
    </>
  );
}

