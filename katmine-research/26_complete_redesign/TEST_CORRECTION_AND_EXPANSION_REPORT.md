# Test Correction and Expansion Report — KatMine QA

## 1. Baseline QA Audit

In the inspected source snapshot (`public/assets/aistudio/katmine-single_7e21a252.html`), prior test files (`tests/phase3/test_website_qa.py`) were absent from the workspace and multiple application defects had escaped prior checks:
- Contact form inputs lacked `name` attributes, causing `FormData` to serialize `{}`.
- Career form executed an inline fake `onsubmit` script while `app.js` bound to a non-existent `#katmine-career-form`.
- Header lacked `<nav>`, breaking the mobile hamburger toggle.
- No theme switching, system preference detection, or API error assertions existed.

---

## 2. Expanded QA Test Suite (`tests/phase3/test_website_qa.py`)

Created an automated Python `unittest` suite covering:
1. **Static Design & Theme Checks (`TestStaticDesignAndContentIntegrity`)**
   - `test_index_html_has_fouc_prevention_and_json_ld` — **PASS**
   - `test_design_system_files_exist_and_no_important_hacks` — **PASS**
   - `test_content_has_verified_facts_and_no_leaked_outline_numbers` — **PASS**
   - `test_theme_context_defaults_to_system_and_persists` — **PASS**
2. **Live Server & API Validation Checks (`TestLiveServerAndApis`)**
   - `test_health_and_seo_endpoints` (`/api/health`, `/robots.txt`, `/sitemap.xml`) — **PASS**
   - `test_contact_api_validation_and_success` (missing DPDP consent -> 400, invalid email -> 400, valid enquiry -> 201) — **PASS**
   - `test_career_apply_api_validation_and_success` (>5 MB file -> 400, `.exe` extension -> 400, valid application -> 201) — **PASS**
3. **Browser E2E & Lighthouse (`TestBrowserE2EWithPlaywright`)**
   - `test_playwright_browser_checks` — **BLOCKED** (`playwright` Python package and headless browser binaries are not installed in this container).
   - **Lighthouse Mobile/Desktop:** **BLOCKED** (Chromium/Lighthouse CLI unavailable in container).

---

## 3. Execution Summary

- **Command:** `python3 tests/phase3/test_website_qa.py`
- **Result:** `Ran 8 tests in 0.058s` — **7 PASSED**, **1 SKIPPED (BLOCKED: Playwright unavailable)**, **0 FAILED**.
- **Build & Type Check:** `npm run lint` (`tsc --noEmit`) **PASS**; `npm run build` (`vite build`) **PASS**.
