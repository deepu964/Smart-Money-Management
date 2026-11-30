# Smart Money Manager (MMA) 💰

A mobile-first personal finance management application designed for young professionals and early earners with a monthly income of ₹15,000–₹50,000.

Smart Money Manager helps users organize their finances through an interactive interface for managing income, expenses and financial planning.

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 19
- **Build Tool:** Vite 6
- **Icons:** Lucide React
- **Styling:** Vanilla CSS with custom design tokens and CSS variables
- **Typography:** Google Fonts – Plus Jakarta Sans and Inter
- **Routing:** Client-side routing using the HTML5 History API

### Backend & Database

**Current Architecture:** Client-Side Single Page Application (SPA).

- Application state and calculations are managed using React hooks (`useState`, `useEffect`).
- Data persistence currently uses browser `localStorage`.
- Node.js, Express.js and MongoDB are not currently connected.
- Firebase Authentication and Firestore are also not currently connected.

The project includes documentation for potential future backend integration using either Firebase or a Node.js, Express.js and MongoDB stack.

## 📚 Project Documentation

The `docs/` directory contains technical documentation and implementation guides.

### Architecture & Technical Documentation

- [Technology Stack and Tools](docs/TECH_STACK_AND_TOOLS.md)
- [System Architecture](docs/ARCHITECTURE.md)

### Backend Implementation Guides

- [Node.js and Express Backend Setup](docs/NODE_BACKEND_SETUP_GUIDE.md)
- [MongoDB Connection and Schemas](docs/MONGODB_CONNECTION_GUIDE.md)
- [Authentication with JWT and bcrypt](docs/AUTH_INTEGRATION_GUIDE.md)

### Application Screen Specifications

- [01 – Landing Page](docs/01_LANDING_PAGE.md)
- [02 – Authentication Flow](docs/02_AUTH_FLOW.md)
- [03 – Onboarding Flow](docs/03_ONBOARDING_FLOW.md)
- [04 – Plan Engine](docs/04_PLAN_ENGINE.md)
- [05 – Home Dashboard](docs/05_HOME_DASHBOARD.md)
- [06 – Money Analysis](docs/06_MONEY_ANALYSIS.md)
- [07 – Supporting Screens](docs/07_SUPPORTING_SCREENS.md)
- [08 – Theme System](docs/08_THEME_SYSTEM.md)

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/deepu964/Smart-Money-Management.git
```

**2. Navigate to the project directory**

```bash
cd Smart-Money-Management
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```



## 🖥️ Live Demo

[Smart Money Manager – Live Application](https://smart-money-management-nine.vercel.app/)

## 👨‍💻 Author

**Deepak MV**

- GitHub: [deepu964](https://github.com/deepu964)
- Portfolio: [Personal Portfolio](https://deepak-portfolio-eta-cyan.vercel.app/)
- LinkedIn: [Deepak MV](https://www.linkedin.com/in/deepak--mv/)

---

*Built with React, JavaScript and Vite.*
