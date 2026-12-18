# Responsive Design Report — KatMine Website Redesign

## Target Viewports & Layout Strategy

The redesigned application uses fluid typography (`clamp(...)`), CSS Grid auto-switching breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`), `.km-container` (`max-width: 1200px`, adaptive horizontal padding `16px` mobile / `24px` desktop), and `.km-scroll-safe` wrappers on wide tables.

| Viewport Width | Device Class | Header & Navigation | Hero & Grids | Tables, Forms & Footer | Overflow Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **360px** | Compact Mobile | 72px sticky bar, brand mark + mobile menu toggle (`44x44px` touch target); full drawer with inline ThemeSwitcher | Single-column stack; SVG schematic scales via `viewBox="0 0 480 210" w-full` | 1-col form inputs (`min-h-[44px]`), stacked `<th>`/`<td>` registry table, 1-col footer | Zero horizontal overflow (`overflow-x: clip`) |
| **390px** | Standard Mobile | Same compact 72px header (< 10% viewport height) | Single-column cards, `16px` container padding | Clean stacked form fields and full-width mobile CTA buttons | Zero horizontal overflow |
| **768px** | Tablet Portrait | ThemeSwitcher & primary `Contact Us` visible in header alongside drawer trigger | 2-column service, industry, and capability card grids | 2-column form grid (`sm:grid-cols-2`), 2-column footer (`sm:grid-cols-2`) | Zero horizontal overflow |
| **1024px** | Tablet Landscape / Laptop | Full 3-zone desktop `<nav>` (`Services`, `Industries`, `Delivery`, `Company`, `Careers`) with dropdown menus | Split hero (`lg:grid-cols-12`) + asymmetric bento capabilities | Full horizontal registry table, 4-column footer (`lg:grid-cols-4`) | Zero horizontal overflow |
| **1280px** | Standard Desktop | Full labels visible on ThemeSwitcher (`xl:inline`) and crisp single-line nav | Balanced `1200px` centered container with generous whitespace | Optimal 65–75ch reading measure on copy | Zero horizontal overflow |
| **1440px** | Wide Desktop Baseline | Centered `1200px` layout container with balanced breathing margins | 12-column hero split & 4-column/5-column principle cards | Clean alignment across cards and footer | Zero horizontal overflow |
| **1920px** | Ultrawide Desktop | `max-width: 1200px` container prevents overly wide line lengths | Crisp structural framing across light/dark surfaces | Accessible readable line lengths | Zero horizontal overflow |

---

## Key Responsive Fixes Over Baseline

1. **Replaced Wrapping 23-Button Header:** Eliminated multi-line wrapping header buttons that occupied excessive mobile/tablet vertical space.
2. **Added Missing Responsive Grid Rules:** Replaced unstyled `.grid-2` / `.card` HTML in service detail pages with Tailwind + `.km-service-card` responsive grid layouts.
3. **Table & Touch Target Hardening:** Configured `block sm:table-cell` on statutory registry table headers and `min-height: 44px` on mobile interactive controls.
