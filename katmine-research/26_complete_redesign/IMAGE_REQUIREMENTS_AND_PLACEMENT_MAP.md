# Image Requirements and Placement Map

## 1. Visual Asset Audit (Baseline vs Current)

- **Baseline Defect:** `public/assets/aistudio/katmine-single_7e21a252.html` referenced `<img src="assets/m.png" alt="KatMine Logo" />` in the footer, which was missing in the deployment bundle.
- **Current Implementation:**
  - **6 Conceptual Engineering & Industry Assets** have been generated under `/src/assets/images/` and integrated via `src/components/EngineeringImage.tsx` (lazy loading below the fold, `priority` eager loading on hero assets, `referrerPolicy="no-referrer"`, and zero-broken-image CSS fallback containers).
  - **Compliance Rule:** Per project governance, illustrative engineering visuals depict general embedded labs, hardware benches, and industrial domains—never presented as actual KatMine office or employee photography. Real company/team/office photographs (`IMG-03`, `IMG-04`, `IMG-13`) remain cleanly replaced with typographic monograms/vectors until supplied and approved by Directors.

---

## 2. Page-by-Page Image Placement Matrix

| Image ID | Page(s) | Section | Asset File / Component | Aspect Ratio | Theme Compatibility | Alt Text | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **IMG-01** | All Pages | Header & Footer | Vector geometric brand mark (`Navbar.tsx` / `Footer.tsx`) | `1:1` | Light & Dark adaptive | KatMine Technology Pvt. Ltd. | Active (Temporary vector; awaiting official SVG logo kit) |
| **IMG-HOME-01** | Home (`/`), Product Dev, Software Services | Hero / Overview | `/src/assets/images/hero_embedded_lab_1797590504028.jpg` | `4:3` | Neutral lab lighting | Embedded electronics and automotive ECU validation workbench with oscilloscope probes and prototype circuit board | **Active (Illustrative Engineering Visual)** |
| **IMG-SRV-HIL** | Services (`/services`), Testing & V&V, Consulting | Hero / Lifecycle | `/src/assets/images/service_hil_rack_1797590506669.jpg` | `4:3` | Neutral lab lighting | Modular 19-inch Hardware-in-the-Loop automated test rack in validation laboratory | **Active (Illustrative Engineering Visual)** |
| **IMG-IND-01** | Home (`/`), Industries, Automotive | Industry Card & Hero | `/src/assets/images/industry_automotive_ev_1797590503596.jpg` | `16:9` | Dual-theme compatible | Electric vehicle chassis architecture showing battery pack, inverter, and distributed ECU harness | **Active (Illustrative Domain Visual)** |
| **IMG-IND-02** | Home (`/`), Industries, Aerospace | Industry Card & Hero | `/src/assets/images/industry_aerospace_rig_1797590504693.jpg` | `16:9` | Clean lab lighting | Commercial aerospace hardware-in-the-loop verification bench and signal analyzer racks | **Active (Illustrative Domain Visual)** |
| **IMG-IND-03** | Home (`/`), Industries, Agriculture | Industry Card & Hero | `/src/assets/images/industry_agriculture_tech_1797590504798.jpg` | `16:9` | Natural morning light | Agricultural tractor cab featuring ruggedized precision-agriculture display terminal | **Active (Illustrative Domain Visual)** |
| **IMG-IND-04** | Home (`/`), Industries, Medical | Industry Card & Hero | `/src/assets/images/industry_medical_lab_1797590503009.jpg` | `16:9` | High-key lab lighting | Biomedical electronics engineering workbench testing enclosed diagnostic sensor hardware | **Active (Illustrative Domain Visual)** |
| **IMG-03** | About (`/about`) | Company Intro | Typographic card layout | `16:9` | — | KatMine Pune/Bengaluru engineering office | **Missing** — awaiting real office photo |
| **IMG-04** | Team (`/team`) | Leadership Cards | Typographic monogram initials (`SK`, `PK`, `HJ`) | `1:1` | Light & Dark adaptive | Leadership portraits | **Missing** — awaiting Director headshots & consent |
| **IMG-13** | Careers (`/careers`) | Open Roles Header | Clean typographic hero | `16:9` | — | KatMine engineering team | **Missing** — awaiting real team photography |
