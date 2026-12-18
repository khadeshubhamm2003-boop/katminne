# Design System Specification — KatMine Technology Pvt. Ltd.

## 1. File Architecture

All design system styles are centralized under `src/styles/` and imported inside `src/index.css`:

1. `src/styles/design-tokens.css` — Typography scale, spacing (`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96`), radii (`8px` buttons, `10px` controls, `18px` cards, `999px` chips), `1240px` container width with `32px` gutter, and `860px` nav collapse breakpoint.
2. `src/styles/theme.css` — Semantic variables for Light (`:root, html.light`) and Dark (`html.dark`), `focus-visible` ring, and selective glass variables.
3. `src/styles/components.css` — Reusable component classes (`.km-glass-card`, `.km-card`, `.km-service-card`, `.km-industry-card`, `.km-chip`, `.km-btn*`, `.km-input`, `.km-hero-backdrop`) and `prefers-reduced-motion` support.
4. `src/styles/responsive.css` — `860px` navigation collapse breakpoint and mobile spacing safeguards.

---

## 2. Typography & Scale

- **Display & Body Font:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`, `800`).
- **Monospace Font:** `JetBrains Mono` with `font-variant-numeric: tabular-nums` (`13px` uppercase section kickers, metrics, and tokens).
- **Scale:**
  - Display: `58px / 800` (fluid `clamp(2.35rem, 4.4vw, 3.625rem)`)
  - H2: `40px / 800` (`clamp(1.75rem, 2.8vw, 2.5rem)`)
  - H3: `22px / 700`
  - Body: `17px / 400`
  - Small: `15px / 500`
  - Label: `13px / mono`

---

## 3. Color & Contrast Architecture (WCAG 2.2 AA)

| Token | Light Value | Dark Value | Purpose |
| :--- | :--- | :--- | :--- |
| `--km-bg` | `#f5f7fb` | `#070d1c` | Dominant canvas |
| `--km-bg-alt` | `#e9eff7` | `#0b1429` | Alternating section band |
| `--km-surface` | `#ffffff` | `#0f1a33` | Card & control surface |
| `--km-text` | `#0b1530` | `#eaf0ff` | Primary ink (`16.8:1` light / `17.0:1` dark) |
| `--km-text-muted` | `#475569` | `#a9b6d3` | Secondary text (`7.1:1` light / `9.5:1` dark) |
| `--km-border` | `#d3dce9` | `#1f2e52` | Hairline container borders |
| `--km-accent` | `#0f766e` | `#2dd4bf` | Interactive accent & checkmarks (`5.1:1` / `10.4:1`) |
| `--km-cta` | `#f59e0b` | `#f59e0b` | Primary call-to-action with `#0b1530` ink (`8.4:1`) |
| `--km-focus` | `#0369a1` | `#7dd3fc` | Focus indicator ring (`5.5:1` / `11.6:1`) |
| `--km-selected-control` | `#0a1e4a` | `#22345f` | Active segmented control highlight |
| `--km-glass-bg` | `rgba(255, 255, 255, 0.72)` | `rgba(15, 26, 51, 0.58)` | Selective `12px` backdrop blur for header, hero card, and contact CTA |

---

## 4. Live Interactive Styleguide

The `/styleguide` route renders side-by-side Light and Dark specification panels, contrast verification badges, buttons, chips, selective glass cards, and typography specimens.
