# Supporting Screens: Screens 13, 14 & 15

## 1. Overview
In accordance with the Stitch PRD §5 & §30, Phase 8 delivers the complete set of supporting screens that round out the **Smart Money Manager** MVP:
1. **Screen 13: Profile & Settings** (`/settings`)
2. **Screen 14: Empty State / First-Time User** (`/empty`)
3. **Screen 15: Error / Offline State** (`/offline`)

All three screens adhere to the fintech color palette (Royal Blue `#2563eb`, Mint `#10b981`, Amber `#f59e0b`, Safety Purple `#8b5cf6`, Cyan `#06b6d4`, crisp white cards, light slate backgrounds `#f8fafc`), responsive 2-column desktop grid layouts (1100px max container), and direct browser URL routing.

---

## 2. Screen 13: Profile & Settings (`/settings`)
- **Matching Mockup:** `imgs/Settings.png`
- **Components & Styles:** [`src/features/supporting/ProfileSettingsScreen.jsx`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/supporting/ProfileSettingsScreen.jsx), [`src/features/supporting/ProfileSettings.css`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/supporting/ProfileSettings.css)

### Key Features
1. **User Profile Card:**
   - Avatar badge with user initials (e.g. `DS`), verified status indicator, and `Free MVP Plan • Verified Account` pill.
   - `[ ✎ Edit Personal Details ]`: Allows user to rename their profile and update email directly.
2. **Active Budget Plan Summary:**
   - Displays current strategy name (e.g., `My Balanced Rule`) and baseline income (e.g., `₹30,000 / mo`).
   - Visual breakdown progress bar and legend (Needs 50%, Savings 20%, Wants 15%, Emergency 10%, Buffer 5%).
   - `[ ☷ Edit Money Plan ]`: Navigates straight to the rule customizer (`/plan/customize`).
   - `[ ⇄ Switch ]`: Allows switching budgeting frameworks.
3. **Preferences & Security:**
   - **Currency Format**: Interactive modal supporting `Indian Rupee (₹)`, `US Dollar ($)`, `Euro (€)`, and `British Pound (£)`.
   - **Monthly Reminders**: Functional toggle switch for 1st-of-month salary allocation reminders.
   - **Export My Plan Data**: Instant client-side download of a valid JSON backup file (`smart_money_plan_<timestamp>.json`).
   - **Privacy & RBI Compliance**: Informative modal confirming zero-knowledge data protection, local storage encryption, and RBI Account Aggregator framework alignment.
4. **Log Out**:
   - `[ ↪ Log Out ]`: Clears the session and routes safely back to the Welcome screen (`/`).
5. **Mobile Bottom Tab Bar**:
   - Synchronized navigation across `Home`, `Analysis`, `Plan`, and `Settings`.

---

## 3. Screen 14: Empty State / First-Time User (`/empty`)
- **Matching Mockup:** `imgs/14. Empty State.png`
- **Components & Styles:** [`src/features/supporting/EmptyStateScreen.jsx`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/supporting/EmptyStateScreen.jsx), [`src/features/supporting/EmptyState.css`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/supporting/EmptyState.css)

### Key Features
1. **Document Illustration**:
   - Pure CSS illustration depicting a structured financial document with binder clips, rupee badge, edit pencil, and sparkles.
2. **Direct Value Proposition**:
   - Header: *"You don't have a money plan yet"*.
   - Subheading: Explains that creating a personalized plan takes less than 2 minutes without financial jargon.
   - 3 Feature Cards:
     - **Personalized to your income**: Built around actual take-home salary.
     - **Flexible 50/30/20 baseline**: Smart targets tailored to individual lifestyle.
     - **100% private & secure**: Bank-grade encryption with zero advertising tracking.
3. **Action CTAs**:
   - Primary: `[ Create My Plan → ]`: Launches Onboarding Flow (`/onboarding/income`).
   - Secondary: `[ Explore Sample ₹30,000 Plan ↗ ]`: Populates realistic demo figures and immediately opens the dashboard.

---

## 4. Screen 15: Error / Offline State (`/offline`)
- **Matching Mockup:** `imgs/Offline State.png`
- **Components & Styles:** [`src/features/supporting/OfflineStateScreen.jsx`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/supporting/OfflineStateScreen.jsx), [`src/features/supporting/OfflineState.css`](file:///c:/Users/deepa/OneDrive/Desktop/MMA/src/features/supporting/OfflineState.css)

### Key Features
1. **Network Illustration**:
   - Dark circular shield with `WifiOff` icon and radio status badge.
2. **Reassurance & Clarity**:
   - Header: *"Something went wrong"*.
   - Subtitle: Prompts user to check their connection and retry.
3. **Connection Status Card**:
   - Status badge: `Offline / Interrupted`.
   - **Data Protected Banner**: Confirms that saved plans remain securely stored on the local device with zero loss of data.
   - Diagnostic `Check status` button with health check toast.
4. **Action CTAs**:
   - Primary: `[ ↻ Retry Connection ]`: Simulates reconnection sequence with spinning icon, displays success toast, and returns user to their active session.
   - Secondary: `[ ← Back to Previous Step ]`: Returns to dashboard or prior screen.
   - Tertiary: `[ ☷ Go to Dashboard (Cached View) ]`: Opens the cached offline dashboard view.
