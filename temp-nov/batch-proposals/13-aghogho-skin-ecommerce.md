# PRODUCT DEVELOPMENT PROPOSAL
**Project:** Aghogho Skin Web & Mobile E-Commerce Platform  
**Client:** Aghogho International Agencies  
**Target Delivery:** Cross-Platform Mobile E-Commerce App (Android & iOS via React Native / Expo) + High-Converting Web Storefront (Next.js) + Master Inventory & Order Admin Console  
**Prepared By:** Sales Cowboy Marketing Solutions  
**Date:** December 9, 2026  

---

## 1. PROJECT OBJECTIVE
To design, engineer, and launch a unified **Web + Mobile E-Commerce Platform** for **Aghogho Skin ("Glow For Melanin Skin")**, enabling **Aghogho International Agencies** to sell targeted melanin skincare routines directly to customers across Lagos, Abuja, Port Harcourt, nationwide, and the diaspora.

By combining an instant-access web storefront (ideal for Instagram and TikTok ad traffic) with a dedicated Android and iOS mobile app (ideal for repeat kit reorders and zero-cost refill push notifications), both channels stay synchronized through one inventory, order, and customer database.

---

## 2. FUNCTIONAL SYSTEM MODULES

### Module 1: Aghogho Skin Mobile App (Android & iOS via React Native / Expo)
* **Routine-First Melanin Skincare Storefront:**
  * Shop by skin concern (*Hyperpigmentation & Dark Spots, Acne & Oily Skin Control, Natural Shea & Black Soap, Invisible SPF 50, Brightening & Glow*).
  * Built-in **Starter Kit & Bundle Builder** showcasing Morning, Night, and Weekly routines to increase average order value.
* **Trust & Ingredient Transparency:**
  * Dedicated product cards displaying full ingredient lists, usage instructions, NAFDAC verification badges, and permission-based before/after customer proof.
* **Express Checkout & Order Tracking:**
  * Instant checkout via **Paystack** (Cards, Bank Transfer, USSD, and International/Diaspora Cards) with optional one-tap WhatsApp sales desk handoff.
  * Live order status updates (`Order Confirmed` -> `Packed` -> `Out for Delivery` -> `Delivered`).
* **Automated 30-Day Refill Push Notifications:**
  * Zero-cost Firebase push alerts reminding customers to restock cleansers, serums, and sunscreens before they run out.

### Module 2: High-Converting Web E-Commerce Storefront (Next.js)
* **Social Commerce Landing Experience:** Ultra-fast, mobile-responsive web store optimized for direct clicks from Instagram Reels, TikTok videos, and WhatsApp links without requiring an app download first.
* **Tiered Pricing & Upsell Prompts:** Automatic cart upsells pairing flagship kits (₦18,000 - ₦40,000+) with high-margin Natural Shea & Black Soap items (₦8,000 - ₦15,000).
* **Unified Customer Account:** One login works seamlessly across both the website and the mobile app.

### Module 3: Master Inventory, Order & Admin Web Console (Next.js)
* **Product, Kit & Stock Manager:** Add/edit single SKUs and bundled routine kits, manage prices, upload photos, and track real-time stock levels with automatic low-stock alerts.
* **Order Fulfillment & Delivery Desk:** Manage nationwide and diaspora orders, assign delivery riders/couriers, update tracking stages, and print branded packing slips/receipts.
* **Discounts, Coupons & Broadcast Hub:** Create flash sales, influencer promo codes, and send targeted push promotions to mobile app users.

---

## 3. TECHNICAL ARCHITECTURE & THIRD-PARTY RUNNING COSTS
* **Mobile App:** React Native (Expo) compiled for Android (Google Play) and iOS (Apple App Store).
* **Web Storefront & Admin:** Next.js 15 (React) with Tailwind CSS.
* **Backend API & Database:** Node.js (NestJS) + PostgreSQL hosted on Railway, paired with Cloudflare R2 for product media and Firebase Cloud Messaging for free push notifications.
* **Estimated Running Costs (Paid Directly by Client):** Railway Cloud/DB (~$10 - $20/mo), Cloudflare R2 (Free / ~$5/mo), Firebase Push ($0), Custom Domain (~₦15,000/yr), Paystack (1.5% capped local fee), and Google Play ($25 one-off) / Apple Developer ($99/yr).

---

## 4. COMMERCIAL INVESTMENT & PAYMENT SCHEDULE
* **Total Development Investment:** **₦850,000**
* **Project Delivery Timeline:** **4 to 5 Weeks**

### Milestone Payment Schedule
* **50% Mobilization Deposit (₦425,000):** Paid upon contract signing. Covers UI/UX design, brand-aligned storefront architecture, database setup, and core product/kit engine.
* **30% Functional Staging Milestone (₦255,000):** Paid upon live staging demonstration of the Web Storefront, Android/iOS Mobile App, Paystack checkout, WhatsApp order handoff, and Admin Console.
* **20% Production Handover & Store Launch (₦170,000):** Paid upon final testing, Google Play / Apple App Store build delivery, live web deployment, staff training, and 30-day post-launch warranty activation.
