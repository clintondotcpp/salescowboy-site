"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F4F3EB]/92 backdrop-blur-md border-b border-[#111111]/10 transition-all">
      <div className="container mx-auto px-4 max-w-7xl h-16 md:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/assets/salescowboy-logo.png"
            alt="Sales Cowboy Marketing Solutions"
            className="h-9 md:h-11 w-auto"
            width={175}
            height={120}
            priority
            unoptimized
          />
        </Link>

        {/* Supafast-style Pill Navigation */}
        <nav className="hidden md:flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
          <Link
            href="/ai/"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-[#111111] text-[#F5D01E] hover:bg-[#F5D01E] hover:text-[#111111] transition-colors"
          >
            AI Systems
          </Link>
          <Link
            href="/#work"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            Portfolio
          </Link>
          <Link
            href="/#pricing"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            FAQs
          </Link>
          <Link
            href="/blog/"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/shop/"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            Ebook Shop
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#F5D01E] text-[#111111] hover:bg-[#111111] hover:text-[#F5D01E] transition-colors shadow-[2px_2px_0px_#111111]"
          >
            Book a Call
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/#contact"
            className="px-3.5 py-1.5 rounded-full border border-[#111111] bg-[#F5D01E] text-[#111111] text-[11px] font-extrabold uppercase tracking-wider"
          >
            Book a Call
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full border border-[#111111] bg-white text-[#111111]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b-2 border-[#111111] bg-[#F4F3EB] px-4 pt-3 pb-5 space-y-2 text-xs font-extrabold uppercase tracking-wider">
          <Link
            href="/ai/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border-2 border-[#111111] bg-[#111111] text-[#F5D01E]"
          >
            AI Systems &amp; Live Demos
          </Link>
          <Link
            href="/#work"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border border-[#111111] bg-white text-[#111111]"
          >
            Portfolio
          </Link>
          <Link
            href="/#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border border-[#111111] bg-white text-[#111111]"
          >
            What We Do
          </Link>
          <Link
            href="/#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border border-[#111111] bg-white text-[#111111]"
          >
            Sprint Pricing
          </Link>
          <Link
            href="/blog/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border border-[#111111] bg-white text-[#111111]"
          >
            Blog &amp; Pricing Guides
          </Link>
          <Link
            href="/shop/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border border-[#111111] bg-white text-[#111111]"
          >
            Ebook Shop
          </Link>
          <Link
            href="/#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-4 rounded-xl border border-[#111111] bg-white text-[#111111]"
          >
            FAQs
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
