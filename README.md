# Hilti Applicator Services — Website & Platform

A modern, production-oriented website for **Hilti Applicator Services**, based in Housing Board Colony, Boirdadar, Chhattisgarh 496001, India.

Built with React 19, TypeScript, Vite, Tailwind CSS, and React Router.

---

## 1. Business Configuration & Single Source of Truth

All business information is managed in one central file:
```
src/config/business.ts
```

This includes:
- **Business Name:** `Hilti Applicator Services`
- **Address:** `Housing Board Colony, Boirdadar, Chhattisgarh 496001, India`
- **Phone:** `+91 1234567891` (clickable `tel:` links)
- **Email:** `shrivastavaajay02@yahoo.com` (clickable `mailto:` links)
- **Operating Schedule:** Saturday–Thursday, 9:00 AM – 6:00 PM IST
- **Closed Day:** Friday (Strictly closed across the application)
- **Timezone:** `Asia/Kolkata`
- **Service Categories:** 8 proposed service categories, each with an `isActive` toggle.
- **Gallery Items:** Demonstration references clearly flagged with `isDemonstration: true`.

---

## 2. Visual Design System

The visual identity follows an industrial engineering aesthetic:
- **Primary Red:** `#E31E24`
- **Deep Black:** `#111111`
- **Charcoal:** `#202020`
- **White:** `#FFFFFF`
- **Light Surface:** `#F5F5F5`
- **Muted Grey:** `#737373`
- **Border Grey:** `#E5E5E5`
- **Typography:** Manrope (headings) & Inter (body)
- **Anti-Slop Discipline:** Zero-pill metadata tags, no mechanical comment prefixes, no fake ratings or artificial badges.

---

## 3. Site Routes

1. `/` — Homepage (Industrial hero, proposed services, why choose us, target sectors, 4-step workflow, demonstration gallery preview, FAQs, contact CTA)
2. `/about` — About Us (Engineering approach, site safety, substrate verification, regional focus)
3. `/services` — Proposed Services Listing (Searchable, filterable, with technical suitability disclaimer)
4. `/services/:slug` — Individual Service Detail pages (Chemical Anchoring, Mechanical Anchoring, Rebar Fixing, Core Drilling, Firestop, Fastening, Industrial Support, On-Site Assistance)
5. `/projects` — Application Gallery (Category filters, accessible lightbox modal with keyboard navigation)
6. `/contact` — Contact & Quotation Request (2-column layout, live operating hours status, responsive quotation form with preselection)
7. `/privacy-policy` — Transparent privacy policy regarding enquiry data
8. `/terms` — Terms & Conditions (Engineering assessment requirements and trademark disclaimers)
9. `/*` — Custom 404 page

---

## 4. Local Development & Build

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
The application will be accessible on `http://localhost:3000`.

### Type-Check & Lint
```bash
npm run lint
```

### Production Build
```bash
npm run build
```

---

## 5. Contact Form Integration Guide

The quotation form in `src/components/forms/QuotationForm.tsx` includes:
- Client-side validation for required fields (full name, phone, service, location, description, consent).
- Anti-spam honeypot field (`websiteHp`).
- Direct fallback button opening pre-filled emails to `shrivastavaajay02@yahoo.com`.
- Automatic query parameter preselection (`/contact?service=chemical-anchoring`).

### Connecting a Backend or Serverless Email API:
To connect an email service like Resend, SendGrid, or Nodemailer:
1. Create a server endpoint (e.g. `POST /api/quotation`).
2. Replace the simulated submission in `handleSubmit` with a `fetch('/api/quotation', { method: 'POST', body: JSON.stringify(formData) })`.
3. Store any API keys strictly in server-side environment variables (`.env`).
