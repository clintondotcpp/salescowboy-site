import os
import sys
import subprocess
import shutil
import base64
import json
import re
import fitz

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
WORKSPACE_DIR = r"c:\Users\nnamd\Desktop\salescowboy-site"
INVOICE_DIR = os.path.join(WORKSPACE_DIR, "temp-nov", "invoices")
os.makedirs(INVOICE_DIR, exist_ok=True)
LOGO_PATH = os.path.join(WORKSPACE_DIR, "public", "assets", "salescowboy-logo.png")

with open(LOGO_PATH, "rb") as f:
    logo_base64 = base64.b64encode(f.read()).decode("utf-8")
logo_data_uri = f"data:image/png;base64,{logo_base64}"

HTML_FILENAME = "big-deals-homes-professional-email-invoice.html"
PDF_FILENAME = "Big-Deals-Homes-Professional-Email-Invoice.pdf"

html_out_path = os.path.join(INVOICE_DIR, HTML_FILENAME)
pdf_out_path = os.path.join(INVOICE_DIR, PDF_FILENAME)
public_pdf_path = os.path.join(WORKSPACE_DIR, "public", PDF_FILENAME)
out_pdf_path = os.path.join(WORKSPACE_DIR, "out", PDF_FILENAME)

INVOICE_NO = "SC-2026-4810"
INVOICE_DATE = "November 30, 2026"
DUE_DATE = "December 7, 2026"

