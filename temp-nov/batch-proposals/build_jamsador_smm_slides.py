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

HTML_FILENAME = "jamsador-social-media-management-plans-slide-deck.html"
PDF_FILENAME = "Jamsador-Social-Media-Management-Plans-Proposal.pdf"

html_out_path = os.path.join(PROPOSALS_DIR, HTML_FILENAME)
pdf_out_path = os.path.join(PROPOSALS_DIR, PDF_FILENAME)
public_pdf_path = os.path.join(WORKSPACE_DIR, "public", PDF_FILENAME)
out_pdf_path = os.path.join(WORKSPACE_DIR, "out", PDF_FILENAME)

html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jamsador Social Media Management Plans - Sales Cowboy Marketing Solutions</title>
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
      font-size: 40px;
      font-weight: 900;
      line-height: 1.15;
      color: #FFFFFF;
      margin-bottom: 14px;
      max-width: 900px;
    }}

    .cover-subtitle {{
      font-size: 18px;
      color: #CBD5E1;
      font-weight: 400;
      max-width: 820px;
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
      gap: 24px;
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
      padding: 22px 24px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04);
    }}

    .card-accent {{
      border-top: 4px solid var(--accent);
    }}

    .card-navy {{
      border-top: 4px solid var(--navy);
    }}

    .card-featured {{
      background: var(--navy);
      color: #FFFFFF;
      border: 2px solid var(--accent);
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.25);
    }}

    .card-title {{
      font-size: 18px;
      font-weight: 700;
      color: var(--navy);
      margin-bottom: 10px;
    }}

    .card-desc {{
      font-size: 14px;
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
      font-size: 14px;
      color: #334155;
      line-height: 1.55;
      margin-bottom: 8px;
    }}

    .bullet-list li::before {{
      content: "\\2022";
      color: var(--accent);
      font-size: 20px;
      position: absolute;
      left: 0;
      top: -2px;
    }}

    .bullet-list-dark li {{
      color: #E2E8F0;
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
      background: var(--navy);
      color: #FFFFFF;
      font-size: 13px;
      font-weight: 700;
      padding: 13px 16px;
      text-align: left;
    }}

    .scanty-table td {{
      padding: 12px 16px;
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
      padding: 3px 10px;
      border-radius: 4px;
    }}

    .highlight-banner {{
      background: var(--navy);
      color: #FFFFFF;
      padding: 16px 22px;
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
      padding: 26px;
      text-align: center;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }}

    .price-amount {{
      font-size: 44px;
      font-weight: 900;
      color: #FCD34D;
      letter-spacing: -1px;
      margin: 10px 0 4px;
    }}

    .plan-price-lg {{
      font-size: 30px;
      font-weight: 900;
      color: var(--navy);
      margin: 10px 0 4px;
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
    <div class="toolbar-title">Jamsador Social Media Management Plans - Slide Deck (9 Slides)</div>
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
      <div class="cover-tag">Social Media Retainer Proposal</div>
    </div>
    <div class="cover-center">
      <div class="cover-category">Brand Visibility &amp; Digital Content Management</div>
      <h1 class="cover-title">Social Media Management Plans for Jamsador</h1>
      <p class="cover-subtitle">Three Flexible Monthly Retainer Packages Designed to Build Brand Authority, Showcase Wholesale Offers, and Drive Consistent Inbound Inquiries.</p>
    </div>
    <div class="cover-footer">
      <div>
        <div class="cover-meta-label">Prepared For</div>
        <div class="cover-meta-val">Jamsador Distribution &amp; Market Solutions</div>
      </div>
      <div>
        <div class="cover-meta-label">Available Plans</div>
        <div class="cover-meta-val">&#8358;50k &bull; &#8358;100k &bull; &#8358;150k / Month</div>
      </div>
      <div>
        <div class="cover-meta-label">Date</div>
        <div class="cover-meta-val">December 1, 2026</div>
      </div>
      <div>
        <div class="cover-meta-label">Prepared By</div>
        <div class="cover-meta-val">Sales Cowboy Marketing Solutions</div>
      </div>
    </div>
  </div>

  <!-- SLIDE 2: STRATEGIC OBJECTIVE -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">01 | Strategic Objective</div>
        <div class="slide-title">Turning Social Media Into a B2B &amp; Retail Trust Engine</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-accent">
          <div class="card-title">Consistent Brand Authority</div>
          <p class="card-desc">Maintain an active, polished digital presence so distributors, retailers, and buyers immediately trust Jamsador when they search online.</p>
        </div>
        <div class="card card-navy">
          <div class="card-title">Product &amp; Offer Visibility</div>
          <p class="card-desc">Regularly spotlight fast-moving inventory, bulk wholesale deals, and new stock arrivals with high-impact graphics and short-form video.</p>
        </div>
        <div class="card card-accent">
          <div class="card-title">Direct Sales Inquiries</div>
          <p class="card-desc">Convert social engagement into measurable business leads by routing comments and DMs straight to your WhatsApp or sales team.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 2 of 9</div>
    </div>
  </div>

  <!-- SLIDE 3: 3-TIER PACKAGE OVERVIEW -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">02 | Monthly Retainer Options</div>
        <div class="slide-title">Choose Your Growth Pace</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-3">
        <div class="card card-navy">
          <div class="badge-accent" style="margin-bottom:8px;">Plan 1 &bull; Starter</div>
          <div class="card-title" style="margin-bottom:4px;">Starter Visibility</div>
          <div class="plan-price-lg">&#8358;50,000 <span style="font-size:13px; font-weight:600; color:var(--muted);">/ mo</span></div>
          <div style="font-size:14px; font-weight:700; color:var(--accent-dark); margin-bottom:12px;">3 Posts Per Week (~12/month)</div>
          <p class="card-desc">Ideal for keeping Jamsador active, credible, and consistently visible every week across 2 core platforms.</p>
        </div>

        <div class="card-featured">
          <div class="badge-accent" style="margin-bottom:8px; background:var(--accent); color:#FFFFFF;">Plan 2 &bull; Most Popular</div>
          <div class="card-title" style="color:#FFFFFF; margin-bottom:4px;">Growth Authority</div>
          <div style="font-size:30px; font-weight:900; color:#FCD34D; margin:10px 0 4px;">&#8358;100,000 <span style="font-size:13px; font-weight:600; color:#CBD5E1;">/ mo</span></div>
          <div style="font-size:14px; font-weight:700; color:#FCD34D; margin-bottom:12px;">5 Posts Per Week (~20/month)</div>
          <p style="font-size:14px; color:#E2E8F0; line-height:1.55;">Weekday consistency combining graphics, carousels, short-form Reels, and active DM inquiry routing.</p>
        </div>

        <div class="card card-accent">
          <div class="badge-accent" style="margin-bottom:8px;">Plan 3 &bull; Full Scale</div>
          <div class="card-title" style="margin-bottom:4px;">Market Dominance</div>
          <div class="plan-price-lg">&#8358;150,000 <span style="font-size:13px; font-weight:600; color:var(--muted);">/ mo</span></div>
          <div style="font-size:14px; font-weight:700; color:var(--accent-dark); margin-bottom:12px;">7 - 8 Posts Per Week (~28 - 32/mo)</div>
          <p class="card-desc">Daily high-frequency presence with Reels, multi-platform reach, priority engagement, and paid ad setup.</p>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 3 of 9</div>
    </div>
  </div>

  <!-- SLIDE 4: PLAN 1 - 50K -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">03 | Plan 1 Breakdown</div>
        <div class="slide-title">Starter Visibility Plan - &#8358;50,000 / Month</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="price-box">
          <div style="font-size:12.5px; text-transform:uppercase; letter-spacing:1.5px; color:#94A3B8; font-weight:700;">Monthly Investment</div>
          <div class="price-amount">&#8358;50,000</div>
          <div style="font-size:16px; font-weight:700; color:#FFFFFF; margin-top:4px;">3 Posts Per Week (~12 Posts / Month)</div>
          <div style="font-size:13px; color:#CBD5E1; margin-top:10px;">Built for steady weekly presence and brand credibility.</div>
        </div>
        <div class="card card-accent" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">What Is Included</div>
          <ul class="bullet-list">
            <li><strong>3 Branded Posts Weekly:</strong> Custom-designed product flyers, wholesale promos, and brand updates.</li>
            <li><strong>Copywriting &amp; Hashtags:</strong> Engaging captions tailored to Nigerian buyers and B2B partners.</li>
            <li><strong>2 Core Platforms:</strong> Managed publishing across Facebook and Instagram.</li>
            <li><strong>Monthly Content Calendar:</strong> Planned schedule submitted ahead for quick approval.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 4 of 9</div>
    </div>
  </div>

  <!-- SLIDE 5: PLAN 2 - 100K -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">04 | Plan 2 Breakdown</div>
        <div class="slide-title">Growth Authority Plan - &#8358;100,000 / Month</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="price-box">
          <div style="font-size:12.5px; text-transform:uppercase; letter-spacing:1.5px; color:#FCD34D; font-weight:700;">Recommended Plan</div>
          <div class="price-amount">&#8358;100,000</div>
          <div style="font-size:16px; font-weight:700; color:#FFFFFF; margin-top:4px;">5 Posts Per Week (~20 Posts / Month)</div>
          <div style="font-size:13px; color:#CBD5E1; margin-top:10px;">Monday-to-Friday momentum with short-form video and lead routing.</div>
        </div>
        <div class="card card-accent" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">What Is Included</div>
          <ul class="bullet-list">
            <li><strong>5 Posts Weekly:</strong> Rich mix of branded graphics, multi-slide carousels, and 4 short-form Reels/month.</li>
            <li><strong>3 Platforms Managed:</strong> Instagram, Facebook, plus LinkedIn or TikTok.</li>
            <li><strong>Community &amp; DM Routing:</strong> Active comment replies and direct handoff of buyer inquiries to WhatsApp.</li>
            <li><strong>Monthly Analytics Report:</strong> Clear summary of reach, engagement, and top-performing content.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 5 of 9</div>
    </div>
  </div>

  <!-- SLIDE 6: PLAN 3 - 150K -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">05 | Plan 3 Breakdown</div>
        <div class="slide-title">Market Dominance Plan - &#8358;150,000 / Month</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="price-box">
          <div style="font-size:12.5px; text-transform:uppercase; letter-spacing:1.5px; color:#94A3B8; font-weight:700;">Maximum Velocity</div>
          <div class="price-amount">&#8358;150,000</div>
          <div style="font-size:16px; font-weight:700; color:#FFFFFF; margin-top:4px;">7 - 8 Posts Per Week (~28 - 32 / Month)</div>
          <div style="font-size:13px; color:#CBD5E1; margin-top:10px;">Daily brand presence engineered for rapid audience growth and sales.</div>
        </div>
        <div class="card card-accent" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">What Is Included</div>
          <ul class="bullet-list">
            <li><strong>7 - 8 Posts Weekly:</strong> Daily graphics, carousels, 8 edited Reels/TikToks per month, plus story updates.</li>
            <li><strong>Up to 4 Platforms:</strong> Instagram, Facebook, TikTok, and LinkedIn managed seamlessly.</li>
            <li><strong>Paid Ads Setup Included:</strong> Meta/TikTok ad campaign setup and targeting (ad spend billed directly by platform).</li>
            <li><strong>Priority Management &amp; Bi-Weekly Sync:</strong> Faster DM response, trend monitoring, and detailed ROI reporting.</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 6 of 9</div>
    </div>
  </div>

  <!-- SLIDE 7: SIDE-BY-SIDE COMPARISON MATRIX -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">06 | Plan Comparison</div>
        <div class="slide-title">Side-by-Side Deliverables Matrix</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <table class="scanty-table">
        <thead>
          <tr>
            <th style="width: 34%;">Deliverable / Feature</th>
            <th style="width: 22%;">Starter (&#8358;50,000)</th>
            <th style="width: 22%;">Growth (&#8358;100,000)</th>
            <th style="width: 22%;">Dominance (&#8358;150,000)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Weekly Posting Frequency</strong></td>
            <td><strong>3 Posts / Week</strong></td>
            <td><strong>5 Posts / Week</strong></td>
            <td><strong>7 - 8 Posts / Week</strong></td>
          </tr>
          <tr>
            <td><strong>Monthly Post Volume</strong></td>
            <td>~12 Posts / Month</td>
            <td>~20 Posts / Month</td>
            <td>~28 - 32 Posts / Month</td>
          </tr>
          <tr>
            <td><strong>Short-Form Video / Reels Editing</strong></td>
            <td>Optional Add-On</td>
            <td>4 Reels / Month</td>
            <td>8 Reels / Month</td>
          </tr>
          <tr>
            <td><strong>Platforms Managed</strong></td>
            <td>2 Platforms</td>
            <td>3 Platforms</td>
            <td>Up to 4 Platforms</td>
          </tr>
          <tr>
            <td><strong>Comment &amp; DM Lead Routing</strong></td>
            <td>Basic Monitoring</td>
            <td>Active Daily Routing</td>
            <td>Priority Management</td>
          </tr>
          <tr>
            <td><strong>Paid Ads Campaign Setup</strong></td>
            <td>-</td>
            <td>-</td>
            <td><span class="badge-accent">Included</span></td>
          </tr>
          <tr>
            <td><strong>Performance Reporting</strong></td>
            <td>Quarterly Summary</td>
            <td>Monthly Report</td>
            <td>Bi-Weekly + Monthly ROI</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 7 of 9</div>
    </div>
  </div>

  <!-- SLIDE 8: MONTHLY EXECUTION WORKFLOW -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">07 | How We Work</div>
        <div class="slide-title">Streamlined Monthly Execution Workflow</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="flow-row">
        <div class="flow-step">
          <div class="flow-step-num">Step 1</div>
          <div class="flow-step-title">Content Calendar</div>
          <div class="flow-step-desc">We plan monthly themes around Jamsador products, promos, and industry insights.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 2</div>
          <div class="flow-step-title">Design &amp; Approval</div>
          <div class="flow-step-desc">Graphics, edited Reels, and captions are shared in batches for fast sign-off.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 3</div>
          <div class="flow-step-title">Publish &amp; Engage</div>
          <div class="flow-step-desc">Scheduled posting at peak hours with active audience engagement and lead routing.</div>
        </div>
        <div class="flow-arrow">&rarr;</div>
        <div class="flow-step">
          <div class="flow-step-num">Step 4</div>
          <div class="flow-step-title">Review &amp; Optimize</div>
          <div class="flow-step-desc">Monthly metrics review to double down on content that drives the most inquiries.</div>
        </div>
      </div>
      <div class="highlight-banner">
        <div><strong>Note on Media &amp; Ad Spend:</strong> Client shares raw product photos/clips via WhatsApp or Drive; paid ad budgets (when boosting) are funded directly by the client.</div>
        <div class="badge-accent">100% Transparent</div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 8 of 9</div>
    </div>
  </div>

  <!-- SLIDE 9: NEXT STEPS & ONBOARDING -->
  <div class="slide">
    <div class="slide-header">
      <div class="header-left">
        <div class="slide-num">08 | Getting Started</div>
        <div class="slide-title">Activate Your Jamsador Plan Today</div>
      </div>
      <div class="header-right">
        <img src="{logo_data_uri}" alt="Logo">
      </div>
    </div>
    <div class="slide-body">
      <div class="grid-2">
        <div class="card card-accent">
          <div class="card-title">Simple 3-Step Onboarding</div>
          <ul class="bullet-list">
            <li><strong>1. Select Your Tier:</strong> Choose &#8358;50,000 (3/wk), &#8358;100,000 (5/wk), or &#8358;150,000 (7 - 8/wk).</li>
            <li><strong>2. Share Brand Assets:</strong> Send logo files, product photos, and social page access.</li>
            <li><strong>3. Go Live in 72 Hours:</strong> First content batch delivered and publishing starts within 3 business days.</li>
          </ul>
        </div>
        <div class="card card-navy" style="display:flex; flex-direction:column; justify-content:center;">
          <div class="card-title">Payment &amp; Contact Details</div>
          <p class="card-desc" style="margin-bottom:12px;">Monthly retainer is payable upfront prior to each billing cycle:</p>
          <div style="background:var(--navy); color:#FFFFFF; padding:14px 18px; border-radius:8px; border-left:4px solid var(--accent); font-size:13px; line-height:1.6;">
            <div><strong>Bank:</strong> GUARANTY TRUST BANK</div>
            <div><strong>Account Name:</strong> SALES COWBOY MARKETING SOLUTIONS</div>
            <div><strong>Account Number:</strong> <span style="color:#FCD34D; font-weight:800; font-size:15px;">3006086291</span></div>
          </div>
          <div style="margin-top:12px; font-size:12.5px; color:var(--muted); font-weight:600;">
            hello@salescowboy.com.ng &bull; +234 810 493 3232 &bull; salescowboy.com.ng
          </div>
        </div>
      </div>
    </div>
    <div class="slide-footer">
      <div>Sales Cowboy Marketing Solutions &bull; Prepared for Jamsador</div>
      <div>Slide 9 of 9</div>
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
print("  Has Jamsador:", "jamsador" in all_text.lower())
print("  Has 50,000 / 100,000 / 150,000:", all(x in all_text for x in ["50,000", "100,000", "150,000"]))
print("  Has em/en dash:", bool(re.search(r"[\u2013\u2014]", all_text)))
