# Implementation Changelog — KatMine Redesign

## Code & Configuration Files Created / Updated

- `metadata.json` — Set official application name and engineering description.
- `index.html` — Added Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`), SEO/OpenGraph metadata, Organization JSON-LD, and synchronous zero-FOUC theme initialization script.
- `package.json` — Updated `dev` and `start` scripts to run Express + Vite via `tsx server.ts`.
- `.gitignore` — Added `data/` runtime submissions directory.
- `server.ts` — Express backend mounting Vite middleware in dev and static `dist/` in production; implemented `GET /api/health`, `POST /api/contact`, `POST /api/apply`, `GET /sitemap.xml`, and `GET /robots.txt`.
- `src/index.css` — Configured Tailwind v4 `@custom-variant dark` and imported centralized design system layers.
- `src/styles/design-tokens.css` — Centralized brand palette, typography scale, spacing, radii, and motion tokens.
- `src/styles/theme.css` — Light (`:root, html.light`) and Dark (`html.dark`) semantic tokens + WCAG focus styles.
- `src/styles/components.css` — Reusable glass cards, service/industry/leadership/case/insight/stat/CTA/contact cards, buttons, inputs, and reduced-motion rules.
- `src/styles/responsive.css` — Responsive container padding, touch-target minimums, and `.km-scroll-safe` overflow containment.
- `src/types/site.ts` — TypeScript contracts for routes, theme modes, services, industries, leadership, jobs, case study templates, and insights.
- `src/context/ThemeContext.tsx` — System/Light/Dark theme provider with `matchMedia` OS listener and `localStorage` persistence.
- `src/context/RouterContext.tsx` — History API SPA router with legacy `.html` route mapping and dynamic SEO meta synchronization.
- `src/data/katmineData.ts` — Verified company registry data and completely rewritten non-repetitive content across all 24 views.
- `src/components/ThemeSwitcher.tsx` — Accessible desktop dropdown and mobile segmented theme selector.
- `src/components/Navbar.tsx` — 3-zone sticky navigation header with dropdowns and accessible mobile drawer.
- `src/components/Footer.tsx` — 4-column enterprise footer with verified offices, CIN, contact links, and governance links.
- `src/components/Breadcrumbs.tsx` — Semantic breadcrumb trail.
- `src/components/ContactCtaBanner.tsx` — Contextual CTA banner component.
- `src/components/EngineeringVisuals.tsx` — Interactive V-Model Hero Architecture SVG and Domain Blueprint SVG.
- `src/pages/HomePage.tsx` — Redesigned landing page.
- `src/pages/AboutCompanyTeamPages.tsx` — About, Company Profile & Governance, and Leadership Team pages.
- `src/pages/ServicesPages.tsx` — Services Overview and all 4 Service Detail pages.
- `src/pages/IndustriesPages.tsx` — Industries Overview and all 4 Industry Detail pages.
- `src/pages/DeliveryTalentPages.tsx` — Delivery Models, Technical Staffing, Case Study Frameworks, and Engineering Insights pages.
- `src/pages/CareersContactPages.tsx` — Careers (filterable Pune roles + `POST /api/apply`) and Contact (`POST /api/contact`).
- `src/pages/LegalAndUtilityPages.tsx` — Privacy Policy (DPDP Act 2023), Terms of Service, Styleguide, HTML Sitemap, and 404 Not Found pages.
- `src/App.tsx` — Root application shell connecting providers, skip link, navigation, route views, and footer.
- `tests/phase3/test_website_qa.py` — Automated verification suite for build, API contracts, SEO routes, theme/navigation code checks, and optional Playwright browser checks.
