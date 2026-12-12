# PRODUCT DEVELOPMENT PROPOSAL
**Project:** Last-Mile Logistics & Hub Dispatch Platform (Phase 1 Lean Pilot Web MVP)  
**Target Delivery:** Mobile-Responsive Web Application & Field Staff PWA (Next.js + NestJS + PostgreSQL)  
**Prepared By:** Sales Cowboy Marketing Solutions  
**Date:** December 12, 2026  

---

## 1. PROJECT OBJECTIVE & LEAN PILOT STRATEGY
To engineer and launch a fast, battle-tested **Web Application & Mobile-Responsive PWA** for hub-and-spoke last-mile delivery operations. Launching as a Web/PWA first eliminates Apple App Store and Google Play delays, cuts upfront capital requirements, and lets Strollers, City Rockers, and Location Coordinators operate smoothly from any smartphone browser while validating unit economics in the field.

---

## 2. PHASE 1 LEAN PILOT SCOPE (INCLUDED)

### Module 1: 5-Role Access Control (RBAC) & Multi-Hub Setup
* **Customer:** Self-registration (Email/Phone + OTP), single/bulk booking, live order tracking.
* **Stroller (Footman):** Invite/admin-approved signup; locked to 1 Hub and 1 neighborhood route; handles items up to 3kg.
* **City Rocker (Rider):** Invite/admin-approved signup; locked to 1 Hub and 1 zone; handles inter-hub transfers and heavy shipments (> 3kg).
* **Location Coordinator:** Manages 1 Hub (3-5 Strollers + 1 City Rocker), inbound scanning, dispatch handovers, and end-of-day return reconciliation.
* **Super Admin:** Full oversight across 10-20 hubs, pricing overrides, 30-day route-lock overrides (with mandatory reason log), promotion badges, and payout approvals.

### Module 2: Customer Booking & Automated 3-Rule Pricing Engine
* **Inputs:** Nature of shipment, Declared Value (₦), Pickup Hub/Zone + address, Drop-off Zone(s) + recipient details, Quantity (>= 1), Weight Category (Up to 3kg or Above 3kg with exact kg input).
* **Strict Real-Time Pricing Order:**
  * **Rule A (Bulk vs. Single):** Quantity >= 10 from one pickup = flat **₦2,250/item**; Quantity < 10 = zone rate (**₦3,000** Mainland / **₦4,500** Mid-Tier / **₦7,500** Outskirts).
  * **Rule B (Heavy Weight Routing):** Weight > 3kg auto-flags `REQUIRES_CITY_ROCKER = TRUE` (blocks Stroller assignment) and adds **+₦500/kg** above 3kg.
  * **Rule C (GIT Insurance):** Declared Value > ₦50,000 adds **1.5%** Goods-in-Transit surcharge.
* **Checkout:** Integrated **Paystack** payment with automated waybill generation.

### Module 3: Field Staff PWA Dashboard (Strollers & City Rockers)
* **Live Shipment Counters:** *Received*, *Delivered* (4-digit Recipient OTP or Photo Proof), *Returned* (must scan back to Coordinator), *Missing* (auto-flagged after 48 hours without update), and *Kept to be Delivered* (next-day rollover triggering automated recipient SMS).
* **30-Day Route Lock:** Assigns `route_locked_until = CURRENT_DATE + 30 DAYS`; disables Coordinator edits until expiry unless Super Admin logs an override reason.
* **Custody-Gated Earnings Wallet:** Separates *Payment In Process* (held while Returned/Kept items remain unverified) from *Payment Due* (cleared after Coordinator reconciliation).
* **Performance Recognition:** Displays Promotion Badges (*Rookie, Bronze, Silver, Gold*) and management recommendation banners.

### Module 4: Location Coordinator Hub Console & Public Waybill Tracker
* **Dispatch & Custody Handshake:** Inbound scan -> weight-enforced assignment -> **4-digit Hub PIN / QR code** physical handover confirmation -> End-of-Day physical return verification unlocking staff payouts.
* **Public Live Tracking Page:** Accessible via Waybill Number without login (*Order Placed* -> *At Hub* -> *Out for Delivery* with Stroller/Rocker name & masked phone -> *Delivered*).

---

## 3. OPTIONAL PHASE 2 EXPANSION (DEFERRED TO KEEP PILOT LEAN)
Once Phase 1 proves live hub traction, the modular backend seamlessly supports Phase 2 add-ons (**₦350,000 - ₦400,000**):
* **"Shop & Ship" Affiliate Marketplace** (partner merchant storefront + Paystack split payments + auto-linked waybills).
* **Zone-Targeted Ad Banner Manager** (728x90 / 320x50 / 300x250 slots with per-zone CTR analytics).

---

## 4. TECHNICAL ARCHITECTURE & RUNNING COSTS
* **Stack:** Next.js 15 (PWA) + Tailwind CSS + Node.js (NestJS) + PostgreSQL on Railway + Paystack + Termii SMS/WhatsApp OTP + Cost-Controlled Mapping (OpenStreetMap & Lagos Zones, upgradable to Google Places API).
* **Third-Party Costs (Paid Directly by Client):** Railway Cloud/DB (~$15 - $20/mo), Termii SMS OTP (~₦5/SMS), Custom Domain (~₦15,000/yr), and standard 1.5% capped Paystack processing fees. Zero Apple/Google store fees during Phase 1.

---

## 5. COMMERCIAL INVESTMENT & PAYMENT SCHEDULE
* **Total Development Investment (Phase 1 Lean Pilot Web MVP):** **₦750,000**
* **Project Delivery Timeline:** **3 to 4 Weeks**

### Milestone Payment Schedule
* **60% Mobilization Deposit (₦450,000):** Paid upon agreement signing. Covers UI/UX setup, 5-role RBAC database architecture, multi-hub setup, and automated 3-rule pricing engine.
* **40% Final Handover & Go-Live (₦300,000):** Paid upon live staging demo of customer booking, Paystack checkout, Coordinator PIN/QR handshake, Field Staff PWA, custody-gated wallet, public tracker, and production launch.
