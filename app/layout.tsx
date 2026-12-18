/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { Providers } from "./providers";
import "@/index.css";
import PageViewTracker from "@/components/PageViewTracker";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://salescowboy.com.ng"),
  title: {
    default: "Sales Cowboy Marketing Solutions | Web, Mobile App Development, SEO & Ads in Nigeria",
    template: "%s | Sales Cowboy Marketing Solutions",
  },
  description: "Full-service digital marketing and software engineering agency in Nigeria. Custom web & mobile apps, SEO dominance, social media management, and high-ROI Facebook & Google Ads across Lagos, Abuja, Port Harcourt & Owerri.",
  keywords: "digital marketing Nigeria, web development Nigeria, mobile app development Nigeria, SEO agency Nigeria, Facebook Ads Nigeria, Google Ads Nigeria, marketing agency Lagos, web design Abuja, Sales Cowboy Marketing Solutions",
  authors: [{ name: "Sales Cowboy Marketing Solutions" }],
  verification: {
    google: "5iMcsN1_wh1-CzLTEkZniLKI01V0_s1ns6lv1heczB0",
  },
  openGraph: {
    title: "Sales Cowboy Marketing Solutions | Web, Mobile Apps, SEO & Ads That Convert",
    description: "Custom web & mobile app development, SEO, social media management, and high-ROI ad campaigns for Nigerian businesses.",
    type: "website",
    locale: "en_NG",
    siteName: "Sales Cowboy Marketing Solutions",
    url: "https://salescowboy.com.ng",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sales Cowboy Marketing Solutions",
    description: "Bold digital marketing strategies for Nigerian businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Rye&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <link rel="sitemap" href="/sitemap.xml" />
        <meta name="geo.position" content="6.5244;3.3792" />
        <meta name="ICBM" content="6.5244, 3.3792" />
        <meta name="geo.placename" content="Nigeria" />
        <meta name="geo.region" content="NG" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Sales Cowboy Marketing Solutions",
              "legalName": "Sales Cowboy Marketing Solutions",
              "image": "https://salescowboy.com.ng/assets/salescowboy-logo.png",
              "description": "Bold digital marketing strategies for Nigerian businesses. Expert web development, SEO, and high-ROI ad campaigns.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Red Brick House, Peace Land Estate, Ogombo, Ajah",
                "addressLocality": "Lagos",
                "addressRegion": "Lagos State",
                "addressCountry": "NG"
              },
              "areaServed": [
                {
                  "@type": "City",
                  "name": "Lagos",
                  "addressCountry": "NG",
                },
                {
                  "@type": "City",
                  "name": "Abuja",
                  "addressCountry": "NG",
                },
                {
                  "@type": "City",
                  "name": "Port Harcourt",
                  "addressCountry": "NG",
                },
                {
                  "@type": "City",
                  "name": "Owerri",
                  "addressCountry": "NG",
                },
                {
                  "@type": "Country",
                  "name": "Nigeria",
                  "addressCountry": "NG",
                },
              ],
              "url": "https://salescowboy.com.ng",
              "telephone": "+2348104933232",
              "email": "hello@salescowboy.com.ng",
              "sameAs": [
                "https://www.facebook.com/share/14bB9mYQd5p/",
                "https://www.instagram.com/salescowboymarketing",
              ],
              "priceRange": "₦50,000 - ₦3,500,000",
              "serviceType": ["Web Development", "Mobile App Development", "Lead-to-WhatsApp AI Automation", "CRM Systems", "SEO & Local Search", "Meta & Google Paid Ads", "Hospitality Direct Booking Systems"],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Sales Cowboy Marketing Solutions",
              "legalName": "Sales Cowboy Marketing Solutions",
              "url": "https://salescowboy.com.ng",
              "logo": "https://salescowboy.com.ng/assets/salescowboy-logo.png",
              "description": "Digital marketing agency in Nigeria offering web development, SEO, and ad services.",
              "foundingDate": "2023",
              "foundingLocation": "Nigeria",
              "sameAs": [
                "https://www.facebook.com/share/14bB9mYQd5p/",
                "https://www.instagram.com/salescowboymarketing",
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Customer Service",
                "areaServed": "NG",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Sales Cowboy Marketing Solutions",
              "url": "https://salescowboy.com.ng",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://salescowboy.com.ng/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-L06M0D0Q07"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-L06M0D0Q07');`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '362932362737714');`,
          }}
        />
      </head>
      <body className={inter.variable}>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=362932362737714&ev=PageView&noscript=1"
            alt="Facebook pixel"
          />
        </noscript>
        <Providers>
          <Suspense fallback={null}>
            <PageViewTracker />
          </Suspense>
          {children}
        </Providers>
      </body>
    </html>
  );
}