html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice {INVOICE_NO} - Big Deals Homes | Sales Cowboy Marketing Solutions</title>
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
      padding: 20px 0;
    }}

    .page {{
      width: 210mm;
      height: 296mm;
      margin: 0 auto;
      background: var(--white);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.15);
      overflow: hidden;
    }}

    /* Top Brand Banner */
    .header-banner {{
      background: linear-gradient(135deg, #090E1A 0%, #0F172A 65%, #1E293B 100%);
      color: var(--white);
      padding: 14mm 16mm 12mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 4px solid var(--accent);
    }}

    .brand-col {{
      display: flex;
      flex-direction: column;
      gap: 10px;
    }}

    .brand-logo-wrap {{
      display: flex;
      align-items: center;
      gap: 12px;
    }}

    .brand-logo-wrap img {{
      height: 44px;
      background: #FFFFFF;
      padding: 4px 8px;
      border-radius: 6px;
    }}

    .brand-name {{
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      color: #FFFFFF;
    }}

    .brand-sub {{
      font-size: 11.5px;
      color: #CBD5E1;
      line-height: 1.5;
      max-width: 290px;
    }}

    .invoice-title-col {{
      text-align: right;
    }}

    .invoice-badge {{
      display: inline-block;
      background: rgba(217, 119, 6, 0.18);
      border: 1px solid var(--accent);
      color: #FCD34D;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      padding: 4px 12px;
      border-radius: 20px;
      margin-bottom: 8px;
    }}

    .invoice-heading {{
      font-size: 34px;
      font-weight: 900;
      letter-spacing: -0.5px;
      color: #FFFFFF;
      line-height: 1;
    }}

    .invoice-no {{
      font-size: 13px;
      font-weight: 600;
      color: #CBD5E1;
      margin-top: 6px;
    }}

    /* Body Content */
    .content {{
      padding: 12mm 16mm;
      flex: 1;
    }}

    .meta-grid {{
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 24px;
      margin-bottom: 10mm;
      padding-bottom: 8mm;
      border-bottom: 1px solid var(--border);
    }}

    .section-label {{
      font-size: 10.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: var(--accent-dark);
      margin-bottom: 6px;
    }}

    .client-name {{
      font-size: 20px;
      font-weight: 800;
      color: var(--navy);
      margin-bottom: 4px;
    }}

    .client-detail {{
      font-size: 12.5px;
      color: var(--muted);
      line-height: 1.5;
    }}

    .meta-table {{
      width: 100%;
      border-collapse: collapse;
    }}

    .meta-table td {{
      padding: 5px 0;
      font-size: 12.5px;
    }}

    .meta-table td:first-child {{
      color: var(--muted);
      font-weight: 600;
    }}

    .meta-table td:last-child {{
      text-align: right;
      color: var(--navy);
      font-weight: 700;
    }}

    .status-pill {{
      display: inline-block;
      background: var(--accent-light);
      color: var(--accent-dark);
      font-size: 11px;
      font-weight: 800;
      padding: 2px 10px;
      border-radius: 12px;
      text-transform: uppercase;
    }}

    /* Line Items Table */
    .items-table {{
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8mm;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
    }}

    .items-table thead {{
      background: var(--navy);
      color: #FFFFFF;
    }}

    .items-table th {{
      padding: 12px 16px;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      text-align: left;
    }}

    .items-table th.right,
    .items-table td.right {{
      text-align: right;
    }}

    .items-table th.center,
    .items-table td.center {{
      text-align: center;
    }}

    .items-table td {{
      padding: 16px;
      font-size: 13px;
      color: var(--slate);
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }}

    .item-title {{
      font-size: 14.5px;
      font-weight: 700;
      color: var(--navy);
      margin-bottom: 5px;
    }}

    .item-desc {{
      font-size: 12.5px;
      color: var(--muted);
      line-height: 1.5;
    }}

    /* Totals Box */
    .totals-row {{
      display: flex;
      justify-content: flex-end;
      margin-bottom: 10mm;
    }}

    .totals-box {{
      width: 280px;
      background: var(--pearl);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 18px;
    }}

    .totals-line {{
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: var(--muted);
      padding: 5px 0;
    }}

    .totals-line strong {{
      color: var(--navy);
    }}

    .totals-grand {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 2px solid var(--navy);
      margin-top: 8px;
      padding-top: 10px;
      font-size: 15px;
      font-weight: 800;
      color: var(--navy);
    }}

    .totals-grand .amount {{
      font-size: 22px;
      font-weight: 900;
      color: var(--accent-dark);
    }}

    /* Payment Details Card */
    .payment-card {{
      background: var(--navy);
      color: #FFFFFF;
      border-radius: 10px;
      padding: 18px 22px;
      border-left: 5px solid var(--accent);
      margin-bottom: 8mm;
    }}

    .payment-title {{
      font-size: 11.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #FCD34D;
      margin-bottom: 10px;
    }}

    .bank-grid {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }}

    .bank-label {{
      font-size: 10.5px;
      color: #94A3B8;
      text-transform: uppercase;
      font-weight: 600;
      margin-bottom: 3px;
    }}

    .bank-val {{
      font-size: 13.5px;
      font-weight: 700;
      color: #FFFFFF;
    }}

    .notes-box {{
      background: var(--pearl);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 18px;
    }}

    .notes-list {{
      list-style: none;
      margin-top: 6px;
    }}

    .notes-list li {{
      font-size: 12px;
      color: #475569;
      line-height: 1.55;
      margin-bottom: 4px;
      padding-left: 14px;
      position: relative;
    }}

    .notes-list li::before {{
      content: "\\2022";
      color: var(--accent);
      font-weight: 900;
      position: absolute;
      left: 0;
    }}

    /* Footer */
    .footer {{
      padding: 8mm 16mm;
      background: var(--pearl);
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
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
            36, Arochukwu Street, Uratta East, Owerri North, Imo<br>
            hello@salescowboy.com.ng &bull; +234 810 493 3232 &bull; salescowboy.com.ng
          </div>
        </div>
        <div class="invoice-title-col">
          <div class="invoice-badge">Official Commercial Invoice</div>
          <div class="invoice-heading">INVOICE</div>
          <div class="invoice-no">#{INVOICE_NO}</div>
        </div>
      </div>

      <div class="content">
        <div class="meta-grid">
          <div>
            <div class="section-label">Billed To</div>
            <div class="client-name">Big Deals Homes</div>
            <div class="client-detail">
              Client Account: Big Deals Homes<br>
              Service Category: Professional Business Email Provisioning
            </div>
          </div>
          <div>
            <div class="section-label">Invoice Summary</div>
            <table class="meta-table">
              <tr>
                <td>Invoice Number:</td>
                <td>{INVOICE_NO}</td>
              </tr>
              <tr>
                <td>Issue Date:</td>
                <td>{INVOICE_DATE}</td>
              </tr>
              <tr>
                <td>Payment Due Date:</td>
                <td>{DUE_DATE}</td>
              </tr>
              <tr>
                <td>Status:</td>
                <td><span class="status-pill">Unpaid / Due</span></td>
              </tr>
            </table>
          </div>
        </div>

        <table class="items-table">
          <thead>
            <tr>
              <th style="width: 58%;">Service Description</th>
              <th class="center" style="width: 10%;">Qty</th>
              <th class="right" style="width: 16%;">Unit Rate</th>
              <th class="right" style="width: 16%;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div class="item-title">Professional Business Email Setup &amp; Configuration</div>
                <div class="item-desc">
                  Custom branded business email account provisioning for Big Deals Homes, including domain DNS configuration (MX, SPF, DKIM records), webmail access setup, and mobile/desktop mail client integration.
                </div>
              </td>
              <td class="center">1</td>
              <td class="right">&#8358;10,000.00</td>
              <td class="right"><strong>&#8358;10,000.00</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="totals-row">
          <div class="totals-box">
            <div class="totals-line">
              <span>Subtotal</span>
              <strong>&#8358;10,000.00</strong>
            </div>
            <div class="totals-line">
              <span>Tax / VAT (0%)</span>
              <strong>&#8358;0.00</strong>
            </div>
            <div class="totals-grand">
              <span>Total Amount Due</span>
              <span class="amount">&#8358;10,000.00</span>
            </div>
          </div>
        </div>

        <div class="payment-card">
          <div class="payment-title">Bank Transfer Payment Details</div>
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
              <div class="bank-val" style="color: #FCD34D; font-size: 16px; letter-spacing: 1px;">3006086291</div>
            </div>
          </div>
        </div>

        <div class="notes-box">
          <div class="section-label">Terms &amp; Notes</div>
          <ul class="notes-list">
            <li>Please reference Invoice Number <strong>{INVOICE_NO}</strong> when making your bank transfer.</li>
            <li>Email provisioning and DNS verification commence immediately upon payment confirmation.</li>
            <li>Kindly send payment receipt via WhatsApp (+234 810 493 3232) or email (hello@salescowboy.com.ng).</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer">
      <div><strong>Sales Cowboy Marketing Solutions</strong> &bull; Digital Marketing &amp; Software Engineering</div>
      <div>Thank you for your business!</div>
    </div>
  </div>
</body>
</html>
"""

with open(html_out_path, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"[OK] Written Invoice HTML: {html_out_path}")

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

print(f"[OK] Compiled Invoice PDF: {pdf_out_path}")

shutil.copy2(pdf_out_path, public_pdf_path)
shutil.copy2(pdf_out_path, out_pdf_path)
print(f"[OK] Copied {PDF_FILENAME} to public and out")

doc = fitz.open(pdf_out_path)
all_text = "\n".join([p.get_text() for p in doc])
print(f"[VERIFY] {PDF_FILENAME}: {len(doc)} page(s)")
print("  Has Big Deals Homes:", "big deals homes" in all_text.lower())
print("  Has 10,000:", "10,000" in all_text)
print("  Has GTBank 3006086291:", "3006086291" in all_text)
print("  Has Trade Infrastructure:", "trade infrastructure" in all_text.lower())
print("  Has em/en dash:", bool(re.search(r"[\u2013\u2014]", all_text)))

# Also generate the shareable web invoice link compatible with app/invoice/page.tsx
web_state = {
    "invoiceNumber": INVOICE_NO,
    "invoiceDate": "2026-11-30",
    "dueDate": "2026-12-07",
    "senderName": "Sales Cowboy Marketing Solutions",
    "senderAddress": "36, Arochukwu Street, Uratta East, Owerri North, Imo",
    "senderEmail": "hello@salescowboy.com.ng",
    "senderPhone": "+234 810 493 3232",
    "senderWebsite": "salescowboy.com.ng",
    "clientName": "Big Deals Homes",
    "clientContact": "",
    "clientAddress": "",
    "clientEmail": "",
    "clientPhone": "",
    "items": [
        {
            "id": "1",
            "description": "Professional Business Email Setup & Configuration (Custom branded email account provisioning, DNS/MX/SPF/DKIM record setup, webmail & mobile mail client configuration)",
            "quantity": 1,
            "rate": 10000
        }
    ],
    "currency": "\u20a6",
    "taxRate": 0,
    "discount": 0,
    "includeTax": False,
    "paymentInfo": "Bank Name: GUARANTY TRUST BANK\nAccount Name: SALES COWBOY MARKETING SOLUTIONS\nAccount Number: 3006086291",
    "notes": f"1. Please reference Invoice Number {INVOICE_NO} when making payment.\n2. Email setup and DNS configuration commence immediately upon payment confirmation.\n3. Send proof of payment via WhatsApp (+234 810 493 3232) or hello@salescowboy.com.ng."
}
encoded = base64.b64encode(json.dumps(web_state).encode("utf-8")).decode("ascii")
print(f"[WEB_LINK] https://salescowboy.com.ng/invoice?data={encoded}&mode=view")
