# Screen 12: Money Analysis & Suggestions

## 1. Overview
The **Money Analysis & Suggestions** screen (`/analysis`) provides an intelligent diagnostic evaluation of the user's active money plan. It evaluates income allocation against healthy personal finance benchmarks, breaks down commitments across **3 Active Pillars**, and delivers **3 Tailored Planning Suggestions** calibrated around the user's spending habits and financial priorities.

---

## 2. Route & Key Components
- **URL Path:** `/analysis` (Synced with browser history)
- **Component File:** [`src/features/analysis/MoneyAnalysisScreen.jsx`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/analysis/MoneyAnalysisScreen.jsx)
- **Styles:** [`src/features/analysis/Analysis.css`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/analysis/Analysis.css)

---

## 3. Responsive 2-Column Grid Layout (Desktop & Mobile)

### Left Column: Monthly Inflow & 3 Allocation Metric Pillars
1. **Monthly Inflow Summary Card:**
   - Total monthly inflow (e.g. `₹30,000`).
   - "Balanced Plan" badge with shield check icon.
   - Dynamic 4-color segmented progress bar representing the percentage breakdown of:
     - **Needs / Fixed Costs** (`50%`)
     - **Savings & Wealth** (`20%`)
     - **Emergency Fund** (`10%`)
     - **Flexible / Wants / Buffer** (`20%`)
2. **Allocation Metrics (3 Active Pillars):**
   - **Pillar 1: Fixed Costs:** Displays committed total (e.g., `₹15,000 total commitments`) and a financial health explanation on keeping overhead predictable.
   - **Pillar 2: Planned Savings:** Highlights the monthly transfer (e.g., `₹6,000 / month`) dedicated to compound growth, wealth creation, and index funds.
   - **Pillar 3: Emergency Fund:** Focuses on liquid safety runway (e.g., `₹3,000 planned`) to buffer against unexpected medical or personal emergencies.
3. **Action CTAs:**
   - `"Adjust Plan Allocations"` button (navigates directly to `/plan/customize`).
   - `"Back to Dashboard"` button (navigates to `/dashboard`).

---

### Right Column: Tailored Planning Suggestions
Actionable guidance calibrated around spending and priority goals:
1. **Priority 01: Review flexible spending:**
   - Callout: Fixed costs take a substantial portion of income. Offers an interactive link `"Inspect non-essential tags"` with toast feedback.
2. **Priority 02: Protect your savings first:**
   - Recommends the "Pay Yourself First" rule by automating the transfer on salary day. Includes `"Set up salary day recurring rule"` action.
3. **Priority 03: Review when your costs change:**
   - Encourages recalculating the plan when rent or salary changes. Includes `"Set reminder trigger"` action.

---

### Navigation & Bottom Tab Bar
- Integrated with the **Mobile Bottom Tab Bar**:
  - `Home` -> navigates to `/dashboard`
  - `Analysis` -> highlighted active
  - `Plan` -> navigates to `/plan/customize`
  - `Settings` -> alerts upcoming settings phase
- Desktop top bar has back arrow navigation to `/dashboard` and slider icon to adjust rules.
