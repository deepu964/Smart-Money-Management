# Tech Stack, Tools & Architecture Guide

> **Project:** Smart Money Manager (MMA)  
> **Status:** Active Client-Side Application (Phase 1–8 Complete)  
> **Target Audience:** Young professionals & early earners (₹15,000–₹50,000/mo)

---

## Executive Summary: What is Currently Used vs. Planned?

| Layer | Currently Used in Project | Is MongoDB or Firebase Connected? | Planned / Future Ready |
|---|---|---|---|
| **Frontend** | **React 19**, **Vite 6**, **Vanilla CSS**, **Lucide Icons** | N/A | React 19 Client SPA |
| **Routing & Navigation** | Custom **HTML5 History API** Router (`pushState`) | N/A | React Router / TanStack (optional) |
| **State Management** | **React State (`useState`, `useEffect`)** | N/A | React Context / Zustand (if needed) |
| **Current Data Storage** | **Browser `localStorage`** + in-memory state | ❌ **Neither is connected yet** | Client-side persistent cache |
| **Backend API** | ❌ **None currently running** (Pure Client App) | No backend server yet | **Node.js + Express** (or Next.js/Serverless) |
| **Database** | ❌ **No database connected yet** | ❌ Neither Mongo nor Firebase | **Firebase** or **MongoDB** (explained below) |
| **Authentication** | Mock state in React (`user.isLoggedIn`) | ❌ No external auth provider | **Firebase Auth** or **JWT / OAuth2** |

---

## 1. Frontend Technologies (Currently Active)

### 1.1 Core Framework & Runtime
- **React 19 (`^19.0.0`)**: 
  - Declarative component-based user interface.
  - Features modular components for every screen (Welcome, Login, SignUp, Onboarding steps, Plan Customizer, Dashboard, Analysis, Profile Settings, Offline/Empty states).
- **Vite 6 (`^6.2.0`)**:
  - Blazing fast modern development server and build tool.
  - Native ES module HMR (Hot Module Replacement).
  - Uses `@vitejs/plugin-react` for JSX compilation.

### 1.2 Styling & Design System
- **Vanilla CSS (No Tailwind)**:
  - Custom design tokens in `src/index.css` via CSS variables (`--color-canvas-app`, `--color-card`, `--color-brand-primary`, etc.).
  - Feature-scoped modular stylesheets:
    - `Auth.css`
    - `Dashboard.css`
    - `MoneyPlan.css`
    - `Onboarding.css`
    - `Analysis.css`
    - `ProfileSettings.css`, `EmptyState.css`, `OfflineState.css`
- **Mobile-First Layout Container**:
  - Constrained to mobile viewport (`max-width: 480px`, centered with subtle box-shadow for desktop simulation).
- **Theme Engine**:
  - Full Light/Dark mode with automatic storage in `localStorage.getItem('smm_theme')`.
  - Driven by `data-theme="light"` or `data-theme="dark"` on the root `<html>` element.

### 1.3 UI Icons & Typography
- **Lucide React (`^1.16.0`)**:
  - Clean, tree-shakeable icon set for fintech actions (wallet, arrows, security badges, pie charts, sun/moon theme toggles, checkmarks).
- **Typography (Google Fonts)**:
  - **Primary:** `Plus Jakarta Sans` (headings, balance displays, action buttons).
  - **Secondary:** `Inter` (body copy, subtitles, metadata).

### 1.4 Routing & Navigation
- **HTML5 History API**:
  - Custom client-side routing mapping paths (`/`, `/login`, `/signup`, `/onboarding/income`, `/plan/suggested`, `/dashboard`, `/analysis`, etc.) to components without page reloads.
  - Full browser back/forward button support (`window.addEventListener('popstate')`).

---

## 2. Backend Status (Where does data live right now?)

### Current Situation:
- **There is NO backend server in the folder currently.**
- The application is a **pure client-side single-page application (SPA)**.
- Form submissions (Income, Expenses, Allocations) update React state in `App.jsx` and persist to `localStorage`.
- Calculations for the **50/30/20 budget allocation** run instantly in JavaScript on the user's device.

---

## 3. Database Clarification: MongoDB vs. Firebase

You specifically asked: **"mongo or fire base?"**

> ⚠️ **Neither MongoDB nor Firebase is currently installed in `package.json`.**  
> However, the project PRD specifies that the app is architected so either can be connected easily.

Here is a full clarity breakdown comparing the two choices for this project:

