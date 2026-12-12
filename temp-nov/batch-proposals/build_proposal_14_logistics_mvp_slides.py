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

HTML_FILENAME = "14-last-mile-logistics-lean-pilot-mvp-slide-deck.html"
PDF_FILENAME = "Last-Mile-Logistics-Lean-Pilot-Web-MVP-Proposal.pdf"

html_out_path = os.path.join(PROPOSALS_DIR, HTML_FILENAME)
pdf_out_path = os.path.join(PROPOSALS_DIR, PDF_FILENAME)
public_pdf_path = os.path.join(WORKSPACE_DIR, "public", PDF_FILENAME)
out_pdf_path = os.path.join(WORKSPACE_DIR, "out", PDF_FILENAME)

html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Last-Mile Logistics Lean Pilot Web MVP Proposal - Sales Cowboy Marketing Solutions</title>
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

    .grid-5 {{
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 14px;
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
    <div class="toolbar-title">Last-Mile Logistics Lean Pilot Web MVP Proposal - Slide Deck (12 Slides)</div>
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
      <div class="cover-tag">Phase 1 Lean Pilot Web MVP</div>
    </div>
    <div class="cover-center">
      <div class="cover-category">Hub-and-Spoke Last-Mile Delivery &amp; Dispatch Technology</div>
      <h1 class="cover-title">Last-Mile Logistics &amp; Hub Dispatch Web Platform (PWA)</h1>
      <p class="cover-subtitle">Mobile-Responsive Web Application &amp; Field Staff PWA Featuring 5-Role Hub RBAC, Automated 3-Rule Pricing, PIN/QR Custody Handshakes, Gated Staff Wallets, and Public Waybill Tracking.</p>
    </div>
    <div class="cover-footer">
      <div>
        <div class="cover-meta-label">Target Architecture</div>
        <div class="cover-meta-val">Mobile-Responsive Web App (PWA)</div>
      </div>
      <div>
        <div class="cover-meta-label">Lean Pilot Investment</div>
        <div class="cover-meta-val">&#8358;750,000 NGN</div>
      </div>
      <div>
        <div class="cover-meta-label">Delivery Timeline</div>
        <div class="cover-meta-val">3 - 4 Weeks</div>
      </div>
      <div>
        <div class="cover-meta-label">Prepared By</div>
        <div class="cover-meta-val">Sales Cowboy Marketing Solutions</div>
      </div>
    </div>
  </div>

  <!-- SLIDE 2: EXECUTIVE SUMMARY & LEAN PILOT STRATEGY -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">01 | Executive Summary</div>
        <div class="slide-title">Why Launch as a Lean Pilot Web MVP First?</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Fastest Path to Field Validation</div>
          <p class="card-desc">A Mobile-Responsive Web App (PWA) installs directly onto Stroller and Rider phones without waiting on Apple or Google Store reviews:</p>
          <ul class="bullet-list">
            <li>Launches in <strong>3 to 4 weeks</strong> with full core logistics controls.</li>
            <li>Zero recurring Apple Developer ($99/yr) overhead during testing.</li>
            <li>Lightweight pages optimized for Nigerian mobile data networks.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Focused Phase 1 Scope</div>
          <p class="card-desc">Phase 1 delivers <strong>100% of core last-mile operations</strong> while keeping initial budget lean:</p>
          <ul class="bullet-list">
            <li><strong>Included Now:</strong> 5 RBAC roles, 3-rule pricing, hub PIN/QR custody, 30-day route locks, gated wallets, and live waybill tracking.</li>
            <li><strong>Phase 2 Ready:</strong> Affiliate "Shop &amp; Ship" Marketplace &amp; Ad Banner CTR server plug in cleanly once pilot traction is proven.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 2 of 12</div>
    </div>
  </div>

  <!-- SLIDE 3: 5-ROLE ACCESS ARCHITECTURE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">02 | System Roles (RBAC)</div>
        <div class="slide-title">Five Distinct Operational Access Profiles</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-5">
        <div class="card card-accent">
          <div class="card-title" style="font-size:15px;">Customer</div>
          <p class="card-desc" style="font-size:12.5px;">OTP self-signup. Books single or bulk deliveries, pays online, and tracks waybills.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title" style="font-size:15px;">Stroller</div>
          <p class="card-desc" style="font-size:12.5px;">Footman locked to 1 Hub &amp; 1 neighborhood route. Handles light drops (&le; 3kg).</p>
        </div>
        <div class="card card-accent">
          <div class="card-title" style="font-size:15px;">City Rocker</div>
          <p class="card-desc" style="font-size:12.5px;">Rider locked to 1 Hub &amp; zone. Handles inter-hub transfers &amp; heavy items (&gt; 3kg).</p>
        </div>
        <div class="card card-navy">
          <div class="card-title" style="font-size:15px;">Coordinator</div>
          <p class="card-desc" style="font-size:12.5px;">Runs 1 Hub (3-5 Strollers + 1 Rocker), assigns drops, and reconciles returns.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title" style="font-size:15px;">Super Admin</div>
          <p class="card-desc" style="font-size:12.5px;">Oversees 10-20 hubs, pricing &amp; route-lock overrides, badges, and payouts.</p>
        </div>
      </div>
      <div class="highlight-banner">
        <div><strong>Strict Field Security:</strong> Strollers, City Rockers, and Coordinators onboard strictly via invite code or admin approval to prevent unauthorized access.</div>
        <div class="badge-accent">Invite-Only Staff</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 3 of 12</div>
    </div>
  </div>

  <!-- SLIDE 4: AUTOMATED 3-RULE PRICING ENGINE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">03 | Dynamic Pricing</div>
        <div class="slide-title">Real-Time 3-Rule Checkout Pricing Engine</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">Rule A: Bulk vs. Single Rate</div>
          <ul class="bullet-list">
            <li><strong>Bulk (&ge; 10 items, 1 pickup):</strong> Flat <strong>&#8358;2,250 / item</strong> (overrides zone rate).</li>
            <li><strong>Single (&lt; 10 items):</strong> Mainland &#8358;3,000 | Mid-Tier &#8358;4,500 | Outskirts &#8358;7,500.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Rule B: Weight &amp; Routing</div>
          <ul class="bullet-list">
            <li><strong>Above 3kg:</strong> Reveals exact kg input and flags <code>REQUIRES_CITY_ROCKER</code>.</li>
            <li>Blocks Strollers from assignment and adds <strong>+&#8358;500 / kg</strong> above 3kg.</li>
          </ul>
        </div>
        <div class="card card-accent">
          <div class="card-title">Rule C: GIT Insurance Fee</div>
          <ul class="bullet-list">
            <li><strong>Declared Value &gt; &#8358;50,000:</strong> Automatically adds <strong>1.5% Goods-in-Transit</strong> fee.</li>
            <li>Instant total displayed before Paystack checkout &amp; waybill issue.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 4 of 12</div>
    </div>
  </div>

  <!-- SLIDE 5: FIELD STAFF PWA DASHBOARD -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">04 | Field Operations PWA</div>
        <div class="slide-title">Stroller &amp; City Rocker Mobile Web Workspace</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">5 Live Shipment Counters</div>
          <ul class="bullet-list">
            <li><strong>Received</strong> &amp; <strong>Delivered</strong> (4-digit OTP / Photo).</li>
            <li><strong>Returned</strong> (must scan back to Hub).</li>
            <li><strong>Missing</strong> (auto-flagged after 48h).</li>
            <li><strong>Kept</strong> (rollover triggers recipient SMS).</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">30-Day Route Lock-In</div>
          <ul class="bullet-list">
            <li>Displays assigned neighborhood zone on embedded map.</li>
            <li>DB locks route for 30 days automatically on assignment.</li>
            <li>Only Super Admin can override with a logged reason.</li>
          </ul>
        </div>
        <div class="card card-accent">
          <div class="card-title">Gated Wallet &amp; Badges</div>
          <ul class="bullet-list">
            <li><strong>Payment In Process:</strong> Held if returns/kept items remain unresolved.</li>
            <li><strong>Payment Due:</strong> Unlocked once Hub verifies returns.</li>
            <li>Badges: Rookie, Bronze, Silver, Gold + Admin banners.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 5 of 12</div>
    </div>
  </div>

  <!-- SLIDE 6: LOCATION COORDINATOR & CUSTODY HANDSHAKE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">05 | Hub Control</div>
        <div class="slide-title">Location Coordinator &amp; Physical Custody Handshake</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="flow-row">
        <div class="flow-step">
          <div class="flow-step-num">Step 1</div>
          <div class="flow-step-title">Inbound Hub Scan</div>
          <div class="flow-step-desc">Shipments arrive at Hub; Coordinator scans and marks Received at Hub.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 2</div>
          <div class="flow-step-title">Weight-Safe Assign</div>
          <div class="flow-step-desc">Assigns &le; 3kg drops to Strollers and &gt; 3kg drops to the City Rocker.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 3</div>
          <div class="flow-step-title">4-Digit PIN / QR</div>
          <div class="flow-step-desc">Staff enters Hub PIN or scans QR to legally confirm physical custody transfer.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 4</div>
          <div class="flow-step-title">EOD Reconciliation</div>
          <div class="flow-step-desc">Coordinator verifies physical returns before moving staff pay to Payment Due.</div>
        </div>
      </div>
      <div class="highlight-banner">
        <div><strong>Hub Roster View:</strong> Coordinators monitor their 3-5 Strollers and 1 City Rocker with live online status and 30-day route lock countdowns.</div>
        <div class="badge-accent">Zero Custody Gaps</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 6 of 12</div>
    </div>
  </div>

  <!-- SLIDE 7: SUPER ADMIN & PUBLIC WAYBILL TRACKER -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">06 | Oversight &amp; Visibility</div>
        <div class="slide-title">Super Admin Console &amp; Public Live Tracker</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Super Admin Multi-Hub Command</div>
          <p class="card-desc">Centralized management across 10 to 20 operating hubs:</p>
          <ul class="bullet-list">
            <li>Dynamic zone pricing and GIT threshold overrides.</li>
            <li>Audited 30-day Route Lock Override with mandatory text reason.</li>
            <li>Promote staff badges (Rookie to Gold) &amp; push status banners.</li>
            <li>Approve verified staff payout batches from cleared wallets.</li>
          </ul>
        </div>
        <div class="card card-navy">
          <div class="card-title">Public Waybill Tracking Page</div>
          <p class="card-desc">Frictionless tracking URL accessible via Waybill Number with no login required:</p>
          <ul class="bullet-list">
            <li>Live 4-stage bar: <em>Order Placed &rarr; At Hub &rarr; Out for Delivery &rarr; Delivered</em>.</li>
            <li>Displays assigned Stroller/Rocker name &amp; masked phone number.</li>
            <li>Layout pre-structured for Phase 2 ad banner slots.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 7 of 12</div>
    </div>
  </div>

  <!-- SLIDE 8: TECHNICAL ARCHITECTURE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">07 | Technology Stack</div>
        <div class="slide-title">Built for Transactional Integrity &amp; Low-Data Speed</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-4">
        <div class="card card-accent">
          <div class="card-title">Web &amp; PWA</div>
          <p class="card-desc"><strong>Next.js 15 &amp; Tailwind</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Fast mobile-responsive PWA installable on field phones for low-bandwidth streets.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Backend API</div>
          <p class="card-desc"><strong>Node.js (NestJS)</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Enforces 3-rule pricing, 48-hour missing-item cron jobs, and 30-day route locks.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Ledger DB</div>
          <p class="card-desc"><strong>PostgreSQL (Railway)</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Strict relational ACID ledger for custody states, wallets, and audit trails.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Pay &amp; Alerts</div>
          <p class="card-desc"><strong>Paystack &amp; Termii</strong></p>
          <p class="card-desc" style="margin-top:6px; font-size:12.5px;">Paystack checkout + automated Termii SMS/WhatsApp waybill links and delivery OTPs.</p>
        </div>
      </div>
      <div class="highlight-banner" style="margin-top:14px;">
        <div><strong>Smart Mapping Savings:</strong> Uses OpenStreetMap + structured Lagos Zone dropdowns in Phase 1 (upgradable to Google Places API anytime).</div>
        <div class="badge-accent">Cost Controlled</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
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
            <td>Hosts Next.js PWA, NestJS API, cron jobs, and PostgreSQL ledger</td>
            <td><strong>$15.00 - $20.00 / month</strong></td>
          </tr>
          <tr>
            <td><strong>SMS &amp; WhatsApp OTP Alerts (Termii)</strong></td>
            <td>Recipient 4-digit delivery OTPs, waybill links, and Kept rollover SMS</td>
            <td><strong>Pay-as-you-go (~&#8358;5.00 / SMS)</strong></td>
          </tr>
          <tr>
            <td><strong>Photo Proof Storage (Cloudflare R2)</strong></td>
            <td>Stores delivery photo proofs and staff verification images</td>
            <td><strong>Free tier / ~$5.00 / month</strong></td>
          </tr>
          <tr>
            <td><strong>Custom Domain &amp; Paystack Fees</strong></td>
            <td>Brand web domain (.com / .com.ng) &amp; checkout collections</td>
            <td><strong>~&#8358;15,000/yr + 1.5% capped fee</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 9 of 12</div>
    </div>
  </div>

  <!-- SLIDE 10: COMMERCIAL INVESTMENT -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">09 | Commercial Framework</div>
        <div class="slide-title">Lean Pilot Investment &amp; Payment Schedule</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="price-box">
          <div style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; color: #94A3B8; font-weight: 700;">Phase 1 Lean Pilot Web MVP</div>
          <div class="price-amount">&#8358;750,000</div>
          <div style="font-size: 14px; color: #CBD5E1;">Turnkey Web &amp; PWA Delivery &bull; 3 to 4 Weeks</div>
          <div style="margin-top: 16px; text-align: left; background: rgba(255,255,255,0.06); padding: 14px 18px; border-radius: 8px;">
            <div style="font-size: 12px; color: #FCD34D; font-weight: 700; margin-bottom: 4px;">Optional Phase 2 Expansion (+&#8358;350k - &#8358;400k):</div>
            <div style="font-size: 12px; color: #E2E8F0; line-height: 1.45;">Add "Shop &amp; Ship" Affiliate Marketplace (Paystack split payments) and Zone Ad Banner CTR Manager anytime after pilot validation.</div>
          </div>
        </div>
        <div class="card card-accent" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">Structured Milestone Schedule</div>
          <div style="margin-top: 12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:14px; border-bottom:1px solid var(--border);">
              <div>
                <div style="font-weight:700; font-size:15px; color:var(--navy);">60% Mobilization Deposit</div>
                <div style="font-size:12.5px; color:var(--muted); margin-top:3px;">Covers UI/UX setup, 5-role RBAC database, multi-hub structure, and automated 3-rule pricing engine.</div>
              </div>
              <div style="font-weight:800; font-size:18px; color:var(--navy); padding-left:14px; white-space:nowrap;">&#8358;450,000</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <div style="font-weight:700; font-size:15px; color:var(--navy);">40% Final Handover &amp; Go-Live</div>
                <div style="font-size:12.5px; color:var(--muted); margin-top:3px;">Paid upon live staging demo of booking, Paystack, Hub PIN/QR handshake, gated wallet, public tracker, and launch.</div>
              </div>
              <div style="font-weight:800; font-size:18px; color:var(--navy); padding-left:14px; white-space:nowrap;">&#8358;300,000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 10 of 12</div>
    </div>
  </div>

  <!-- SLIDE 11: EXECUTION ROADMAP -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">10 | Delivery Roadmap</div>
        <div class="slide-title">4-Week Implementation Schedule</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-4">
        <div class="card card-accent">
          <div class="card-title">Week 1: Core</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Phase 1</div>
          <p class="card-desc">5-role RBAC, invite-only staff signup, multi-hub PostgreSQL ledger, and automated 3-rule pricing engine.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Week 2: Booking</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Phase 2</div>
          <p class="card-desc">Customer booking flow, Paystack checkout, automated waybill generation, and public live tracking page.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Week 3: Field Ops</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Phase 3</div>
          <p class="card-desc">Coordinator PIN/QR custody handshake, Stroller/Rocker PWA counters, 30-day route lock, and gated wallets.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Week 4: Launch</div>
          <div class="flow-step-num" style="text-align:left; margin-bottom:8px;">Phase 4</div>
          <p class="card-desc">48h missing-item automation, Termii SMS/OTP verification, Super Admin testing, staff training, and go-live.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
      <div>Slide 11 of 12</div>
    </div>
  </div>

  <!-- SLIDE 12: WARRANTY & ACCEPTANCE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">11 | Next Steps</div>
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
          <ul class="bullet-list">
            <li><strong>30-Day Critical Bug-Fix Warranty:</strong> Immediate remediation of any functional issues post-launch.</li>
            <li><strong>Hub Team Training:</strong> Guided walkthrough for Super Admin, Coordinators, Strollers, and Riders.</li>
            <li><strong>100% IP Ownership:</strong> Full source code and cloud repository ownership handed over upon completion.</li>
          </ul>
        </div>
        <div class="card card-navy" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">Mobilization &amp; Contact Details</div>
          <p class="card-desc" style="margin-bottom:10px;">Submit the 60% mobilization deposit (&#8358;450,000) to kick off Week 1 engineering:</p>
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
      <div>Sales Cowboy Marketing Solutions &bull; Phase 1 Lean Pilot Web MVP</div>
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
print("  Has 750,000 / 450,000 / 300,000:", all(x in all_text for x in ["750,000", "450,000", "300,000"]))
print("  Has em/en dash:", bool(re.search(r"[\u2013\u2014]", all_text)))
