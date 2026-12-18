# SEO and Accessibility Report — KatMine Technology Pvt. Ltd.

## 1. SEO & Structured Data Implementation

- **Unique Dynamic Page Titles & Meta Descriptions:** `src/context/RouterContext.tsx` updates `<title>`, `<meta name="description">`, `<meta property="og:title">`, `<meta property="og:description">`, `<meta name="twitter:title">`, `<meta name="twitter:description">`, `<meta property="og:url">`, and `<link rel="canonical">` dynamically for all 24 routes in `ROUTE_METADATA`.
- **Schema.org JSON-LD (`Organization`):** Embedded in `index.html` using verified company facts only (`Katmine Technology Pvt. Ltd.`, founding date `2022-02-25`, phone `+91 8793065521`, email `info@katmine.com`, LinkedIn `sameAs`, Pune & Bengaluru postal addresses). Zero fabricated ratings, prices, or awards.
- **Crawlability Endpoints (`server.ts`):**
  - `GET /sitemap.xml` — Generates valid XML sitemap listing all 24 canonical routes.
  - `GET /robots.txt` — Allows public crawling, disallows `/api/`, and links `Sitemap: .../sitemap.xml`.
  - `/sitemap` — Complete HTML Sitemap page linking to all 24 routes organized by section.
- **Consistent NAP:** Identical Name, Address, and Phone formatting across Footer, Contact page, Company Profile, and JSON-LD.

---

## 2. Accessibility (WCAG 2.2 AA Targets)

| Check Area | Implementation | Status |
| :--- | :--- | :--- |
| **Skip Navigation** | `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` in `App.tsx` | Implemented |
| **Landmarks & Heading Hierarchy** | Single `<h1>` per page, semantic `<header>`, `<nav>`, `<main>`, `<footer>`, sequential `<h2>`/`<h3>` | Implemented |
| **Color Contrast (Light & Dark)** | Light text `#0F172A` on `#FFFFFF`/`#F8FAFC`; Dark text `#F8FAFC` on `#060D1D`/`#0E1A33`; Accent `#0F766E` (light) / `#2DD4BF` (dark); CTA `#D97706` (light white text) / `#F59E0B` (dark `#060D1D` text) | Verified via token pairs |
| **No Hue-Only State Signaling** | Form confirmation & error banners render explicit status text inside `role="status"` + `aria-live="polite"` | Implemented |
| **Keyboard & Focus Visibility** | Global `:focus-visible { outline: 2px solid var(--km-accent); outline-offset: 2px; }`; `Escape` closes nav dropdowns, ThemeSwitcher menu, and mobile drawer (returning focus) | Implemented |
| **Form Accessibility** | Every `<input>`, `<select>`, `<textarea>` paired with `<label htmlFor="...">`, explicit `name`, and `required` attributes | Implemented |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` disables transitions/scroll-behavior animations in `src/styles/components.css` | Implemented |
| **SVG & Media Alternatives** | Inline SVGs include `role="img"` + descriptive `aria-label` (or `aria-hidden="true"` when purely decorative) | Implemented |
