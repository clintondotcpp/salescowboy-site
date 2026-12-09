import os
import sys
import subprocess
import shutil
import base64
import re
import fitz

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
WORKSPACE_DIR = r"c:\Users\nnamd\Desktop\salescowboy-site"
PROPOSALS_DIR = os.path.join(WORKSPACE_DIR, "temp-nov", "batch-proposals")
LOGO_PATH = os.path.join(WORKSPACE_DIR, "public", "assets", "salescowboy-logo.png")

with open(LOGO_PATH, "rb") as f:
    logo_base64 = base64.b64encode(f.read()).decode("utf-8")
logo_data_uri = f"data:image/png;base64,{logo_base64}"

HTML_FILENAME = "13-aghogho-skin-ecommerce-web-mobile-slide-deck.html"
PDF_FILENAME = "Aghogho-Skin-Web-Mobile-Ecommerce-App-Proposal.pdf"

html_out_path = os.path.join(PROPOSALS_DIR, HTML_FILENAME)
pdf_out_path = os.path.join(PROPOSALS_DIR, PDF_FILENAME)
public_pdf_path = os.path.join(WORKSPACE_DIR, "public", PDF_FILENAME)
out_pdf_path = os.path.join(WORKSPACE_DIR, "out", PDF_FILENAME)

