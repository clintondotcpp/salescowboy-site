-- Add sales-page conversion fields (What's Inside highlights & Who This Is For) to ebooks
ALTER TABLE ebooks ADD COLUMN highlights TEXT DEFAULT '';
ALTER TABLE ebooks ADD COLUMN who_is_it_for TEXT DEFAULT '';

UPDATE ebooks
SET
  highlights = 'Build an automated 3-second WhatsApp AI sales concierge using Official Meta Cloud API & Gemini' || char(10) ||
    'Turn Meta & Instagram ads directly into qualified WhatsApp conversations with zero missed leads' || char(10) ||
    'Send instant Paystack payment links inside WhatsApp and verify orders automatically' || char(10) ||
    'Run compliant 0-60 day follow-up sequences with 1-tap Stop buttons to keep your Meta rating Green',
  who_is_it_for = 'Nigerian founders & agencies tired of losing paid leads to slow manual WhatsApp replies' || char(10) ||
    'Real estate, hospitality, e-commerce & service businesses selling high-ticket offers' || char(10) ||
    'Sales teams who want 24/7 lead qualification and automated follow-ups without hiring more reps'
WHERE slug = 'whatsapp-ai-sales-playbook-nigeria' AND highlights = '';

UPDATE ebooks
SET
  highlights = 'Complete Google Business Profile optimization checklist for Lagos, Abuja, Port Harcourt & Owerri' || char(10) ||
    'High-intent Nigerian commercial keyword map that captures buyers ready to pay today' || char(10) ||
    'Local landing page architecture and JSON-LD schema setup that outranks bigger competitors' || char(10) ||
    'Weekly 30-minute review & GBP posting routine to lock in Top-3 Google Map Pack rankings',
  who_is_it_for = 'Local Nigerian businesses tired of burning cash on ads with zero organic search traffic' || char(10) ||
    'Clinics, hotels, real estate firms, law/consulting practices, and agencies' || char(10) ||
    'Founders who want a 24/7 inbound Google lead engine that compounds every month'
WHERE slug = 'nigerian-local-seo-google-maps-blueprint' AND highlights = '';

UPDATE ebooks
SET
  highlights = 'Eliminate 15-20% Booking.com & Airbnb commissions with your own direct booking funnel' || char(10) ||
    'Accept Nigerian debit cards, instant transfers & USSD via Paystack straight into your bank' || char(10) ||
    'Deploy a 24/7 WhatsApp AI room concierge that quotes rates, shares photos & confirms dates' || char(10) ||
    'Fill empty mid-week rooms using Google Hotel Search, local maps SEO & automated guest remarketing',
  who_is_it_for = 'Boutique hotel owners and general managers across Nigeria' || char(10) ||
    'Shortlet & serviced apartment operators managing 1 to 50+ units' || char(10) ||
    'Hospitality brands ready to own their guest database and stop paying middleman commissions'
WHERE slug = 'direct-booking-playbook-hotels-shortlets' AND highlights = '';

