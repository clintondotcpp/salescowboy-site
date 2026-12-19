"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  BookOpen,
  CheckCircle2,
  Download,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

interface Ebook {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price_ngn: number;
  original_price_ngn: number;
  cover_url: string;
  file_name: string;
  category: string;
  pages_count: number;
  featured: number;
  downloads_count: number;
}

interface VerifiedOrder {
  reference: string;
  ebook_title: string;
  customer_name: string;
  customer_email: string;
  amount_ngn: number;
  has_file: boolean;
  download_url: string;
  remaining_downloads: number;
}

const FALLBACK_EBOOKS: Ebook[] = [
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
  },
];

export default function EbookShopClient() {
  const [ebooks, setEbooks] = useState<Ebook[]>(FALLBACK_EBOOKS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [checkoutBook, setCheckoutBook] = useState<Ebook | null>(null);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  // Post-Paystack verification state
  const [verifying, setVerifying] = useState(false);
  const [verifiedOrder, setVerifiedOrder] = useState<VerifiedOrder | null>(null);
  const [verifyError, setVerifyError] = useState("");

  useEffect(() => {
    fetch("/api/ebooks")
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.ebooks) && data.ebooks.length > 0) {
          setEbooks(data.ebooks);
        }
      })
      .catch(() => {});

    // Check if returning from Paystack checkout (?reference=...)
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("reference") || params.get("trxref");
    if (ref) {
      setVerifying(true);
      fetch(`/api/ebooks/verify?reference=${encodeURIComponent(ref)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data?.success && data.order) {
            setVerifiedOrder(data.order);
          } else {
            setVerifyError(data?.error || "Could not verify payment reference yet.");
          }
        })
        .catch(() => setVerifyError("Network error verifying payment. Refresh to retry."))
        .finally(() => setVerifying(false));
    }
  }, []);

  const categories = ["All", ...Array.from(new Set(ebooks.map((b) => b.category || "Guides")))];
  const filtered =
    selectedCategory === "All"
      ? ebooks
      : ebooks.filter((b) => (b.category || "Guides") === selectedCategory);

  const handlePaystackCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutBook) return;
    setCheckoutError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/ebooks/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ebook_id: checkoutBook.id,
          name: buyerName.trim(),
          email: buyerEmail.trim(),
          phone: buyerPhone.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.authorization_url) {
        window.location.href = data.authorization_url;
      } else {
        setCheckoutError(data.error || "Could not start Paystack checkout. Please try again.");
      }
    } catch {
      setCheckoutError("Network error connecting to Paystack. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F3EB] text-[#111111] antialiased selection:bg-[#F5D01E] selection:text-[#111111]">
      <Header />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* POST-PAYMENT VERIFICATION BANNER */}
          {verifying && (
            <div className="mb-10 rounded-3xl border-2 border-[#111111] bg-[#F5D01E] p-6 text-center font-black uppercase tracking-wider shadow-[6px_6px_0px_#111111]">
              Verifying your Paystack payment and unlocking your PDF download...
            </div>
          )}

          {verifiedOrder && (
            <div className="mb-12 rounded-3xl border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] p-8 shadow-[8px_8px_0px_#F5D01E]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F5D01E] text-[#111111] px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    Payment Confirmed
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase text-white">
                    Thank You, {verifiedOrder.customer_name}!
                  </h2>
                  <p className="text-sm text-[#D4D2C7]">
                    Order <strong>{verifiedOrder.reference}</strong> for{" "}
                    <strong className="text-[#F5D01E]">{verifiedOrder.ebook_title}</strong> (₦
                    {verifiedOrder.amount_ngn.toLocaleString()}) is verified.
                  </p>
                </div>

                <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                  {verifiedOrder.has_file ? (
                    <a
                      href={verifiedOrder.download_url}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5D01E] text-[#111111] px-7 py-4 text-sm font-black uppercase tracking-wider hover:bg-white transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download Your Ebook PDF
                    </a>
                  ) : (
                    <a
                      href={`https://wa.me/2348104933232?text=${encodeURIComponent(
                        `Hi Sales Cowboy! I just paid for "${verifiedOrder.ebook_title}" (Ref: ${verifiedOrder.reference}). Please send my PDF.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5D01E] text-[#111111] px-7 py-4 text-sm font-black uppercase tracking-wider hover:bg-white transition-colors"
                    >
                      Claim Your Copy on WhatsApp
                    </a>
                  )}
                  <span className="text-xs text-[#A8A69E]">
                    Up to {verifiedOrder.remaining_downloads} downloads included with your receipt.
                  </span>
                </div>
              </div>
            </div>
          )}

          {verifyError && (
            <div className="mb-10 rounded-2xl border-2 border-red-600 bg-red-50 p-5 text-sm font-bold text-red-800">
              {verifyError} — If you were debited, WhatsApp us at +234 810 493 3232 with your Paystack receipt for instant delivery.
            </div>
          )}

          {/* HERO */}
          <div className="max-w-4xl mb-14 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111]">
              <ShoppingBag className="w-3.5 h-3.5" />
              Sales Cowboy Digital Store
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[1.02] text-[#111111]">
              Practical Playbooks &amp;{" "}
              <span className="inline-block bg-[#F5D01E] border-2 border-[#111111] rounded-xl px-2.5 py-0.5">
                Ebooks
              </span>{" "}
              For Growth
            </h1>
            <p className="text-base md:text-xl text-[#4A4943] leading-relaxed font-medium max-w-2xl">
              No fluff, no recycled theory. Battle-tested Nigerian &amp; global growth playbooks on WhatsApp AI automation, SEO, and direct booking systems - instant PDF download right after Paystack checkout.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-black uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-white px-3.5 py-1.5">
                <Lock className="w-3.5 h-3.5 text-[#B45309]" />
                Secured by Paystack (Cards, Transfer, USSD)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-white px-3.5 py-1.5">
                <Download className="w-3.5 h-3.5 text-[#B45309]" />
                Instant PDF Download
              </span>
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider border-2 border-[#111111] transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#111111] text-[#F5D01E] shadow-[3px_3px_0px_#F5D01E]"
                    : "bg-white text-[#111111] hover:bg-[#F5D01E]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* EBOOK CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((book) => (
              <article
                key={book.id}
                className={`rounded-3xl border-2 border-[#111111] overflow-hidden flex flex-col justify-between transition-all ${
                  book.featured
                    ? "bg-[#111111] text-[#F4F3EB] shadow-[8px_8px_0px_#F5D01E]"
                    : "bg-white text-[#111111] shadow-[6px_6px_0px_#111111]"
                }`}
              >
                <div>
                  {/* Cover Area */}
                  <div
                    className={`h-52 relative flex flex-col justify-between p-6 border-b-2 border-[#111111] ${
                      book.featured ? "bg-[#F5D01E] text-[#111111]" : "bg-[#111111] text-[#F4F3EB]"
                    }`}
                  >
                    {book.cover_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={book.cover_url}
                        alt={book.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                              book.featured
                                ? "bg-[#111111] text-[#F5D01E] border-[#111111]"
                                : "bg-[#F5D01E] text-[#111111] border-[#F5D01E]"
                            }`}
                          >
                            {book.category}
                          </span>
                          <BookOpen className="w-5 h-5 opacity-80" />
                        </div>
                        <div>
                          <div className="text-[11px] font-black uppercase tracking-widest opacity-70 mb-1">
                            Sales Cowboy Playbook
                          </div>
                          <div className="text-xl font-black uppercase leading-tight line-clamp-2">
                            {book.title}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className={book.featured ? "text-[#F5D01E]" : "text-[#B45309]"}>
                        {book.category}
                      </span>
                      {book.pages_count > 0 && (
                        <span className={book.featured ? "text-[#A8A69E]" : "text-[#787770]"}>
                          {book.pages_count} Pages &bull; PDF
                        </span>
                      )}
                    </div>

                    <h2 className="text-xl font-black leading-snug tracking-tight">
                      <Link href={`/shop/${book.slug}/`} className="hover:underline">
                        {book.title}
                      </Link>
                    </h2>

                    {book.subtitle && (
                      <p
                        className={`text-xs font-bold ${
                          book.featured ? "text-[#F5D01E]" : "text-[#4A4943]"
                        }`}
                      >
                        {book.subtitle}
                      </p>
                    )}

                    <p
                      className={`text-sm leading-relaxed ${
                        book.featured ? "text-[#D4D2C7]" : "text-[#4A4943]"
                      }`}
                    >
                      {book.description}
                    </p>
                  </div>
                </div>

                {/* Price & Buy Button */}
                <div
                  className={`p-6 pt-4 border-t-2 ${
                    book.featured ? "border-white/15" : "border-[#111111]/10"
                  }`}
                >
                  <div className="flex items-baseline gap-2.5 mb-4">
                    <span
                      className={`text-3xl font-black tracking-tight ${
                        book.featured ? "text-[#F5D01E]" : "text-[#111111]"
                      }`}
                    >
                      ₦{Number(book.price_ngn).toLocaleString()}
                    </span>
                    {book.original_price_ngn > book.price_ngn && (
                      <span className="text-sm font-bold line-through opacity-50">
                        ₦{Number(book.original_price_ngn).toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <Link
                      href={`/shop/${book.slug}/`}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full border-2 py-3.5 px-5 text-xs sm:text-sm font-black uppercase tracking-wider transition-colors ${
                        book.featured
                          ? "bg-[#F5D01E] border-[#F5D01E] text-[#111111] hover:bg-white hover:border-white"
                          : "bg-[#111111] border-[#111111] text-[#F4F3EB] hover:bg-[#F5D01E] hover:text-[#111111]"
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      View Details &amp; Buy
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckoutError("");
                        setCheckoutBook(book);
                      }}
                      className={`w-full py-2 text-xs font-black uppercase tracking-wider cursor-pointer transition-colors ${
                        book.featured
                          ? "text-[#F5D01E] hover:text-white"
                          : "text-[#4A4943] hover:text-[#111111]"
                      }`}
                    >
                      Quick Checkout (Paystack) &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* PAYSTACK CHECKOUT MODAL */}
      {checkoutBook && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl border-2 border-[#111111] bg-[#F4F3EB] p-6 sm:p-8 shadow-[8px_8px_0px_#F5D01E] relative">
            <button
              type="button"
              onClick={() => setCheckoutBook(null)}
              className="absolute top-4 right-4 p-2 rounded-full border-2 border-[#111111] bg-white hover:bg-[#F5D01E] cursor-pointer"
              aria-label="Close checkout"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F5D01E] border border-[#111111] px-3 py-1 text-[11px] font-black uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Paystack Instant Checkout
            </div>

            <h3 className="text-xl font-black uppercase text-[#111111] pr-8">
              {checkoutBook.title}
            </h3>
            <div className="text-2xl font-black text-[#B45309] mt-1 mb-5">
              ₦{Number(checkoutBook.price_ngn).toLocaleString()}
            </div>

            <form onSubmit={handlePaystackCheckout} className="space-y-4">
              <div>
                <label className="text-xs font-black uppercase block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g. Chinedu Okafor"
                  className="w-full rounded-xl border-2 border-[#111111] bg-white px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border-2 border-[#111111] bg-white px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase block mb-1">
                  WhatsApp Phone Number
                </label>
                <input
                  type="tel"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="+234 80..."
                  className="w-full rounded-xl border-2 border-[#111111] bg-white px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              {checkoutError && (
                <div className="rounded-xl border border-red-500 bg-red-50 p-3 text-xs font-bold text-red-700">
                  {checkoutError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full border-2 border-[#111111] bg-[#111111] text-[#F5D01E] py-4 text-sm font-black uppercase tracking-wider hover:bg-[#F5D01E] hover:text-[#111111] transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? "Redirecting to Paystack..."
                  : `Pay ₦${Number(checkoutBook.price_ngn).toLocaleString()} with Paystack`}
              </button>
              <p className="text-[11px] text-center text-[#787770] font-semibold">
                Pay securely with Nigerian debit card, bank transfer, USSD, or OPay. Your PDF unlocks immediately.
              </p>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppButton message="Hi Sales Cowboy! I have a question about one of your ebooks in the shop." />
    </div>
  );
}

