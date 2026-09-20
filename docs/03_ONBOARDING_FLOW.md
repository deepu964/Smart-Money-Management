# Phase 4: Onboarding Flow — Full-Width Responsive Architecture

## 1. Responsive Screen Expansion (Eliminating Excess Whitespace)
Previously, the onboarding card was locked to a mobile max-width (`480px`), creating large empty whitespace gaps on wide desktop screens (16:9 / 1080p). 

We redesigned the entire Onboarding flow into a **Full-Width Responsive 2-Column Architecture** (up to `1100px` container width):

### Desktop Layout (`≥ 992px`)
- **Container**: Expands to `1100px` max-width with balanced elevation shadow and padding (`32px 36px`).
- **2-Column Split Layout (`1fr : 1fr`)**:
  - **Left Column (Context & Smart Insights)**:
    - Onboarding Stepper with animated progress bar.
    - Screen Heading & descriptive subtitle.
    - Smart Recommendation Callout & Live Spending Insights.
    - Daily & Annualized Take-home calculation metrics.
    - Trust badges (100% private, on-device storage, zero bank login required).
  - **Right Column (Interactive Inputs & Actions)**:
    - Primary Take-Home Pay card with large numeric input & quick adjustment chips (`− 5k`, `+ 5k`, `₹50k`, `₹75k`).
    - Frequency selector (`Monthly`, `Bi-weekly`, `Weekly`).
    - Prominent full-width CTA button: `"Continue to Fixed Expenses →"`.

### Tablet & Mobile Layout (`< 992px`)
- Stacks automatically into a fluid single column with comfortable touch padding (`24px 20px`), perfectly responsive on phones and tablets.

---

## 2. Updated Screens in Phase 4
1. **Screen 4: Income Setup** (`/onboarding/income`):
   - 2-Column split: Left guidance + annual projection, Right salary inputs + chips + frequency.
2. **Screen 5: Fixed Expenses** (`/onboarding/expenses`):
   - 2-Column split: Left committed monthly total card + 50/30/20 benchmark meter, Right editable expenses list + custom addition modal + CTA.
3. **Screen 6: Financial Priority** (`/onboarding/priority`):
   - 2-Column split: Left Goal Alignment engine banner + active preference indicator, Right 4 priority cards + Create My Plan CTA.

---

## 3. URL Routing
All screens maintain live browser URL synchronization:
- `/onboarding/income`
- `/onboarding/expenses`
- `/onboarding/priority`
