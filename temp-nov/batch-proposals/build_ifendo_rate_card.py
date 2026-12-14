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

HTML_FILENAME = "ifendo-global-solutions-rate-card.html"
PDF_FILENAME = "Ifendo-Global-Solutions-Rate-Card.pdf"

html_out_path = os.path.join(PROPOSALS_DIR, HTML_FILENAME)
pdf_out_path = os.path.join(PROPOSALS_DIR, PDF_FILENAME)
public_pdf_path = os.path.join(WORKSPACE_DIR, "public", PDF_FILENAME)
out_pdf_path = os.path.join(WORKSPACE_DIR, "out", PDF_FILENAME)

html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Service Rate Card - Ifendo Global Solutions LTD | Sales Cowboy Marketing Solutions</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page {{
      size: A4 portrait;
      margin: 0;
    }}

    :root {{
      --navy: #0F172A;
      --navy-light: #1E293B;
      --accent: #D97706;
      --accent-dark: #B45309;
      --accent-light: #FEF3C7;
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
      background-color: #E2E8F0;
      color: var(--slate);
      -webkit-font-smoothing: antialiased;
      padding: 18px 0;
    }}

    .page {{
      width: 210mm;
      height: 296mm;
      margin: 0 auto;
      background: var(--white);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.18);
      overflow: hidden;
    }}

    /* Top Brand Banner */
    .header-banner {{
      background: linear-gradient(135deg, #090E1A 0%, #0F172A 65%, #1E293B 100%);
      color: var(--white);
      padding: 12mm 15mm 10mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 4px solid var(--accent);
    }}

    .brand-col {{
      display: flex;
      flex-direction: column;
      gap: 8px;
    }}

    .brand-logo-wrap {{
      display: flex;
      align-items: center;
      gap: 12px;
    }}

    .brand-logo-wrap img {{
      height: 42px;
      background: #FFFFFF;
      padding: 4px 8px;
      border-radius: 6px;
    }}

    .brand-name {{
      font-size: 15.5px;
      font-weight: 800;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      color: #FFFFFF;
    }}

    .brand-sub {{
      font-size: 11px;
      color: #CBD5E1;
      line-height: 1.5;
    }}

    .doc-col {{
      text-align: right;
    }}

    .doc-badge {{
      display: inline-block;
      background: rgba(217, 119, 6, 0.18);
      border: 1px solid var(--accent);
      color: #FCD34D;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      padding: 4px 12px;
      border-radius: 20px;
      margin-bottom: 7px;
    }}

    .doc-heading {{
      font-size: 30px;
      font-weight: 900;
      letter-spacing: -0.5px;
      color: #FFFFFF;
      line-height: 1;
    }}

    .doc-date {{
      font-size: 12px;
      color: #CBD5E1;
      margin-top: 5px;
      font-weight: 500;
    }}

    /* Body */
    .content {{
      padding: 9mm 15mm;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6.5mm;
    }}

    .client-bar {{
      background: var(--pearl);
      border: 1px solid var(--border);
      border-left: 4px solid var(--accent);
      border-radius: 8px;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }}

    .section-label {{
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: var(--accent-dark);
      margin-bottom: 3px;
    }}

    .client-name {{
      font-size: 18px;
      font-weight: 800;
      color: var(--navy);
    }}

    .client-meta {{
      text-align: right;
      font-size: 11.5px;
      color: var(--muted);
      line-height: 1.5;
    }}

    /* Rate Cards Grid */
    .pkg-card {{
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow: hidden;
      background: var(--white);
      box-shadow: 0 3px 8px -2px rgba(15, 23, 42, 0.05);
    }}

    .pkg-header {{
      background: var(--navy);
      color: #FFFFFF;
      padding: 13px 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }}

    .pkg-header-accent {{
      background: linear-gradient(135deg, #1E293B 0%, #0F172A 100%);
      border-bottom: 3px solid var(--accent);
    }}

    .pkg-title-wrap {{
      display: flex;
      flex-direction: column;
      gap: 2px;
    }}

    .pkg-tag {{
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #FCD34D;
    }}

    .pkg-title {{
      font-size: 16.5px;
      font-weight: 800;
      color: #FFFFFF;
    }}

    .pkg-price-wrap {{
      text-align: right;
    }}

    .pkg-price {{
      font-size: 24px;
      font-weight: 900;
      color: #FCD34D;
      line-height: 1.1;
    }}

    .pkg-cycle {{
      font-size: 10.5px;
      color: #CBD5E1;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }}

    .pkg-body {{
      padding: 14px 18px;
    }}

    .feature-grid {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px 18px;
    }}

    .feature-item {{
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 12.5px;
      color: #334155;
      line-height: 1.45;
    }}

    .check-dot {{
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--accent-light);
      color: var(--accent-dark);
      font-weight: 900;
      font-size: 10px;
      flex-shrink: 0;
      margin-top: 2px;
    }}

    /* Summary Table */
    .summary-table {{
      width: 100%;
      border-collapse: collapse;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
    }}

    .summary-table th {{
      background: #F1F5F9;
      color: var(--navy);
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      padding: 9px 14px;
      text-align: left;
      border-bottom: 1px solid var(--border);
    }}

    .summary-table td {{
      padding: 10px 14px;
      font-size: 12.5px;
      color: #334155;
      border-bottom: 1px solid var(--border);
    }}

    .summary-table tr:last-child td {{
      border-bottom: none;
    }}

    .right {{
      text-align: right;
    }}

    /* Payment Box */
    .payment-card {{
      background: var(--navy);
      color: #FFFFFF;
      border-radius: 10px;
      padding: 14px 18px;
      border-left: 5px solid var(--accent);
    }}

    .payment-title {{
      font-size: 10.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #FCD34D;
      margin-bottom: 8px;
    }}

    .bank-grid {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }}

    .bank-label {{
      font-size: 10px;
      color: #94A3B8;
      text-transform: uppercase;
      font-weight: 600;
      margin-bottom: 2px;
    }}

    .bank-val {{
      font-size: 12.5px;
      font-weight: 700;
      color: #FFFFFF;
    }}

    .notes-strip {{
      background: var(--pearl);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 14px;
      font-size: 11.5px;
      color: #475569;
      line-height: 1.5;
    }}

    /* Footer */
    .footer {{
      padding: 6mm 15mm;
      background: var(--pearl);
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10.5px;
      color: var(--muted);
    }}

    @media print {{
      body {{
        background: #FFFFFF;
        padding: 0;
      }}
      .page {{
        box-shadow: none;
        margin: 0;
      }}
    }}
  </style>
</head>
<body>
  <div class="page">
    <div>
      <div class="header-banner">
        <div class="brand-col">
          <div class="brand-logo-wrap">
            <img src="{logo_data_uri}" alt="Sales Cowboy Logo">
            <div class="brand-name">Sales Cowboy Marketing Solutions</div>
          </div>
          <div class="brand-sub">
            hello@salescowboy.com.ng &bull; +234 810 493 3232 &bull; salescowboy.com.ng
          </div>
        </div>
        <div class="doc-col">
          <div class="doc-badge">Official Service Rate Card</div>
          <div class="doc-heading">RATE CARD</div>
          <div class="doc-date">Date: December 14, 2026</div>
        </div>
      </div>

      <div class="content">
        <!-- Client Header -->
        <div class="client-bar">
          <div>
            <div class="section-label">Prepared Exclusively For</div>
            <div class="client-name">Ifendo Global Solutions LTD</div>
          </div>
          <div class="client-meta">
            <div><strong>Scope:</strong> Custom Website, CMS &amp; Monthly SEO</div>
            <div><strong>Currency:</strong> Nigerian Naira (NGN / &#8358;)</div>
          </div>
        </div>

        <!-- Package 1: Custom Website + Blog + CMS + Admin + 2 Emails + Hosting -->
        <div class="pkg-card">
          <div class="pkg-header pkg-header-accent">
            <div class="pkg-title-wrap">
              <div class="pkg-tag">Service 01 &bull; One-Time Development Package</div>
              <div class="pkg-title">Custom Website, Blog, CMS, Admin &amp; Hosting</div>
            </div>
            <div class="pkg-price-wrap">
              <div class="pkg-price">&#8358;200,000</div>
              <div class="pkg-cycle">One-Time Setup</div>
            </div>
          </div>
          <div class="pkg-body">
            <div class="feature-grid">
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>Custom Responsive Website:</strong> Fast, modern corporate website built for desktop, tablet, and mobile conversion.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>Integrated SEO Blog:</strong> Built-in blog section structured with clean URLs, categories, and article schema.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>CMS &amp; Admin Dashboard:</strong> Easy-to-use admin panel to publish/edit blog posts, pages, and inquiries without coding.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>2 Professional Emails:</strong> Two branded domain email accounts (e.g., info@ and admin@) configured for webmail &amp; mobile.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>Cloud Hosting &amp; SSL Included:</strong> High-speed cloud hosting setup with HTTPS security certificate for reliable uptime.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>WhatsApp &amp; Lead Capture:</strong> Direct inquiry forms, WhatsApp routing, and initial Google Search Console connection.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Package 2: Monthly SEO Services -->
        <div class="pkg-card">
          <div class="pkg-header pkg-header-accent">
            <div class="pkg-title-wrap">
              <div class="pkg-tag">Service 02 &bull; Ongoing Organic Growth Retainer</div>
              <div class="pkg-title">Monthly SEO &amp; Google Business Profile Management</div>
            </div>
            <div class="pkg-price-wrap">
              <div class="pkg-price">&#8358;100,000</div>
              <div class="pkg-cycle">Per Month</div>
            </div>
          </div>
          <div class="pkg-body">
            <div class="feature-grid">
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>2 SEO Blog Posts / Month:</strong> Keyword-researched, professionally written articles published directly to your CMS blog.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>Weekly GBP Management:</strong> Weekly Google Business Profile updates, photo uploads, offers, and review management.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>Local SEO Optimizations:</strong> Local keyword targeting, directory/citation consistency, and Google Map Pack ranking signals.</div>
              </div>
              <div class="feature-item">
                <span class="check-dot">&#10003;</span>
                <div><strong>Website SEO Optimization:</strong> Continuous on-page meta tuning, internal linking, speed checks, and Search Console indexing.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Table -->
        <table class="summary-table">
          <thead>
            <tr>
              <th style="width: 55%;">Itemized Rate Summary</th>
              <th style="width: 22%;">Billing Type</th>
              <th class="right" style="width: 23%;">Investment (NGN)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Custom Website + Blog + CMS + Admin + 2 Professional Emails + Hosting</strong></td>
              <td>One-Time Build</td>
              <td class="right"><strong>&#8358;200,000.00</strong></td>
            </tr>
            <tr>
              <td><strong>Monthly SEO Services</strong> (2 Blogs/mo, Weekly GBP, Local SEO &amp; Website SEO)</td>
              <td>Monthly Retainer</td>
              <td class="right"><strong>&#8358;100,000.00 / mo</strong></td>
            </tr>
          </tbody>
        </table>

        <!-- Bank Details -->
        <div class="payment-card">
          <div class="payment-title">Payment &amp; Mobilization Details</div>
          <div class="bank-grid">
            <div>
              <div class="bank-label">Bank Name</div>
              <div class="bank-val">GUARANTY TRUST BANK</div>
            </div>
            <div>
              <div class="bank-label">Account Name</div>
              <div class="bank-val">SALES COWBOY MARKETING SOLUTIONS</div>
            </div>
            <div>
              <div class="bank-label">Account Number</div>
              <div class="bank-val" style="color: #FCD34D; font-size: 15px; letter-spacing: 0.8px;">3006086291</div>
            </div>
          </div>
        </div>

        <div class="notes-strip">
          <strong>Terms:</strong> Website build is structured as 50% mobilization (&#8358;100,000) to commence and 50% balance (&#8358;100,000) upon handover (2 weeks delivery). Monthly SEO retainer (&#8358;100,000/mo) is billed upfront per monthly cycle. Rates valid for 30 days.
        </div>
      </div>
    </div>

    <div class="footer">
      <div><strong>Sales Cowboy Marketing Solutions</strong> &bull; Web Engineering, SEO &amp; Digital Growth</div>
      <div>Prepared for Ifendo Global Solutions LTD</div>
    </div>
  </div>
</body>
</html>
"""

with open(html_out_path, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"[OK] Written Rate Card HTML: {html_out_path}")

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

print(f"[OK] Compiled Rate Card PDF: {pdf_out_path}")

shutil.copy2(pdf_out_path, public_pdf_path)
shutil.copy2(pdf_out_path, out_pdf_path)
print(f"[OK] Copied {PDF_FILENAME} to public and out")

doc = fitz.open(pdf_out_path)
all_text = "\n".join([p.get_text() for p in doc])
print(f"[VERIFY] {PDF_FILENAME}: {len(doc)} page(s)")
print("  Has Ifendo Global Solutions LTD:", "ifendo global solutions ltd" in all_text.lower())
print("  Has 200,000 & 100,000:", "200,000" in all_text and "100,000" in all_text)
print("  Has Sales Cowboy MS:", "sales cowboy" in all_text.lower())
print("  Has Trade Infrastructure:", "trade infrastructure" in all_text.lower())
print("  Has em/en dash:", bool(re.search(r"[\u2013\u2014]", all_text)))
