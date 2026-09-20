# Screen 2 & 3: Authentication Flow (Login & Sign Up) Guide

## 1. Overview & PRD References
- **PRD Section §11:** SCREEN 2 — Login ([imgs/2. Login.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/2.%20Login.png))
- **PRD Section §12:** SCREEN 3 — Sign Up ([imgs/3. Sign Up.png](file:///c:/Users/deepa/OneDrive/Desktop/MMA/imgs/3.%20Sign%20Up.png))
- **Format:** Fully Responsive Web Pages (Mobile, Tablet, Desktop)
- **Visual Style:** Modern, fresh, trustworthy fintech palette (Royal Blue `#2563eb`, soft ice-blue badges `#eff6ff`, crisp typography).

---

## 2. Screen 2: Login Page Architecture

### Components & Features:
1. **Top Navigation Bar**:
   - `← Back to Home` button returning smoothly to the Landing Page.
   - Smart Money Manager brand lockup with gradient squircle logo.
   - `🛡️ 256-bit Secure` badge.
2. **Active Cycle Indicator**:
   - High-trust banner: *"September Cycle Active • ₹14,280 planned savings track"* with a trending growth sparkline icon.
3. **Form Fields**:
   - **Email address**: With `@` icon, supporting corporate or personal email.
   - **Password**: With key icon, show/hide eye toggle, and `"Forgot password?"` modal link.
4. **Quick Prototype Access Tool**:
   - One-click `"Auto-fill →"` button that instantly populates demo credentials (`deepak@example.com`) for rapid testing.
5. **Actions & Social Auth**:
   - Primary `Log In →` button with animated loading state.
   - Social continue options: Google OAuth and Passkey (biometric/fingerprint).
6. **Footer Switcher**:
   - `"Don't have an account? Sign Up ↗"` linking to Screen 3.

---

## 3. Screen 3: Sign Up Page Architecture

### Components & Features:
1. **Stepper Indicator**:
   - `❶ STEP 1 OF 3` with 3 segmented progress pills representing Onboarding Step 1.
2. **Form Fields**:
   - **Full Name**: Sublabel *"Legal name"* + helper text *"As stated on your official tax or bank ID"*.
   - **Work or Personal Email**: Helper text *"We'll send your salary plan breakdown here"*.
   - **Password**: Dynamic 4-segment strength meter (Too short / Weak / Good / Strong) + show/hide eye toggle.
   - **Confirm Password**: Password matching validation with ShieldCheck icon.
3. **Value Proposition Callout**:
   - *"Instant Budget Architecture: Smart Money will auto-split your pay into 50/30/20"*.
4. **Terms & Privacy Checkbox**:
   - *"I agree to the Terms of Service & Privacy Policy. We keep your banking metadata encrypted."*
5. **Trust Indicators**:
   - `🛡️ 256-BIT ENCRYPTED` • `🏛️ RBI COMPLIANT`.
6. **Footer Switcher**:
   - `"Already have an account? Log In"` linking to Screen 2.

---

## 4. Multi-Device Responsiveness
- **Mobile (`< 768px`)**: Form cards occupy full comfortable screen width with 48px tap targets, aligned with the mobile mockups.
- **Tablet & Desktop (`≥ 768px`)**: Form card is centered with an elegant elevation shadow (`max-width: 460px`), subtle border, and soft ambient background.

---

## 5. State & Navigation Flow

```text
Landing Page
    ├── "Get Started" ─────────→ Sign Up Screen
    └── "Log In" ──────────────→ Login Screen

Login Screen
    ├── "Sign Up ↗" ───────────→ Sign Up Screen
    ├── "Back to Home" ────────→ Landing Page
    └── "Log In →" (Success) ──→ Save User State ──→ Phase 4 (Income Setup)

Sign Up Screen
    ├── "Log In" ──────────────→ Login Screen
    ├── "Back to Home" ────────→ Landing Page
    └── "Create Account →" ────→ Save User State ──→ Phase 4 (Income Setup)
```

> **Status:** Phase 3 Complete. Verified live at `http://localhost:3000/`. Awaiting review and permission to begin Phase 4!
