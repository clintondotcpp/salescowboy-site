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

HTML_FILENAME = "12-big-deals-homes-real-estate-app-slide-deck.html"
PDF_FILENAME = "Big-Deals-Homes-Real-Estate-Affiliate-Mobile-App-Proposal.pdf"

html_out_path = os.path.join(PROPOSALS_DIR, HTML_FILENAME)
pdf_out_path = os.path.join(PROPOSALS_DIR, PDF_FILENAME)
public_pdf_path = os.path.join(WORKSPACE_DIR, "public", PDF_FILENAME)
out_pdf_path = os.path.join(WORKSPACE_DIR, "out", PDF_FILENAME)

html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Big Deals Homes Real Estate &amp; Affiliate Mobile App Proposal - Sales Cowboy Marketing Solutions</title>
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
      gap: 18px;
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
      padding: 18px 20px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04);
    }}

    .card-accent {{
      border-top: 4px solid var(--accent);
    }}

    .card-navy {{
      border-top: 4px solid var(--navy);
    }}

    .card-title {{
      font-size: 16.5px;
      font-weight: 700;
      color: var(--navy);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
    }}

    .card-desc {{
      font-size: 13.5px;
      color: #334155;
      line-height: 1.5;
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
      margin-bottom: 6px;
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
      padding: 13px 18px;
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
      margin-top: 14px;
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
    <div class="toolbar-title">Big Deals Homes Real Estate &amp; Affiliate Mobile App Proposal - Slide Deck (13 Slides)</div>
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
      <div class="cover-tag">Proprietary Real Estate App Proposal</div>
    </div>
    <div class="cover-center">
      <div class="cover-category">Branded PropTech &amp; Multi-Tier Affiliate Sales Ecosystem</div>
      <h1 class="cover-title">Big Deals Homes Mobile App &amp; Partner Sales Network</h1>
      <p class="cover-subtitle">A Dedicated Company-Owned Real Estate App Uniting Verified Land &amp; Property Records, Flexible Broker Markup Pricing, and a Transparent Multi-Tier Affiliate Network.</p>
    </div>
    <div class="cover-footer">
      <div>
        <div class="cover-meta-label">Prepared Exclusively For</div>
        <div class="cover-meta-val">Big Deals Homes</div>
      </div>
      <div>
        <div class="cover-meta-label">Turnkey Investment</div>
        <div class="cover-meta-val">&#8358;1,000,000 NGN</div>
      </div>
      <div>
        <div class="cover-meta-label">Delivery Timeline</div>
        <div class="cover-meta-val">5 - 6 Weeks</div>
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
        <div class="slide-title">Built Exclusively for Big Deals Homes</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">100% Company-Owned App</div>
          <p class="card-desc">This is not an open multi-company marketplace. Every estate, plot, title record, and closing belongs exclusively to <strong>Big Deals Homes</strong>:</p>
          <ul class="bullet-list">
            <li>Showcases verified Big Deals Homes lands, estates, and legal titles.</li>
            <li>Establishes institutional trust through sales history and client reviews.</li>
            <li>Centralizes all buyer documentation and allocation records.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Engineered for Real-World Nigerian Sales</div>
          <p class="card-desc">Structured around how high-ticket real estate actually closes in Nigeria:</p>
          <ul class="bullet-list">
            <li>Supports <strong>No Public Pricing</strong> mode to protect negotiation flexibility.</li>
            <li>Accommodates both <strong>Commission Agents</strong> and <strong>Markup Brokers</strong>.</li>
            <li>Empowers bankers, staff, and private introducers to earn safely.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 2 of 13</div>
    </div>
  </div>

  <!-- SLIDE 3: 6-CATEGORY PARTNER ECOSYSTEM -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">02 | Partner Network Architecture</div>
        <div class="slide-title">Supporting All 6 Real Estate Sales &amp; Referral Channels</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">1. In-House Company Staff</div>
          <p class="card-desc">Dedicated Big Deals Homes sales staff managing direct inquiries, site visits, and buyer follow-ups.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">2. Independent Agents</div>
          <p class="card-desc">External realtors who market Big Deals Homes estates alongside other companies for a fixed commission.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">3. Brokers (Markup Model)</div>
          <p class="card-desc">Established brokers with offices who either take standard commission or close above company net price.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">4. Bankers &amp; HNW Connectors</div>
          <p class="card-desc">Relationship managers connected to funded buyers who refer clients discreetly for a structured cut.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">5. Corporate Staff Connectors</div>
          <p class="card-desc">Office staff who bring colleagues and workplace guests to inspect and purchase lands or homes.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">6. Private &amp; Diaspora Introducers</div>
          <p class="card-desc">Family members, spouses, and diaspora partners introducing buyers privately for clean referral payouts.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 3 of 13</div>
    </div>
  </div>

  <!-- SLIDE 4: BROKER VS AGENT & NO-PRICING MODE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">03 | Flexible Deal Mechanics</div>
        <div class="slide-title">No-Pricing Mode &amp; Broker vs. Agent Settlement</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Flexible "No Public Pricing" Display</div>
          <p class="card-desc">Public property listings can conceal fixed prices by default so Big Deals Homes and its partners retain full deal control:</p>
          <ul class="bullet-list">
            <li>Buyers see rich estate photos, location, and title verification first.</li>
            <li>One-tap <strong>"Request Price / Connect with Advisor"</strong> captures the lead.</li>
            <li>Prevents price undercutting across competing brokers and agents.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Dual Commission &amp; Broker Markup Engine</div>
          <p class="card-desc">Handles both standard affiliate percentages and independent broker margins cleanly:</p>
          <ul class="bullet-list">
            <li><strong>Agent / Connector Mode:</strong> Automated percentage commission credited upon verified closing.</li>
            <li><strong>Broker Net-Price Mode:</strong> Example: Big Deals Homes net price is &#8358;300M; Broker sells at &#8358;350M and receives the &#8358;50M margin settlement.</li>
          </ul>
        </div>
      </div>
      <div class="highlight-banner">
        <div><strong>Smart Custom Share Links:</strong> Brokers can share a Big Deals Homes listing with their own selling price or with price hidden, while lead ownership stays locked.</div>
        <div class="badge-accent">Broker-Friendly</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 4 of 13</div>
    </div>
  </div>

  <!-- SLIDE 5: BUYER TRUST, TITLES & DIGITAL RECORDS -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">04 | Trust &amp; Transparency</div>
        <div class="slide-title">Verified Lands, Titles, Sales History &amp; Profiles</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">Lands &amp; Legal Titles</div>
          <ul class="bullet-list">
            <li>Curated Big Deals Homes estates and plots.</li>
            <li>Clear title badges (C of O, Gazette, Survey).</li>
            <li>Downloadable estate layout &amp; brochure PDFs.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Sales History &amp; Records</div>
          <ul class="bullet-list">
            <li>Track record of closed deals &amp; allocations.</li>
            <li>Verified client reviews and testimonials.</li>
            <li>Secure digital buyer receipts &amp; records.</li>
          </ul>
        </div>
        <div class="card card-accent">
          <div class="card-title">Verified People Profiles</div>
          <ul class="bullet-list">
            <li>Official directory of Big Deals Homes staff.</li>
            <li>Verified badges for accredited partners.</li>
            <li>Eliminates impersonation and fake agents.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 5 of 13</div>
    </div>
  </div>

  <!-- SLIDE 6: TRANSPARENT AFFILIATE NETWORK -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">05 | Affiliate Engagement</div>
        <div class="slide-title">Real-Time Affiliate Network &amp; Sale Visibility</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="flow-row">
        <div class="flow-step">
          <div class="flow-step-num">Step 1</div>
          <div class="flow-step-title">Register Lead</div>
          <div class="flow-step-desc">Partner logs buyer details or shares a tracked link, creating a timestamped Lead Lock.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 2</div>
          <div class="flow-step-title">Inspect &amp; Close</div>
          <div class="flow-step-desc">Big Deals Homes conducts site inspection, verifies payment, and allocates the plot.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 3</div>
          <div class="flow-step-title">Live Sale Broadcast</div>
          <div class="flow-step-desc">Network feed &amp; push alerts notify the affiliate community immediately when a sale closes.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 4</div>
          <div class="flow-step-title">Wallet Credit</div>
          <div class="flow-step-desc">Commission or broker margin is credited transparently for one-click bank withdrawal.</div>
        </div>
      </div>
      <div class="highlight-banner">
        <div><strong>Social Proof Drives Velocity:</strong> When affiliates see colleagues closing deals in real time, network motivation and repeat referrals surge.</div>
        <div class="badge-accent">Live Deal Feed</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 6 of 13</div>
    </div>
  </div>

  <!-- SLIDE 7: INNOVATIVE GROWTH FEATURES -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">06 | Competitive Edge</div>
        <div class="slide-title">Innovative PropTech Features Built In</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-4">
        <div class="card card-accent">
          <div class="card-title">Interactive Plot Grid</div>
          <p class="card-desc">Visual estate plot map showing Available, Reserved, and Sold plots in real time to create buyer urgency.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Discreet VIP Mode</div>
          <p class="card-desc">Allows bankers and private introducers to submit referrals confidentially without appearing on public leaderboards.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Inspection Booking</div>
          <p class="card-desc">In-app physical site visit booking plus video walkthroughs tailored for diaspora and out-of-state buyers.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">WhatsApp Flyer Kit</div>
          <p class="card-desc">One-tap generation of branded Big Deals Homes WhatsApp flyers stamped with the partner's unique code.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 7 of 13</div>
    </div>
  </div>

  <!-- SLIDE 8: SINGLE UNIFIED MOBILE APP -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">07 | Mobile Experience</div>
        <div class="slide-title">One Unified App for Buyers &amp; Partners</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Client / Buyer Mode</div>
          <ul class="bullet-list">
            <li>Browse verified Big Deals Homes lands, estates, and titles.</li>
            <li>Read verified client reviews and inspect company sales history.</li>
            <li>Schedule physical or virtual site inspections in seconds.</li>
            <li>Access personal purchase records, receipts, and allocation documents.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Partner / Affiliate / Broker Mode</div>
          <ul class="bullet-list">
            <li>Dedicated partner workspace unlocked after quick KYC approval.</li>
            <li>Register leads with timestamped anti-circumvention protection.</li>
            <li>Track live affiliate sales feed, leaderboard rank, and deal pipeline.</li>
            <li>Monitor commission wallet, broker margins, and withdrawal history.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 8 of 13</div>
    </div>
  </div>

  <!-- SLIDE 9: MASTER WEB ADMIN CONSOLE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">08 | Company Operations</div>
        <div class="slide-title">Big Deals Homes Master Web Admin Console</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">Inventory &amp; Pricing Control</div>
          <p class="card-desc">Add estates, upload title documents, update plot statuses, and toggle public pricing on or off per property.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Partner &amp; Lead Desk</div>
          <p class="card-desc">Vet and assign partners into their exact category (Staff, Agent, Broker, Banker, Corporate, Private) and manage lead locks.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Closings &amp; Payout Ledger</div>
          <p class="card-desc">Approve closed sales, trigger live affiliate broadcast alerts, calculate broker/agent payouts, and archive digital buyer records.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 9 of 13</div>
    </div>
  </div>

  <!-- SLIDE 10: TECHNICAL ARCHITECTURE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">09 | Technology Stack</div>
        <div class="slide-title">Enterprise-Grade Mobile &amp; Cloud Foundation</div>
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
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Single codebase compiled natively for Android (Google Play) and iOS (Apple App Store).</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Admin Console</div>
          <p class="card-desc"><strong>Next.js 15 &amp; Tailwind</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Fast desktop and tablet operations console for Big Deals Homes management.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Backend &amp; Alerts</div>
          <p class="card-desc"><strong>NestJS &amp; Firebase</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Secure role-based API with real-time push notifications for live affiliate sale broadcasts.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Database &amp; Media</div>
          <p class="card-desc"><strong>PostgreSQL &amp; R2</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Encrypted sales records on Railway paired with Cloudflare R2 for estate media &amp; titles.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 10 of 13</div>
    </div>
  </div>

  <!-- SLIDE 11: OPERATIONAL INFRASTRUCTURE COSTS -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">10 | Operational Transparency</div>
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
            <td>Hosts backend API, PostgreSQL sales records, and web console</td>
            <td><strong>$10.00 - $20.00 / month</strong></td>
          </tr>
          <tr>
            <td><strong>Media &amp; Title Storage (Cloudflare R2)</strong></td>
            <td>Stores estate photos, walkthrough videos, and title documents</td>
            <td><strong>Free tier / ~$5.00 / month</strong></td>
          </tr>
          <tr>
            <td><strong>Push Notification Delivery (Firebase)</strong></td>
            <td>Instant live affiliate sale alerts and inspection reminders</td>
            <td><strong>$0.00 (Free unlimited tier)</strong></td>
          </tr>
          <tr>
            <td><strong>Google Play &amp; Apple Developer Accounts</strong></td>
            <td>Publishing the official Big Deals Homes app under company name</td>
            <td><strong>$25 one-off (Google) / $99/yr (Apple)</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 11 of 13</div>
    </div>
  </div>

  <!-- SLIDE 12: COMMERCIAL INVESTMENT & ROADMAP -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">11 | Commercial Framework</div>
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
          <div class="price-amount">&#8358;1,000,000</div>
          <div style="font-size: 14px; color: #CBD5E1;">Turnkey Engineering &bull; 5 to 6 Weeks Timeline</div>
          <div style="margin-top: 18px; text-align: left; background: rgba(255,255,255,0.06); padding: 14px 18px; border-radius: 8px;">
            <div style="font-size: 12.5px; color: #FCD34D; font-weight: 700; margin-bottom: 4px;">Complete Turnkey Inclusions:</div>
            <div style="font-size: 12px; color: #E2E8F0; line-height: 1.45;">Unified Big Deals Homes Mobile App (Android &amp; iOS), 6-Tier Partner &amp; Broker Markup Engine, Real-Time Sale Broadcasts, Master Web Admin Console, and 30-Day Warranty.</div>
          </div>
        </div>
        <div class="card card-accent" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">Structured Milestone Schedule</div>
          <div style="margin-top: 8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid var(--border);">
              <div>
                <div style="font-weight:700; color:var(--navy);">50% Mobilization Deposit</div>
                <div style="font-size:12px; color:var(--muted);">UI/UX design, DB schema, partner tiers &amp; app setup</div>
              </div>
              <div style="font-weight:800; font-size:16px; color:var(--navy);">&#8358;500,000</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid var(--border);">
              <div>
                <div style="font-weight:700; color:var(--navy);">30% Functional Staging Milestone</div>
                <div style="font-size:12px; color:var(--muted);">Property catalog, broker pricing, lead lock &amp; live sale feed</div>
              </div>
              <div style="font-weight:800; font-size:16px; color:var(--navy);">&#8358;300,000</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="font-weight:700; color:var(--navy);">20% Handover &amp; Store Submission</div>
                <div style="font-size:12px; color:var(--muted);">Android &amp; iOS store builds, live admin console &amp; training</div>
              </div>
              <div style="font-weight:800; font-size:16px; color:var(--navy);">&#8358;200,000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 12 of 13</div>
    </div>
  </div>

  <!-- SLIDE 13: WARRANTY & ACCEPTANCE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">12 | Next Steps</div>
        <div class="slide-title">Warranty, Onboarding &amp; Mobilization</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Post-Launch Warranty &amp; Ownership</div>
          <p class="card-desc">Full confidence for Big Deals Homes management and partners:</p>
          <ul class="bullet-list">
            <li><strong>30-Day Critical Bug-Fix Warranty:</strong> Free technical remediation post-launch.</li>
            <li><strong>Staff &amp; Partner Onboarding:</strong> Guided training for admin, staff, and top affiliates.</li>
            <li><strong>100% Intellectual Property Ownership:</strong> Complete source code and app store ownership transferred to Big Deals Homes.</li>
          </ul>
        </div>
        <div class="card card-navy" style="display:flex; flex-direction:column; justify-content:center; text-align:center;">
          <div class="card-title" style="justify-content:center;">Ready to Launch Big Deals Homes App</div>
          <p class="card-desc" style="margin-bottom:14px;">Approve this proposal and submit the 50% mobilization deposit (&#8358;500,000) to begin Week 1 UI/UX and architecture sprints.</p>
          <div style="background:#F1F5F9; padding:12px; border-radius:6px; font-size:12.5px; color:var(--navy); font-weight:700;">
            Sales Cowboy Marketing Solutions &bull; hello@salescowboy.com.ng &bull; +234 810 493 3232
          </div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Big Deals Homes</div>
      <div>Slide 13 of 13</div>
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
print("  Has Big Deals Homes:", "big deals homes" in all_text.lower())
print("  Has 1,000,000:", "1,000,000" in all_text)
print("  Has 500,000:", "500,000" in all_text)
print("  Has em/en dash:", bool(re.search(r"[\u2013\u2014]", all_text)))
