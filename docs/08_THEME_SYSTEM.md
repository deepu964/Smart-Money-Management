# Theme System: Dark Mode & Light (White) Mode

## 1. Overview
Smart Money Manager now features a complete **Dark & Light Mode** theme switching engine. It allows users to toggle between a fresh, crisp White Light Mode and an ultra-sleek, midnight Dark Mode (`#090e1a` background, `#131d33` cards, vibrant royal blue & amber accents).

---

## 2. Implementation Architecture

### A. CSS Design Tokens (`src/index.css`)
- **Light Mode Default (`:root`)**:
  - Background: `#f8fafc`
  - Cards: `#ffffff`
  - Borders: `#e2e8f0`
  - Text: `#0f172a` (primary), `#475569` (secondary)
  - Brand: `#2563eb` (Royal Blue)
- **Dark Mode (`[data-theme="dark"]`)**:
  - Background: `#090e1a` (deep midnight slate)
  - Cards: `#131d33` (crisp navy slate)
  - Borders: `#1e2e4f`
  - Text: `#f8fafc` (crisp white), `#94a3b8` (muted slate)
  - Brand: `#3b82f6` / `#60a5fa` (vibrant blue)
  - Overrides for all headers, cards, navigation bars, and inputs with smooth CSS transitions.

### B. State & Local Storage Persistence (`src/App.jsx`)
- Theme state initializes from `localStorage.getItem('smm_theme') || 'light'`.
- Automatically sets `document.documentElement.setAttribute('data-theme', theme)`.
- Seamlessly remembers user preference across browser refreshes and sessions.

---

## 3. Where to Switch Themes

1. **Profile & Settings Screen (`/settings`)**:
   - Inside the **Preferences & Security** card, a dedicated **Theme Appearance** row displays:
     - Sun/Moon icon box with smooth background coloring.
     - Label: *"Dark Mode (Midnight)"* or *"White / Light Mode (Clean)"*.
     - Interactive animated toggle switch with instant reactivity.
2. **Global Floating Quick-Toggle Pill**:
   - A floating pill button (`#btn-global-theme-toggle`) at the bottom-left corner across all 15 screens allows 1-click theme toggling at any time during testing or usage.
