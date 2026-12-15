"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, MessageCircle, Phone, MapPin } from "lucide-react";

const coreLinks = [
  { href: "/software-development/", label: "Custom Web & Mobile Apps" },
  { href: "/ecommerce/", label: "E-Commerce Online Stores" },
  { href: "/crm-ai-automation/", label: "Lead-to-WhatsApp AI & CRM" },
  { href: "/hospitality/", label: "Hospitality Direct Booking & AI" },
  { href: "/real-estate/", label: "Real Estate & PropTech Portals" },
  { href: "/seo/", label: "SEO & Local Search Dominance" },
  { href: "/advertising/", label: "Meta & Google Paid Ad Funnels" },
  { href: "/social-media-management/", label: "Social Media Management" },
];

const resourceLinks = [
  { href: "/blog/", label: "Blog & Nigerian Pricing Guides" },
  { href: "/invoice/", label: "Free Nigerian Invoice Generator" },
  { href: "/solutions/real-estate-proptech-apps/", label: "Real Estate & PropTech Apps" },
  { href: "/solutions/logistics-dispatch-software/", label: "Logistics & Dispatch Software" },
  { href: "/solutions/school-erp-cbt-software/", label: "School ERP & CBT Platforms" },
  { href: "/solutions/ecommerce-mobile-apps-nigeria/", label: "E-Commerce Mobile Apps" },
  { href: "/web-development-lagos/", label: "Web Development Lagos" },
  { href: "/digital-marketing-agency-abuja/", label: "Digital Marketing Abuja" },
  { href: "/web-design-port-harcourt/", label: "Web Design Port Harcourt" },
  { href: "/web-design-owerri/", label: "Web Design Owerri" },
];

const socials = [
  { href: "https://wa.me/2348104933232", label: "WhatsApp", Icon: MessageCircle },
  { href: "https://www.facebook.com/share/14bB9mYQd5p/", label: "Facebook", Icon: Facebook },
  { href: "https://www.instagram.com/salescowboymarketing", label: "Instagram", Icon: Instagram },
];

const Footer = () => (
  <footer className="bg-[#111111] text-white pt-16 pb-10 border-t-2 border-[#111111] overflow-hidden">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
        {/* Brand Column */}
        <div className="lg:col-span-5 space-y-5">
          <Link href="/" className="inline-block bg-white px-3 py-1.5 rounded-lg">
            <Image
              src="/assets/salescowboy-logo.png"
              alt="Sales Cowboy Marketing Solutions"
              className="h-9 w-auto"
              width={175}
              height={120}
              unoptimized
            />
          </Link>
          <p className="text-sm font-bold uppercase tracking-wide text-white/90 max-w-sm">
            Digital systems, web &amp; mobile apps, and growth funnels for ambitious Nigerian businesses.
          </p>
          <div className="space-y-2 text-xs text-white/65">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F5D01E] shrink-0" />
              <span>Serving Lagos, Abuja, Port Harcourt, Owerri &amp; Diaspora.</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F5D01E] shrink-0" />
              <a href="tel:+2348104933232" className="hover:text-[#F5D01E] transition-colors">
                +234 810 493 3232
              </a>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/25 bg-white/5 flex items-center justify-center text-white hover:bg-[#F5D01E] hover:text-[#111111] hover:border-[#F5D01E] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Core Pillars */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-xs uppercase font-black tracking-widest text-[#F5D01E]">
            Core Capabilities
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm text-white/75">
            {coreLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-[#F5D01E] transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions, Cities & Guides */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs uppercase font-black tracking-widest text-[#F5D01E]">
            Solutions &amp; Guides
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm text-white/75">
            {resourceLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-[#F5D01E] transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
        <div>
          &copy; {new Date().getFullYear()} Sales Cowboy Marketing Solutions. All rights reserved.
        </div>
        <div className="flex gap-6">
          <Link href="/privacy-policy/" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms/" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>

      {/* Supafast-style Giant Brand Watermark */}
      <div className="mt-10 select-none pointer-events-none text-center overflow-hidden">
        <div className="text-[12vw] lg:text-[130px] font-black uppercase tracking-tighter leading-none text-white/[0.06] whitespace-nowrap">
          SALES COWBOY
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
