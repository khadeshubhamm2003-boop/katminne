# Theme System Implementation — System, Light & Dark Modes

## 1. Architecture Overview

KatMine implements a zero-flash, centralized three-mode theme engine:

1. **System Mode (Default):** First-time visitors default to `system`. It evaluates `window.matchMedia('(prefers-color-scheme: dark)')` and listens for real-time OS appearance changes via `MediaQueryList.addEventListener('change', ...)`.
2. **Light Mode:** Explicitly forces light semantic tokens (`html.light`).
3. **Dark Mode:** Explicitly forces dark semantic tokens (`html.dark`).

---

## 2. FOUC Prevention & Initialization

An inline synchronous script placed inside `index.html` `<head>` executes before React mounts or styles paint:
- Reads `localStorage.getItem('katmine-theme-preference')` (defaults to `'system'` if absent or invalid).
- Resolves `'system'` against `prefers-color-scheme: dark`.
- Applies `.light` or `.dark` class, `data-theme-mode`, `data-theme-resolved`, and `style.colorScheme` directly to `document.documentElement`.

---

## 3. Runtime Synchronization & Tailwind v4 Integration

- `src/index.css` declares `@custom-variant dark (&:where(.dark, .dark *));` immediately after `@import "tailwindcss";` so utility classes match `.dark` rather than media-only defaults.
- `src/context/ThemeContext.tsx` exposes `mode`, `resolvedTheme`, `setMode`, and `cycleMode`, persisting explicit user choices to `localStorage` (`katmine-theme-preference`).
- No brittle `!important` inversion rules exist anywhere in the codebase; all surfaces, borders, SVGs, glass cards, inputs, and status alerts consume `--km-*` semantic CSS variables.

---

## 4. Accessible Navigation Control

`src/components/ThemeSwitcher.tsx` renders:
- Desktop header menu button (`data-testid="theme-switcher-button"`, `aria-haspopup="menu"`, `aria-expanded`, `Escape` dismissal, `role="menuitemradio"` options for System, Light, Dark).
- Mobile navigation drawer compact `role="radiogroup"` segmented control (`System`, `Light`, `Dark`) and full showcase on `/styleguide`.
