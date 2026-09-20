# Smart Money Manager — Architecture & Implementation Guide

## 1. System Overview

**Smart Money Manager** is a mobile-first personal finance application designed for young professionals and early earners (₹15,000–₹50,000/month). It eliminates financial jargon and automatically translates monthly salary into a structured, balanced plan using the **50/30/20 rule** as an editable starting point.

### The 12-Step Core User Flow
```text
Landing (Welcome)
    ↓
Login / Sign Up
    ↓
Income Setup (Step 1 of 3)
    ↓
Fixed Expenses (Step 2 of 3)
    ↓
Financial Priority (Step 3 of 3)
    ↓
Plan Generation (Calculation Animation)
    ↓
Suggested Money Plan (50/30/20 Breakdown)
    ├── Looks Good ──→ Plan Saved ──→ Dashboard ──→ Money Analysis & Suggestions
    └── Adjust Plan ──→ Customize Rule ──→ Plan Saved ──→ Dashboard
```

---

## 2. Directory Structure

```text
MMA/
├── docs/                               # Phase-by-phase documentation
│   ├── ARCHITECTURE.md                 # System architecture, tokens, and flow
│   ├── 01_LANDING_PAGE.md              # Screen 1 UI spec & component breakdown
│   ├── 02_AUTH_FLOW.md                 # Screens 2 & 3 (Login & Sign Up)
│   └── ...                             # Future documentation per screen
├── imgs/                               # Official design mockups (15 screens)
├── src/
│   ├── assets/                         # Static icons, svgs, graphics
│   ├── components/                     # Reusable design system primitives
│   │   ├── Button.jsx                  # Primary, Secondary, Pill action buttons
│   │   ├── Card.jsx                    # Elevation, rounded container cards
│   │   └── Badge.jsx                   # Status & category pills
│   ├── features/                       # Feature-based screen modules
│   │   ├── landing/                    # Screen 1: Welcome / Landing
│   │   │   ├── WelcomeScreen.jsx
│   │   │   └── WelcomeScreen.css
│   │   ├── auth/                       # Screen 2 & 3: Login & Sign Up
│   │   ├── onboarding/                 # Screen 4-6: Income, Expenses, Priority
│   │   ├── moneyPlan/                  # Screen 7-10: Generation, Plan, Customizer, Saved
│   │   ├── dashboard/                  # Screen 11: Home Dashboard
│   │   └── analysis/                   # Screen 12: Money Analysis & Suggestions
│   ├── App.jsx                         # Screen orchestrator & global state
│   ├── index.css                       # Design tokens, variables & typography
│   └── main.jsx                        # React root entry
├── index.html                          # HTML shell with Google Fonts
├── package.json                        # Dependencies and scripts
└── vite.config.js                      # Vite build & dev config
```

---

## 3. Design System Standards

### Typography
- **Primary Font:** `Plus Jakarta Sans` (weights: 400, 500, 600, 700, 800)
- **Secondary Font:** `Inter` (weights: 400, 500, 600)
- **Hierarchy:**
  - Screen Headline: `28px - 32px`, font-weight `800`, letter-spacing `-0.02em`
  - Card Title: `16px - 18px`, font-weight `700`
  - Money Displays: `30px - 36px`, font-weight `800`, currency symbol `₹`
  - Body & Descriptions: `13px - 15px`, color `#5a687d`
  - Helper & Badges: `11px - 12px`, font-weight `600`

### Color Palette Tokens
| Token | Hex Value | Purpose |
|---|---|---|
| `--color-canvas-app` | `#f6f9fc` | Mobile screen base background |
| `--color-card` | `#ffffff` | Elevated content surfaces |
| `--color-card-border` | `#eef2f6` | Subtle structural dividers |
| `--color-text-primary` | `#090e1a` | High-contrast readable headings |
| `--color-text-secondary` | `#5a687d` | Descriptive subtitles & helper copy |
| `--color-brand-primary` | `#09090b` | Primary high-emphasis buttons |
| `--color-brand-secondary-bg` | `#e2ecf8` | Soft ice-blue secondary buttons & chips |
| `--color-badge-blue-bg` | `#e2edfb` | Verified, encrypted & balance badges |

### Segment Breakdown Colors (The 5 Buckets)
- **Needs (50%):** `#09090b` (Deep obsidian / rent, utilities, groceries)
- **Savings & Wealth (20%):** `#475569` (Dark slate / investments, index funds)
- **Wants & Leisure (15%):** `#64748b` (Medium slate / dining, trips, gadgets)
- **Emergency Cushion (10%):** `#94a3b8` (Slate / liquid high-yield safety fund)
- **Flex / Other (5%):** `#cbd5e1` (Light soft blue-grey / spontaneous expenses)

---

## 4. State Management Flow

Across the user journey, state is collected predictably:
```javascript
{
  user: { name: '', email: '', isAuthenticated: false },
  onboarding: {
    monthlyIncome: 30000,
    payFrequency: 'Monthly',
    fixedExpenses: [
      { name: 'Rent & Housing', amount: 10000, enabled: true },
      { name: 'Utilities & Bills', amount: 2500, enabled: true },
      { name: 'Groceries & Essentials', amount: 4500, enabled: true }
    ],
    financialPriority: 'balanced' // 'savings' | 'debt' | 'lifestyle' | 'balanced'
  },
  plan: {
    isCustom: false,
    allocations: {
      needs: 50,
      savings: 20,
      wants: 15,
      emergency: 10,
      flex: 5
    },
    amounts: {
      needs: 15000,
      savings: 6000,
      wants: 4500,
      emergency: 3000,
      flex: 1500
    },
    isSaved: false
  }
}
```

---

## 5. Phased Delivery Roadmap
Each phase delivers one specific screen or logical pair, thoroughly styled, documented, and verified before requesting user approval to advance:
- **Phase 1 & 2:** Project Setup + Screen 1 Landing / Welcome Page *(Current)*
- **Phase 3:** Screen 2 (Login) & Screen 3 (Sign Up)
- **Phase 4:** Screen 4 (Income Setup), Screen 5 (Fixed Expenses), Screen 6 (Priority)
- **Phase 5:** Screen 7 (Plan Generation), Screen 8 (Suggested Plan), Screen 9 (Customizer), Screen 10 (Plan Saved)
- **Phase 6:** Screen 11 (Home Dashboard)
- **Phase 7:** Screen 12 (Money Analysis & Suggestions)
- **Phase 8:** Screen 13-15 (Profile Settings, Empty State, Error/Offline State)