| Feature / Criterion | Option A: **Firebase** | Option B: **MongoDB + Node.js** |
|---|---|---|
| **What it is** | Google's Backend-as-a-Service (BaaS) | NoSQL Database paired with a Node/Express backend |
| **Authentication** | **Built-in & Turnkey** (Google Sign-In, Email/Password, Phone OTP) with 10 lines of code | Custom implementation needed (JWT tokens, bcrypt passwords, cookie sessions) |
| **Database Engine** | **Cloud Firestore** (NoSQL document/collection DB) | **MongoDB Atlas** (Flexible JSON BSON document DB) |
| **Backend Server Required?** | ❌ **No backend server needed**. React connects directly via Firebase SDK using security rules. | ✅ **Yes**, you must create an Express.js or Fastify server to talk to Mongo securely. |
| **Setup Speed** | **Fastest (10–15 minutes)**. Zero server maintenance. | Moderate (requires setting up routes, controllers, Mongoose schemas). |
| **Offline Support** | Built-in offline persistence cache in Firestore SDK. | Requires custom client-side caching (e.g. IndexedDB/Dexie). |
| **Best suited for** | **Fast launch, solo developer, mobile-first apps, MVP to production.** | **Custom business logic, enterprise apps, complex aggregations.** |

### Recommendation for this project:
- **If you want zero server setup & instant login/saving:** Use **Firebase** (`firebase` npm package with Firebase Auth & Cloud Firestore).
- **If you want a traditional MERN stack (MongoDB, Express, React, Node):** Build a small `server/` directory with Express + `mongoose`.

---

## 4. Complete Project Directory & Tools Map

```text
MMA/
├── docs/                               # Specification & Architecture Documentation
│   ├── ARCHITECTURE.md                 # System overview, design tokens, data model
│   ├── TECH_STACK_AND_TOOLS.md         # This tech stack & tools breakdown
│   ├── 01_LANDING_PAGE.md              # Screen 1 spec
│   ├── 02_AUTH_FLOW.md                 # Screens 2 & 3 (Login / Signup)
│   ├── 03_ONBOARDING_FLOW.md           # Screens 4-6 (Income, Expenses, Priority)
│   ├── 04_PLAN_ENGINE.md               # Screens 7-10 (Plan generation & customizer)
│   ├── 05_HOME_DASHBOARD.md            # Screen 11 (Main balance & buckets)
│   ├── 06_MONEY_ANALYSIS.md            # Screen 12 (Insights & recommendations)
│   ├── 07_SUPPORTING_SCREENS.md        # Screens 13-15 (Profile, Empty, Offline)
│   └── 08_THEME_SYSTEM.md              # Light & Dark theme documentation
├── imgs/                               # Official design mockup references (15 screens)
├── src/                                # Frontend Source Code (React 19)
│   ├── features/                       # Screen modules
│   │   ├── landing/                    # WelcomeScreen.jsx
│   │   ├── auth/                       # LoginScreen.jsx, SignUpScreen.jsx
│   │   ├── onboarding/                 # Income, Fixed Expenses, Priority screens
│   │   ├── moneyPlan/                  # PlanGeneration, SuggestedPlan, CustomizeRule, PlanSaved
│   │   ├── dashboard/                  # HomeDashboardScreen.jsx
│   │   ├── analysis/                   # MoneyAnalysisScreen.jsx
│   │   └── supporting/                 # ProfileSettings, EmptyState, OfflineState
│   ├── App.jsx                         # Main application state & client-side router
│   ├── index.css                       # Global design system & theme tokens
│   └── main.jsx                        # React 19 DOM bootstrap
├── index.html                          # HTML shell with Google Fonts
├── package.json                        # Dependency declarations & scripts
└── vite.config.js                      # Vite bundler configuration
```

---

## 5. Summary Checklist of All Tools & Packages

- [x] **React 19.0.0**: UI Component Library
- [x] **Vite 6.2.0**: Fast build tool & dev server
- [x] **Lucide React 1.16.0**: Vector icons
- [x] **Vanilla CSS Variables**: Design tokens & theming (Light + Dark)
- [x] **Browser LocalStorage**: Current client-side data persistence
- [ ] **Firebase** *(Not installed yet — optional cloud BaaS for Auth + Firestore)*
- [ ] **MongoDB** *(Not installed yet — optional MERN stack database)*
- [ ] **Node.js / Express** *(Not installed yet — optional custom REST backend)*