html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aghogho Skin Web &amp; Mobile E-Commerce Platform Proposal - Sales Cowboy Marketing Solutions</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page {{
      size: 338.67mm 190.5mm;
      margin: 0;
    }}

    :root {{
      --navy: #0F172A;
      --navy-light: #1E293B;
      --accent: #D97706;
      --accent-dark: #B45309;
      --accent-light: #FEF3C7;
      --accent-bg: #FFFBEB;
      --pearl: #F8FAFC;
      --white: #FFFFFF;
      --slate: #1E293B;
      --muted: #64748B;
      --border: #E2E8F0;
    }}

    * {{
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }}

    body {{
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #090D16;
      color: var(--slate);
      -webkit-font-smoothing: antialiased;
      padding: 24px 0;
    }}

    .toolbar {{
      width: 338.67mm;
      margin: 0 auto 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #1E293B;
      padding: 12px 20px;
      border-radius: 8px;
      border: 1px solid #334155;
      color: #F8FAFC;
    }}

    .toolbar-title {{
      font-size: 14px;
      font-weight: 700;
    }}

    .toolbar-actions {{
      display: flex;
      gap: 10px;
    }}

    .btn {{
      background: #0F172A;
      color: #F8FAFC;
      border: 1px solid #475569;
      padding: 7px 15px;
      font-size: 12px;
      font-weight: 600;
      border-radius: 5px;
      cursor: pointer;
      text-decoration: none;
    }}

    .btn-accent {{
      background: var(--accent);
      border-color: var(--accent-dark);
      color: #FFFFFF;
    }}

    .slide {{
      width: 338.67mm;
      height: 190.5mm;
      margin: 0 auto 24px;
      background: var(--pearl);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
      page-break-after: always;
      break-after: page;
    }}

    .slide:last-of-type {{
      page-break-after: auto;
      break-after: auto;
    }}

    /* Cover Slide */
    .slide-cover {{
      background: linear-gradient(135deg, #090E1A 0%, #0F172A 60%, #1E293B 100%);
      color: #FFFFFF;
      padding: 18mm 22mm;
    }}

    .cover-top {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(217, 119, 6, 0.35);
      padding-bottom: 6mm;
    }}

    .cover-brand {{
      display: flex;
      align-items: center;
      gap: 14px;
    }}

    .cover-brand img {{
      height: 50px;
      background: #FFFFFF;
      padding: 5px 8px;
      border-radius: 6px;
    }}

    .cover-brand-name {{
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.5px;
      color: #FFFFFF;
      text-transform: uppercase;
    }}

    .cover-tag {{
      background: rgba(217, 119, 6, 0.15);
      border: 1px solid var(--accent);
      color: #FCD34D;
      padding: 5px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }}

    .cover-center {{
      margin-top: 10mm;
    }}

    .cover-category {{
      font-size: 13px;
      font-weight: 800;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }}

    .cover-title {{
      font-size: 38px;
      font-weight: 900;
      line-height: 1.15;
      color: #FFFFFF;
      margin-bottom: 14px;
      max-width: 920px;
    }}

    .cover-subtitle {{
      font-size: 18px;
      color: #CBD5E1;
      font-weight: 400;
      max-width: 840px;
      line-height: 1.45;
    }}

    .cover-footer {{
      border-top: 1px solid rgba(255,255,255,0.12);
      padding-top: 6mm;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }}

    .cover-meta-label {{
      font-size: 10.5px;
      text-transform: uppercase;
      color: #94A3B8;
      font-weight: 700;
      letter-spacing: 0.8px;
      margin-bottom: 3px;
    }}

    .cover-meta-val {{
      font-size: 14px;
      font-weight: 700;
      color: #FFFFFF;
    }}

    /* Standard Slide Header */
    .slide-header {{
      padding: 10mm 18mm 4mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 2px solid var(--border);
    }}

    .header-left {{
      display: flex;
      flex-direction: column;
    }}

    .slide-num {{
      font-size: 11px;
      font-weight: 800;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 3px;
    }}

    .slide-title {{
      font-size: 26px;
      font-weight: 800;
      color: var(--navy);
      letter-spacing: -0.5px;
    }}

    .header-right {{
      display: flex;
      align-items: center;
      gap: 12px;
    }}

    .header-right img {{
      height: 30px;
    }}

    /* Slide Body */
    .slide-body {{
      padding: 8mm 18mm 6mm;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }}

    /* Slide Footer */
    .slide-footer {{
      padding: 3mm 18mm 6mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--border);
      font-size: 10.5px;
      color: var(--muted);
      font-weight: 500;
    }}

    /* Card Layouts */
    .grid-2 {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px;
    }}

    .grid-3 {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }}

    .grid-4 {{
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
    }}

    .card {{
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 20px 22px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04);
    }}

    .card-accent {{
      border-top: 4px solid var(--accent);
    }}

    .card-navy {{
      border-top: 4px solid var(--navy);
    }}

    .card-title {{
      font-size: 17px;
      font-weight: 700;
      color: var(--navy);
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }}

    .card-desc {{
      font-size: 13.5px;
      color: #334155;
      line-height: 1.55;
    }}

    .bullet-list {{
      list-style: none;
      margin-top: 8px;
    }}

    .bullet-list li {{
      position: relative;
      padding-left: 18px;
      font-size: 13.5px;
      color: #334155;
      line-height: 1.5;
      margin-bottom: 7px;
    }}

    .bullet-list li::before {{
      content: "\\2022";
      color: var(--accent);
      font-size: 20px;
      position: absolute;
      left: 0;
      top: -2px;
    }}

    /* Process Flow */
    .flow-row {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 8px;
    }}

    .flow-step {{
      flex: 1;
      background: var(--white);
      border: 1px solid var(--border);
      border-top: 4px solid var(--accent);
      border-radius: 8px;
      padding: 18px;
      text-align: center;
    }}

    .flow-step-num {{
      font-size: 11px;
      font-weight: 800;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 4px;
    }}

    .flow-step-title {{
      font-size: 15.5px;
      font-weight: 700;
      color: var(--navy);
      margin-bottom: 6px;
    }}

    .flow-step-desc {{
      font-size: 12.5px;
      color: #475569;
      line-height: 1.4;
    }}

    .flow-arrow {{
      font-size: 22px;
      color: var(--accent);
      font-weight: 800;
    }}

    /* Airy Table */
    .scanty-table {{
      width: 100%;
      border-collapse: collapse;
      background: var(--white);
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--border);
    }}

    .scanty-table th {{
      background: #F1F5F9;
      color: var(--navy);
      font-size: 13px;
      font-weight: 700;
      padding: 13px 18px;
      text-align: left;
      border-bottom: 2px solid var(--border);
    }}

    .scanty-table td {{
      padding: 12px 18px;
      font-size: 13.5px;
      color: #334155;
      border-bottom: 1px solid var(--border);
    }}

    .scanty-table tr:last-child td {{
      border-bottom: none;
    }}

    .badge-accent {{
      display: inline-block;
      background: var(--accent-light);
      color: var(--accent-dark);
      font-weight: 700;
      font-size: 11.5px;
      padding: 3px 9px;
      border-radius: 4px;
    }}

    .highlight-banner {{
      background: var(--navy);
      color: #FFFFFF;
      padding: 15px 22px;
      border-radius: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
    }}

    .price-box {{
      background: var(--navy);
      color: #FFFFFF;
      border-radius: 12px;
      padding: 24px;
      text-align: center;
    }}

    .price-amount {{
      font-size: 42px;
      font-weight: 900;
      color: #FCD34D;
      letter-spacing: -1px;
      margin: 8px 0;
    }}

    @media print {{
      body {{
        background-color: #FFFFFF;
        padding: 0;
      }}
      .toolbar {{
        display: none !important;
      }}
      .slide {{
        box-shadow: none;
        margin: 0;
        page-break-after: always;
        break-after: page;
      }}
    }}
  </style>
