"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export interface EbookDetailData {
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
  highlights?: string;
  who_is_it_for?: string;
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

const DEFAULT_HIGHLIGHTS = [
  "Battle-tested Nigerian & international frameworks you can implement the same day",
  "Exact templates, scripts, and checklists used by Sales Cowboy Marketing Solutions",
  "Step-by-step architecture with zero fluff or recycled theory",
  "Instant lifetime PDF download right after Paystack confirmation",
];

const DEFAULT_WHO = [
  "Business owners and founders ready to scale revenue predictably",
  "Agencies, marketers, and sales teams looking for proven execution playbooks",
  "Operators who want clear systems without wasting months on trial and error",
];

export default function EbookDetailClient({ initialBook }: { initialBook: EbookDetailData }) {
  const [book, setBook] = useState<EbookDetailData>(initialBook);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const [verifying, setVerifying] = useState(false);
  const [verifiedOrder, setVerifiedOrder] = useState<VerifiedOrder | null>(null);
  const [verifyError, setVerifyError] = useState("");

  useEffect(() => {
    // Refresh live metadata/price/cover from D1 so edits in /dashboard appear instantly
    fetch(`/api/ebooks?slug=${encodeURIComponent(initialBook.slug)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && data.ebook) {
          setBook(data.ebook);
        }
      })
      .catch(() => {});

    // Handle Paystack redirect back (?reference=...)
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
  }, [initialBook.slug]);

  const highlightItems = (book.highlights || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const finalHighlights = highlightItems.length > 0 ? highlightItems : DEFAULT_HIGHLIGHTS;

  const whoItems = (book.who_is_it_for || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const finalWho = whoItems.length > 0 ? whoItems : DEFAULT_WHO;

  const discountPct =
    book.original_price_ngn > book.price_ngn
      ? Math.round(((book.original_price_ngn - book.price_ngn) / book.original_price_ngn) * 100)
      : 0;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/ebooks/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ebook_id: book.id,
          name: buyerName.trim(),
          email: buyerEmail.trim(),
          phone: buyerPhone.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.authorization_url) {
        window.location.href = data.authorization_url;
      } else {
        setCheckoutError(data.error || "Could not start Paystack checkout. Please retry.");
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

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Back Link */}
          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#111111] hover:bg-[#F5D01E] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Ebooks
          </Link>

          {/* POST-PAYMENT DOWNLOAD BANNER */}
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
                    Your Copy Is Ready, {verifiedOrder.customer_name}!
                  </h2>
                  <p className="text-sm text-[#D4D2C7]">
                    Order <strong>{verifiedOrder.reference}</strong> (₦
                    {verifiedOrder.amount_ngn.toLocaleString()}) verified.
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                  {verifiedOrder.has_file ? (
                    <a
                      href={verifiedOrder.download_url}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5D01E] text-[#111111] px-7 py-4 text-sm font-black uppercase tracking-wider hover:bg-white transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download Ebook PDF Now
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
                    Up to {verifiedOrder.remaining_downloads} downloads included.
                  </span>
                </div>
              </div>
            </div>
          )}

          {verifyError && (
            <div className="mb-10 rounded-2xl border-2 border-red-600 bg-red-50 p-5 text-sm font-bold text-red-800">
              {verifyError} - If debited, message us on WhatsApp (+234 810 493 3232) with your receipt.
            </div>
          )}

          {/* ABOVE-THE-FOLD SALES HERO + INLINE CHECKOUT */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: Sales Pitch & Cover */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#F5D01E] px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  {book.category}
                </span>
                {book.pages_count > 0 && (
                  <span className="inline-flex items-center rounded-full border-2 border-[#111111] bg-white px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                    {book.pages_count} Pages &bull; Digital PDF
                  </span>
                )}
                {discountPct > 0 && (
                  <span className="inline-flex items-center rounded-full bg-[#111111] text-[#F5D01E] px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                    Save {discountPct}% Today
                  </span>
                )}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[1.01] text-[#111111]">
                {book.title}
              </h1>

              {book.subtitle && (
                <p className="text-lg md:text-2xl font-bold text-[#B45309] leading-snug">
                  {book.subtitle}
                </p>
              )}

              <p className="text-base md:text-lg text-[#4A4943] leading-relaxed font-medium">
                {book.description}
              </p>

              {/* Visual Book Cover Showcase */}
              <div className="rounded-3xl border-2 border-[#111111] overflow-hidden shadow-[8px_8px_0px_#111111] bg-[#111111] text-[#F4F3EB]">
                {book.cover_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={book.cover_url}
                    alt={book.title}
                    className="w-full max-h-[420px] object-cover"
                  />
                ) : (
                  <div className="p-8 md:p-12 flex flex-col justify-between min-h-[280px] bg-gradient-to-br from-[#111111] to-[#23221D]">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F5D01E] text-[#111111] px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                        Sales Cowboy Edition
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#A8A69E]">
                        Instant PDF Download
                      </span>
                    </div>
                    <div className="my-8">
                      <div className="text-2xl md:text-4xl font-black uppercase text-white leading-tight">
                        {book.title}
                      </div>
                      {book.subtitle && (
                        <div className="text-sm md:text-base text-[#F5D01E] font-bold mt-2">
                          {book.subtitle}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/15 text-xs font-bold text-[#D4D2C7]">
                      <span>By Sales Cowboy Marketing Solutions</span>
                      <span>salescowboy.com.ng</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Sticky Direct Paystack Checkout Card */}
            <div id="checkout-box" className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-3xl border-2 border-[#111111] bg-white p-6 sm:p-8 shadow-[8px_8px_0px_#111111] space-y-5">
                <div className="flex items-baseline justify-between gap-3 pb-4 border-b-2 border-[#111111]/10">
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider text-[#787770]">
                      One-Time Price
                    </div>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="text-4xl font-black text-[#111111] tracking-tight">
                        ₦{Number(book.price_ngn).toLocaleString()}
                      </span>
                      {book.original_price_ngn > book.price_ngn && (
                        <span className="text-base font-bold text-[#787770] line-through">
                          ₦{Number(book.original_price_ngn).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5D01E] border border-[#111111] px-3 py-1 text-[11px] font-black uppercase">
                    <Zap className="w-3.5 h-3.5" />
                    Instant Access
                  </span>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label className="text-xs font-black uppercase block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border-2 border-[#111111] bg-[#F4F3EB]/60 px-3.5 py-2.5 text-sm font-medium focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-black uppercase block mb-1">
                      Email Address (For Receipt) *
                    </label>
                    <input
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border-2 border-[#111111] bg-[#F4F3EB]/60 px-3.5 py-2.5 text-sm font-medium focus:bg-white"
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
                      className="w-full rounded-xl border-2 border-[#111111] bg-[#F4F3EB]/60 px-3.5 py-2.5 text-sm font-medium focus:bg-white"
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
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-[#111111] text-[#F5D01E] py-4 px-6 text-sm font-black uppercase tracking-wider shadow-[4px_4px_0px_#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Sparkles className="w-4 h-4" />
                    {submitting
                      ? "Opening Paystack..."
                      : `Get Instant Access - ₦${Number(book.price_ngn).toLocaleString()}`}
                  </button>
                </form>

                <div className="pt-3 border-t-2 border-[#111111]/10 space-y-2 text-xs font-semibold text-[#4A4943]">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>Secured by Paystack (Card, Bank Transfer, USSD, OPay)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>PDF unlocks immediately on this page after payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>Direct WhatsApp support if you need help (+234 810 493 3232)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: WHAT YOU WILL LEARN */}
          <section className="mt-20 pt-16 border-t-2 border-[#111111]">
            <span className="inline-block rounded-full border-2 border-[#111111] bg-[#F5D01E] px-4 py-1 text-xs font-black uppercase tracking-wider mb-4">
              Inside This Playbook
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111111] mb-10">
              What You&apos;ll Learn &amp; Implement
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {finalHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border-2 border-[#111111] bg-white p-6 md:p-7 shadow-[5px_5px_0px_#111111] flex items-start gap-4"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#F5D01E] text-[#111111] font-black text-sm shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-base font-bold text-[#111111] leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: WHO THIS IS FOR + 3-STEP DELIVERY */}
          <section className="mt-16 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-3xl border-2 border-[#111111] bg-[#111111] text-[#F4F3EB] p-8 md:p-10 shadow-[8px_8px_0px_#F5D01E]">
              <span className="text-xs font-black uppercase tracking-widest text-[#F5D01E]">
                Built For Action-Takers
              </span>
              <h3 className="text-2xl md:text-4xl font-black uppercase text-white mt-2 mb-6">
                Who This Book Is For
              </h3>
              <ul className="space-y-4">
                {finalWho.map((w, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-[#F4F3EB]">
                    <span className="w-6 h-6 rounded-md bg-[#F5D01E] text-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" strokeWidth={3} />
                    </span>
                    <span className="font-medium leading-snug">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl border-2 border-[#111111] bg-white p-8 shadow-[6px_6px_0px_#111111] flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#B45309]">
                  Zero Waiting
                </span>
                <h3 className="text-2xl font-black uppercase text-[#111111] mt-1 mb-5">
                  How Instant Delivery Works
                </h3>
                <ol className="space-y-4 text-sm font-semibold text-[#4A4943]">
                  <li className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#111111] text-[#F5D01E] flex items-center justify-center font-black text-xs shrink-0">
                      1
                    </span>
                    <span>Enter your name &amp; email and pay securely via Paystack (card, bank transfer, or USSD).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#111111] text-[#F5D01E] flex items-center justify-center font-black text-xs shrink-0">
                      2
                    </span>
                    <span>Paystack redirects you straight back here in 2 seconds with verified payment status.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#111111] text-[#F5D01E] flex items-center justify-center font-black text-xs shrink-0">
                      3
                    </span>
                    <span>Click your private download button to save the PDF to your phone or laptop immediately.</span>
                  </li>
                </ol>
              </div>

              <a
                href="#checkout-box"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5D01E] border-2 border-[#111111] text-[#111111] py-3.5 text-xs font-black uppercase tracking-wider hover:bg-[#111111] hover:text-[#F5D01E] transition-colors"
              >
                Buy Now - ₦{Number(book.price_ngn).toLocaleString()}
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <WhatsAppButton
        message={`Hi Sales Cowboy! I'm viewing "${book.title}" on your shop and have a quick question.`}
      />
    </div>
  );
}

