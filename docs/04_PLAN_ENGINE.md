# Phase 5: Plan Generation Engine (Screens 7, 8, 9, 10) Guide

## 1. Overview & PRD References
- **Screen 7:** Plan Generation ([7. Plan Generation.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/7.%20Plan%20Generation.png), PRD §16) — Route: `/plan/generating`
- **Screen 8:** Suggested Money Plan ([8. Suggested Money Plan.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/8.%20Suggested%20Money%20Plan.png), PRD §17) — Route: `/plan/suggested`
- **Screen 9:** Create Your Own Rule / Customizer ([Create Your Own Rule.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/Create%20Your%20Own%20Rule.png), PRD §18) — Route: `/plan/customize`
- **Screen 10:** Plan Saved ([10. Plan Saved.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/10.%20Plan%20Saved.png), PRD §19) — Route: `/plan/saved`

---

## 2. Dynamic Plan Engine Architecture

### Screen 7: Plan Generation Animation (`/plan/generating`)
- **Visuals**: Animated conic-gradient donut progress ring (`96% → 100%`) with the `₹` glyph in the center.
- **Audit Checklist**:
  1. `[✓] Take-home income verified`: `₹[income] / month factored`
  2. `[✓] Essential commitments indexed`: `₹[fixedCosts] mandatory outgoings factored`
  3. `[✓] Safety cushion configured`: `[priority] weighting applied`
  4. `[✓] Calibrating final allocations`: `Applying adaptive 50/30/20 splits...`
- **Automation**: Computes in 2.3 seconds and automatically advances to Screen 8.

### Screen 8: Suggested Money Plan (`/plan/suggested`)
- **Badge**: `✨ AI TAILORED STRATEGY`.
- **Monthly Allocation Card**:
  - `₹[income]` • `100% Assigned`.
  - Color-coded segmented flow bar with 5 buckets (Royal Blue, Mint, Amber, Safety Violet, Cyan).
- **5 Breakdown Cards**:
  1. **Emergency Fund** (Priority Target, ₹3,000, 10%)
  2. **Needs & Essentials** (₹15,000, 50% — covers fixed costs + groceries)
  3. **Savings & Wealth** (₹6,000, 20% — compounding & index funds)
  4. **Wants & Leisure** (₹4,500, 15% — dining & entertainment)
  5. **Other & Buffer** (₹1,500, 5% — spontaneous rollover cushion)
- **Guidance Callout**: *"This is a starting point, not a cage. You are never locked into this rule."*
- **Action Paths**:
  - Click `"Looks Good →"` ➔ Locks in plan and goes directly to Screen 10 (Plan Saved).
  - Click `"Adjust My Plan"` ➔ Opens Screen 9 (Customize Rule).

### Screen 9: Create Your Own Rule / Customizer (`/plan/customize`)
- **Balance Indicator**:
  - Real-time status: Displays whether the plan is `100% Allocated`, `Underallocated`, or `Overallocated`.
  - Progress bar dynamically responds to slider changes.
- **Rule Name**: Editable (`"My Balanced Rule"`).
- **Quick Adjustment Tools**:
  - `"Reset to 50/30/20"`: Instantly restores default splits.
  - `"Smart Rebalance to 100%"`: Proportionately scales all categories to sum to exactly 100%.
- **Interactive Sliders**: Each category features a range slider (0–80%) plus `−` and `+` micro-steppers that update both percentage and exact ₹ amounts in real time.
- **Save Action**: `"Save as My Rule →"` (active when balanced at 100%).

### Screen 10: Plan Saved (`/plan/saved`)
- **Badge**: `🛡️ PLAN ACTIVATED`.
- **Success Visual**: Emerald checkmark circle icon with ambient glow.
- **Active Rule Overview**:
  - Displays rule name, baseline monthly income, and segmented progress bar.
  - 4 Metric Grid Tiles: Fixed & Needs, Monthly Savings, Emergency Cushion, Flexible Spending.
- **Benefit Cards**: Auto-balanced for current month & Always flexible note.
- **Next Flow**: `"Go to Dashboard →"` leads into Phase 6: Home Dashboard!

---

## 3. Full-Size Responsive Multi-Device Support
- **Desktop (`≥ 992px`)**: Modern 2-column split layout (`1100px` max-width), eliminating excess whitespace while organizing information and controls side-by-side.
- **Mobile (`< 992px`)**: Fluid single column faithful to the mobile design mockups.
- **URL Routing**: `/plan/generating`, `/plan/suggested`, `/plan/customize`, `/plan/saved`.