</head>
<body>

  <div class="toolbar">
    <div class="toolbar-title">Aghogho Skin Web &amp; Mobile E-Commerce Platform Proposal - Slide Deck (12 Slides)</div>
    <div class="toolbar-actions">
      <button onclick="window.print()" class="btn btn-accent">Print / Export PDF</button>
    </div>
  </div>

  <!-- SLIDE 1: COVER -->
  <div class="slide slide-cover">
    <div class="cover-top">
      <div class="cover-brand">
        <img src="{logo_data_uri}" alt="Sales Cowboy Logo">
        <div class="cover-brand-name">Sales Cowboy Marketing Solutions</div>
      </div>
      <div class="cover-tag">E-Commerce Development Proposal</div>
    </div>
    <div class="cover-center">
      <div class="cover-category">Melanin Skincare Direct-to-Consumer Commerce</div>
      <h1 class="cover-title">Aghogho Skin Web &amp; Mobile E-Commerce Platform</h1>
      <p class="cover-subtitle">Synchronized Android &amp; iOS Mobile App, High-Converting Web Storefront, Routine Kit Bundles, Paystack Checkout, and Central Inventory Admin Console.</p>
    </div>
    <div class="cover-footer">
      <div>
        <div class="cover-meta-label">Prepared For</div>
        <div class="cover-meta-val">Aghogho International Agencies</div>
      </div>
      <div>
        <div class="cover-meta-label">Turnkey Investment</div>
        <div class="cover-meta-val">&#8358;850,000 NGN</div>
      </div>
      <div>
        <div class="cover-meta-label">Delivery Timeline</div>
        <div class="cover-meta-val">4 - 5 Weeks</div>
      </div>
      <div>
        <div class="cover-meta-label">Prepared By</div>
        <div class="cover-meta-val">Sales Cowboy Marketing Solutions</div>
      </div>
    </div>
  </div>

  <!-- SLIDE 2: EXECUTIVE SUMMARY -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">01 | Project Vision</div>
        <div class="slide-title">Scaling "Aghogho Skin - Glow For Melanin Skin"</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Built for Melanin Skincare Buyers</div>
          <p class="card-desc">A dedicated shopping experience tailored to Lagos, Abuja, Port Harcourt, and diaspora skincare customers:</p>
          <ul class="bullet-list">
            <li>Highlights Hyperpigmentation &amp; Acne Starter Kits (&#8358;18k - &#8358;40k+).</li>
            <li>Cross-sells Natural Shea &amp; African Black Soap upsells (&#8358;8k - &#8358;15k).</li>
            <li>Positions safe brightening, even tone, and NAFDAC trust badges.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Why Web + Mobile App Together?</div>
          <p class="card-desc">Both channels run on one live inventory and order engine to maximize sales velocity:</p>
          <ul class="bullet-list">
            <li><strong>Web Storefront:</strong> Converts Instagram &amp; TikTok clicks instantly with zero app-download friction.</li>
            <li><strong>Mobile App (iOS &amp; Android):</strong> Drives repeat 30-day refills via free push notifications.</li>
            <li><strong>Admin Console:</strong> One dashboard to manage stock, kits, and nationwide couriers.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 2 of 12</div>
    </div>
  </div>

  <!-- SLIDE 3: CORE DIFFERENTIATORS -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">02 | Skincare Commerce Features</div>
        <div class="slide-title">Engineered for High Repeat Purchases</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-4">
        <div class="card card-accent">
          <div class="card-title">Routine Kit Bundles</div>
          <p class="card-desc">Sell Morning, Night, and Weekly routines together as 3-to-4 product kits to boost average order value.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">NAFDAC &amp; Proof</div>
          <p class="card-desc">Display ingredient breakdowns, NAFDAC verification tags, and real customer before/after results.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">30-Day Refill Alerts</div>
          <p class="card-desc">Automated push reminders nudging buyers to restock Vitamin C, Niacinamide, and SPF 50 monthly.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">WhatsApp Handoff</div>
          <p class="card-desc">Supports instant Paystack checkout plus one-tap WhatsApp chat for hesitant first-time shoppers.</p>
        </div>
      </div>
      <div class="highlight-banner">
        <div><strong>Ad-Safe Messaging Architecture:</strong> Clean "Brightening, Even Tone &amp; Dark Spot Correction" taxonomy protects Meta and TikTok ad accounts.</div>
        <div class="badge-accent">Social Commerce Ready</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 3 of 12</div>
    </div>
  </div>

  <!-- SLIDE 4: CUSTOMER BUYING JOURNEY -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">03 | Conversion Funnel</div>
        <div class="slide-title">From Social Discovery to Repeat Refill</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="flow-row">
        <div class="flow-step">
          <div class="flow-step-num">Step 1</div>
          <div class="flow-step-title">Social Discovery</div>
          <div class="flow-step-desc">Shopper taps an Instagram Reel or TikTok routine link straight into the product page.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 2</div>
          <div class="flow-step-title">Select Routine Kit</div>
          <div class="flow-step-desc">Picks Hyperpigmentation/Acne Kit and adds Natural Black Soap or Shea upsell in cart.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 3</div>
          <div class="flow-step-title">Instant Payment</div>
          <div class="flow-step-desc">Pays via Paystack (Card, Bank Transfer, USSD, or Diaspora Card) with instant receipt.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 4</div>
          <div class="flow-step-title">Track &amp; Reorder</div>
          <div class="flow-step-desc">Tracks delivery in-app and receives a 30-day push reminder for one-tap restocking.</div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 4 of 12</div>
    </div>
  </div>

  <!-- SLIDE 5: MODULE 1 - MOBILE APP -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">04 | Mobile Application</div>
        <div class="slide-title">Module 1: Aghogho Skin Mobile App (Android &amp; iOS)</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">Shop by Skin Concern</div>
          <ul class="bullet-list">
            <li>Hyperpigmentation &amp; Dark Spots.</li>
            <li>Acne &amp; Oily Skin Control.</li>
            <li>Invisible SPF 50 &amp; Natural A-Beauty.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Rich Product Pages</div>
          <ul class="bullet-list">
            <li>Morning / Night usage guides.</li>
            <li>Ingredient list &amp; NAFDAC badge.</li>
            <li>Verified buyer reviews &amp; photos.</li>
          </ul>
        </div>
        <div class="card card-accent">
          <div class="card-title">Loyalty &amp; Reordering</div>
          <ul class="bullet-list">
            <li>One-tap repeat order from history.</li>
            <li>Saved delivery addresses &amp; tracking.</li>
            <li>Free push promos &amp; refill reminders.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 5 of 12</div>
    </div>
  </div>

  <!-- SLIDE 6: MODULE 2 - WEB STOREFRONT -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">05 | Web Commerce</div>
        <div class="slide-title">Module 2: High-Converting Web Storefront</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Instant Browser Shopping</div>
          <p class="card-desc">Optimized for fast checkout on Nigerian mobile networks straight from social media ads:</p>
          <ul class="bullet-list">
            <li>Zero app download required for first-time buyers.</li>
            <li>SEO-ready product pages ranking on Google for melanin skincare.</li>
            <li>Smart cart upsells pairing serums with cleansers and SPF 50.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Local &amp; Diaspora Checkout</div>
          <p class="card-desc">Built to capture both domestic Nigerian shoppers and international diaspora orders:</p>
          <ul class="bullet-list">
            <li><strong>Paystack Local Rails:</strong> Naira Cards, Bank Transfer, and USSD.</li>
            <li><strong>Diaspora Ready:</strong> International Visa/Mastercard checkout support.</li>
            <li><strong>WhatsApp Order Button:</strong> Direct chat fallback for assisted sales.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 6 of 12</div>
    </div>
  </div>

  <!-- SLIDE 7: MODULE 3 - MASTER ADMIN CONSOLE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">06 | Operations Console</div>
        <div class="slide-title">Module 3: Master Inventory &amp; Order Admin Desk</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">Catalog &amp; Kit Manager</div>
          <p class="card-desc">Upload products, create routine bundles, update NGN prices, manage stock counts, and receive automatic low-stock alerts.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Order &amp; Courier Desk</div>
          <p class="card-desc">Process incoming Web and App orders, assign Lagos/Abuja/PH/diaspora couriers, update delivery status, and print packing receipts.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Promos &amp; Broadcasts</div>
          <p class="card-desc">Launch discount codes for Instagram influencers, track best-selling kits, and blast free push promotions to all app users.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 7 of 12</div>
    </div>
  </div>

  <!-- SLIDE 8: TECHNICAL ARCHITECTURE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">07 | Technology Stack</div>
        <div class="slide-title">Unified, Fast &amp; Scalable Architecture</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-4">
        <div class="card card-accent">
          <div class="card-title">Mobile App</div>
          <p class="card-desc"><strong>React Native (Expo)</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Single codebase compiled natively for both Android (Google Play) and iOS (App Store).</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Web &amp; Admin</div>
          <p class="card-desc"><strong>Next.js 15 &amp; Tailwind</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">SEO-friendly web storefront and fast desktop/mobile administrative console.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Backend API</div>
          <p class="card-desc"><strong>Node.js (NestJS)</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Real-time stock sync across Web and App, Paystack webhooks, and Firebase push alerts.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Database &amp; Media</div>
          <p class="card-desc"><strong>PostgreSQL &amp; R2</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Reliable order/customer database on Railway paired with Cloudflare R2 image CDN.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 8 of 12</div>
    </div>
  </div>

  <!-- SLIDE 9: OPERATIONAL INFRASTRUCTURE COSTS -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">08 | Operational Transparency</div>
        <div class="slide-title">Estimated Third-Party Running Costs</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <table class="scanty-table">
        <thead>
          <tr>
            <th>Infrastructure / Service</th>
            <th>Operational Purpose</th>
            <th>Estimated Cost (Paid Directly by Client)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Cloud Server &amp; Database (Railway)</strong></td>
            <td>Hosts backend API, PostgreSQL database, and web storefront</td>
            <td><strong>$10.00 - $20.00 / month</strong></td>
          </tr>
          <tr>
            <td><strong>Media &amp; Image Storage (Cloudflare R2)</strong></td>
            <td>Stores high-res product photos, routine guides, and banners</td>
            <td><strong>Free tier / ~$5.00 / month</strong></td>
          </tr>
          <tr>
            <td><strong>Push Notifications (Firebase)</strong></td>
            <td>Unlimited order tracking updates and 30-day refill alerts</td>
            <td><strong>$0.00 (Free unlimited tier)</strong></td>
          </tr>
          <tr>
            <td><strong>Domain &amp; Payment Gateway (Paystack)</strong></td>
            <td>Custom brand domain (.com / .com.ng) &amp; checkout processing</td>
            <td><strong>~&#8358;15,000/yr + 1.5% capped fee</strong></td>
          </tr>
          <tr>
            <td><strong>Google Play &amp; Apple Store Accounts</strong></td>
            <td>Publishing the official Aghogho Skin mobile app</td>
            <td><strong>$25 one-off (Google) / $99/yr (Apple)</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 9 of 12</div>
    </div>
  </div>

  <!-- SLIDE 10: COMMERCIAL INVESTMENT -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">09 | Commercial Framework</div>
        <div class="slide-title">Turnkey Investment &amp; Payment Milestones</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="price-box">
          <div style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: #94A3B8; font-weight: 700;">Total Development Investment</div>
          <div class="price-amount">&#8358;850,000</div>
          <div style="font-size: 14px; color: #CBD5E1;">Web + Mobile E-Commerce &bull; 4 to 5 Weeks</div>
          <div style="margin-top: 18px; text-align: left; background: rgba(255,255,255,0.06); padding: 14px 18px; border-radius: 8px;">
            <div style="font-size: 12.5px; color: #FCD34D; font-weight: 700; margin-bottom: 4px;">Complete Turnkey Inclusions:</div>
            <div style="font-size: 12px; color: #E2E8F0; line-height: 1.45;">Android &amp; iOS Mobile App, SEO Web Storefront, Routine Kit Builder, Paystack &amp; WhatsApp Checkout, Admin Inventory Console, and 30-Day Warranty.</div>
          </div>
        </div>
        <div class="card card-accent" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">Structured Milestone Schedule</div>
          <div style="margin-top: 8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid var(--border);">
              <div>
                <div style="font-weight:700; color:var(--navy);">50% Mobilization Deposit</div>
                <div style="font-size:12px; color:var(--muted);">UI/UX design, DB architecture &amp; product/kit engine</div>
              </div>
              <div style="font-weight:800; font-size:16px; color:var(--navy);">&#8358;425,000</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid var(--border);">
              <div>
                <div style="font-weight:700; color:var(--navy);">30% Functional Staging Milestone</div>
                <div style="font-size:12px; color:var(--muted);">Working Web Store, Mobile App, Paystack &amp; Admin Console</div>
              </div>
              <div style="font-weight:800; font-size:16px; color:var(--navy);">&#8358;255,000</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="font-weight:700; color:var(--navy);">20% Handover &amp; Store Launch</div>
                <div style="font-size:12px; color:var(--muted);">Android/iOS store builds, live deploy &amp; staff onboarding</div>
              </div>
              <div style="font-weight:800; font-size:16px; color:var(--navy);">&#8358;170,000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 10 of 12</div>
    </div>
  </div>

  <!-- SLIDE 11: EXECUTION ROADMAP -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">10 | Delivery Roadmap</div>
        <div class="slide-title">4-Phase Implementation Schedule (4 - 5 Weeks)</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-4">
        <div class="card card-accent">
          <div class="card-title">Phase 1: Design</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Week 1</div>
          <p class="card-desc">Aghogho Skin brand UI/UX screens, kit bundle schema, and Railway PostgreSQL infrastructure setup.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Phase 2: Commerce</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Weeks 2 - 3</div>
          <p class="card-desc">Web storefront + React Native mobile app catalog, cart upsells, Paystack checkout, and WhatsApp handoff.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Phase 3: Operations</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Week 4</div>
          <p class="card-desc">Master Admin inventory desk, courier order tracking, promo codes, and 30-day refill push notifications.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Phase 4: Launch</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Week 5</div>
          <p class="card-desc">End-to-end payment testing, Google Play &amp; App Store build delivery, live web launch, and staff training.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 11 of 12</div>
    </div>
  </div>

  <!-- SLIDE 12: WARRANTY & ACCEPTANCE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">11 | Next Steps</div>
        <div class="slide-title">Warranty, Ownership &amp; Mobilization</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Post-Launch Warranty &amp; Ownership</div>
          <ul class="bullet-list">
            <li><strong>30-Day Critical Bug-Fix Warranty:</strong> Prompt remediation of any functional issues after launch.</li>
            <li><strong>Team Onboarding Session:</strong> Guided walkthrough on uploading products, kits, and fulfilling orders.</li>
            <li><strong>100% IP Ownership:</strong> Full source code, domain, and app store ownership transferred to Aghogho International Agencies.</li>
          </ul>
        </div>
        <div class="card card-navy" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">Mobilization &amp; Contact Details</div>
          <p class="card-desc" style="margin-bottom:10px;">Submit the 50% mobilization deposit (&#8358;425,000) to kick off Week 1 sprints:</p>
          <div style="background:var(--navy); color:#FFFFFF; padding:14px 18px; border-radius:8px; border-left:4px solid var(--accent); font-size:13px; line-height:1.6;">
            <div><strong>Bank:</strong> GUARANTY TRUST BANK</div>
            <div><strong>Account Name:</strong> SALES COWBOY MARKETING SOLUTIONS</div>
            <div><strong>Account Number:</strong> <span style="color:#FCD34D; font-weight:800; font-size:15px;">3006086291</span></div>
          </div>
          <div style="margin-top:10px; font-size:12.5px; color:var(--muted); font-weight:600;">
            hello@salescowboy.com.ng &bull; +234 810 493 3232 &bull; salescowboy.com.ng
          </div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Aghogho International Agencies</div>
      <div>Slide 12 of 12</div>
    </div>
  </div>

</body>
</html>
"""

with open(html_out_path, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"[OK] Written Slide HTML: {html_out_path}")

cmd = [
    CHROME_PATH,
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--print-to-pdf-no-header",
    f"--print-to-pdf={pdf_out_path}",
    html_out_path
]

res = subprocess.run(cmd, capture_output=True, text=True)
if res.returncode != 0:
    print(f"[ERROR] Chrome headless failed: {res.stderr}")
    sys.exit(1)

print(f"[OK] Compiled Landscape Slide PDF: {pdf_out_path}")

shutil.copy2(pdf_out_path, public_pdf_path)
shutil.copy2(pdf_out_path, out_pdf_path)
print(f"[OK] Copied {PDF_FILENAME} to public and out")

doc = fitz.open(pdf_out_path)
print(f"[VERIFY] {PDF_FILENAME}: {len(doc)} slides (pages)")
all_text = ""
for idx, page in enumerate(doc):
    text = page.get_text()
    all_text += text
    title_line = [line.strip() for line in text.splitlines() if line.strip()][:2]
    rect = page.rect
    print(f"  Slide {idx+1}: {int(rect.width)}x{int(rect.height)}pt | {len(text)} chars | {' - '.join(title_line)}")

print("  Has Trade Infrastructure:", "trade infrastructure" in all_text.lower())
print("  Has Sales Cowboy MS:", "sales cowboy" in all_text.lower())
print("  Has Aghogho:", "aghogho" in all_text.lower())
print("  Has 850,000 / 425,000 / 255,000 / 170,000:", all(x in all_text for x in ["850,000", "425,000", "255,000", "170,000"]))
print("  Has em/en dash:", bool(re.search(r"[\u2013\u2014]", all_text)))
