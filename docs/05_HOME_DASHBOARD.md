# Phase 6: Home Dashboard (Screen 11) Guide

## 1. Overview & PRD Reference
- **Screen 11:** Home Dashboard ([imgs/11. Home Dashboard.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/11.%20Home%20Dashboard.png), PRD §20)
- **Route:** `/dashboard`
- **Primary Purpose:** Serve as the user's central daily financial cockpit, displaying their active monthly money rule, baseline salary, daily spending allowance, and category targets.

---

## 2. Dashboard Components & Architecture

### Full-Size Responsive 2-Column Desktop Layout (`≥ 992px`)
- **Left Column (Financial Health & Baseline Overview)**:
  - User greeting: *"Good morning, Deepak • September 2026 Cycle"*.
  - **Monthly Income Hero Card**:
    - Tag: `MONTHLY INCOME BASELINE` • `Active Baseline` badge with pulsating green status dot.
    - Large formatted currency: `₹30,000 / month`.
    - `🛡️ 100% Planned & Allocated` status with modal `Cycle info`.
  - **Quick Metric Tiles**:
    - **Estimated Daily Budget**: `₹1,000` (safe spending limit without stress).
    - **Emergency Runway Target**: `1 Month` buffer (`₹3,000` reserve).
  - **Phase 2 Expansion Teaser**:
    - *"Expense tracking is coming soon: For now, use this plan as your monthly spending and savings guide to ensure zero-stress budgeting."*

- **Right Column (Your Money Plan Console)**:
  - Header: *"Your money plan"* with Info glyph & `Rule: My Balanced` active badge.
  - Multi-colored segmented progress bar reflecting the active rule.
  - Legend row (Needs 50%, Save 20%, Wants 15%, Buffer 15%).
  - **5 Category Target Rows**:
    1. **Needs & Essential** (50% chip, `₹15,000 Target`, *"Rent, bills, essential groceries"*).
    2. **Savings & Wealth** (20% chip, `₹6,000 Target`, *"Long term wealth & compounding"*).
    3. **Wants & Leisure** (15% chip, `₹4,500 Target`, *"Dining, personal spending"*).
    4. **Emergency Cushion** (Priority chip, `₹3,000 Target`, *"1-month runway reserve"*).
    5. **Other & Buffer** (5% chip, `₹1,500 Target`, *"Rollover safety margin"*).
  - **Primary Action**: `"📊 View Analysis"` ➔ Navigates to Screen 12 (Phase 7).
  - **Secondary Action**: `"🎛️ Adjust Plan"` ➔ Reopens the Custom Rule Builder (`/plan/customize`).

### Mobile Devices (`< 992px`)
- Fluid single column stack with a fixed bottom navigation bar:
  - **Home** (Active)
  - **Analysis** (Links to Screen 12)
  - **Plan** (Links to Customizer)
  - **Settings** (Phase 8)

---

## 3. Live URL Routing
- Access directly at **`http://localhost:3000/dashboard`** or transition smoothly from Screen 10 (`/plan/saved`).
