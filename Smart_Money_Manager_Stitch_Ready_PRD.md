# Smart Money Manager — Stitch-Ready PRD

## 1. Product Overview

**Product:** Smart Money Manager

**Type:** Mobile-first personal money management application.

### Core idea

The application helps people manage their salary/income without requiring financial knowledge.

The core journey is:

**Income → Fixed Expenses → Financial Priority → Suggested Money Plan → Customize Rule → Save → Dashboard → Analysis & Suggestions**

The app can use the **50/30/20 rule as a starting point**, but it must never force the user to follow that rule. The user can customize percentages/amounts and create their own money-management rule.

### Product promise

> Tell us about your money. We'll help you make a simple plan.

---

# 2. MVP Goal

The small project should prove one important idea:

> **A user can enter their income and basic financial situation, receive a personalized money plan, change the plan according to their needs, save it, and understand how to manage their money through simple analysis and suggestions.**

Do not make the first version unnecessarily large.

---

# 3. Target Users

- Young professionals receiving their first salary
- People earning approximately ₹15,000–₹50,000 per month
- Students and early-career workers
- People who want to save but don't know how much
- People who prefer simple guidance instead of financial terminology

---

# 4. Core Product Principles

### Simple
A beginner should understand every screen immediately.

### Actionable
Every important screen should tell the user what they can do next.

### Flexible
The app recommends a plan, but the user controls the final rule.

### Personalized
The suggested plan should consider income, fixed costs and the user's priority.

### Transparent
Explain why a suggested allocation was created.

### Privacy-first
Only collect information required for the current product experience.

### Educational
Suggestions should be presented as planning guidance, not guaranteed financial advice.

---

# 5. MVP Pages

Create these pages only:

1. Landing / Welcome
2. Login
3. Sign Up
4. Income Setup
5. Fixed Expenses
6. Financial Priority
7. Plan Generation
8. Suggested Money Plan
9. Customize / Create Your Own Rule
10. Plan Saved
11. Home Dashboard
12. Money Analysis & Suggestions
13. Profile / Settings
14. Empty State
15. Error / Offline State

The main product journey uses the first 12 screens. Profile, empty and error states are supporting screens.

---

# 6. Main User Flow

```text
Landing
   ↓
Login / Sign Up
   ↓
Income Setup
   ↓
Fixed Expenses
   ↓
Financial Priority
   ↓
Plan Generation
   ↓
Suggested Money Plan
   ↓
   ├── Looks Good
   │      ↓
   │   Plan Saved
   │
   └── Adjust My Plan
          ↓
     Create Your Own Rule
          ↓
       Plan Saved
          ↓
       Dashboard
          ↓
   Money Analysis
```

---

# 7. Architecture Context

The eventual implementation will use a **Feature + Layered Architecture**.

This PRD is for the UI/design phase, but the pages should be designed so they map cleanly to features.

Suggested feature areas:

```text
features/
├── auth/
├── onboarding/
├── moneyPlan/
├── dashboard/
└── analysis/
```

The Stitch design should not create unrelated screens or features.

---

# 8. Design Direction

Create a modern, clean, trustworthy fintech-style interface.

### Feel

- Friendly
- Calm
- Simple
- Professional
- Beginner-friendly
- Modern
- Trustworthy

### Avoid

- Complex financial dashboards
- Trading-platform appearance
- Dense tables
- Too many charts
- Excessive gradients
- Complicated financial terminology
- Overloaded screens

### Visual hierarchy

Money values should be highly visible.

Use:

- Large readable ₹ amounts
- Clear headings
- Rounded cards
- Progress indicators
- Simple donut/stacked-bar charts
- Clear primary buttons
- Short supporting explanations

---

# 9. Design System

## Typography

Use a clean modern sans-serif font.

Hierarchy:

- Large page title
- Medium section title
- Large bold money amount
- Clear percentage
- Comfortable body text
- Small helper text

## Spacing

Use an 8px spacing system.

## Components

Create reusable:

- Primary button
- Secondary button
- Text button
- Input
- Amount input
- Selectable card
- Category card
- Summary card
- Progress bar
- Donut chart
- Slider
- Alert
- Success state
- Error state
- Loading state

## Colors

Use a restrained fintech palette.

The primary action color should be visually clear but not aggressive.

Use semantic colors carefully for:

- Success
- Warning
- Error
- Neutral information

Do not communicate important information through color alone.

## Responsive

Design mobile-first.

The same design should adapt cleanly to tablet and desktop widths.

---

# 10. SCREEN 1 — Landing / Welcome

## Goal

Explain the application in a few seconds.

## Content

### Headline

**Manage your money with a plan that works for you.**

### Supporting text

**Tell us about your income and expenses. We'll help you create a simple monthly money plan.**

### Primary CTA

**Get Started**

### Secondary CTA

**Log In**

## Visual

Create a simple illustration showing income being divided into purposes:

- Needs
- Wants
- Savings
- Emergency
- Other

## Interactions

**Get Started → Sign Up**

**Log In → Login**

---

# 11. SCREEN 2 — Login

## Goal

Allow existing users to access their account.

## UI

- Logo
- Heading: **Welcome back**
- Email input
- Password input
- Show/hide password
- Login button
- Forgot password
- Sign Up link

## States

Create designs for:

- Default
- Loading
- Invalid email
- Wrong credentials
- Network error

## Navigation

Successful login:

- If user has a saved plan → Dashboard
- If user has no plan → Income Setup

---

# 12. SCREEN 3 — Sign Up

## Goal

Create a new user account.

## UI

- Logo
- Heading: **Create your account**
- Name input
- Email input
- Password input
- Confirm password
- Create Account button
- Login link

## States

- Default
- Validation error
- Loading
- Email already exists
- Network error

## Navigation

Successful signup → Income Setup

---

# 13. SCREEN 4 — Income Setup

## Goal

Understand the user's income.

## Progress

**Step 1 of 3**

## Heading

**How much do you earn?**

## UI

Large ₹ amount input.

Income frequency:

- Monthly
- Bi-weekly
- Weekly

## Helper

**Use your usual income amount. You can change it later.**

## CTA

**Continue**

## Validation

- Amount required
- Amount must be greater than zero
- Continue disabled until valid

## Data

```text
monthly_income
income_frequency
```

## Navigation

Continue → Fixed Expenses

---

# 14. SCREEN 5 — Fixed Expenses

## Goal

Understand unavoidable monthly costs before suggesting a plan.

## Progress

**Step 2 of 3**

## Heading

**What are your fixed monthly costs?**

## Expense categories

- Rent
- EMI / Loan
- Utilities
- Subscriptions
- Family Support
- Add Other

Each category should allow an amount.

## Live summary

Example:

**Fixed costs this month**

**₹13,000**

## CTA

**Continue**

## Data

```text
fixed_expenses[]
total_fixed_expenses
```

## Navigation

Continue → Financial Priority

---

# 15. SCREEN 6 — Financial Priority

## Goal

Understand what matters most to the user.

## Progress

**Step 3 of 3**

## Heading

**What matters most to you right now?**

## Options

### Build an emergency fund
Build a financial safety buffer.

### Save more
Increase the amount set aside for future needs.

### Get out of debt
Focus more strongly on debt obligations.

### Just want a clear plan
Get a balanced starting point.

Only one option needs to be selected for the MVP.

## CTA

**Create My Plan**

## Data

```text
primary_goal
```

## Navigation

Create My Plan → Plan Generation

---

# 16. SCREEN 7 — Plan Generation

## Goal

Show that the application is processing the user's information.

## Visual

Friendly lightweight animation involving:

- Income
- Fixed costs
- Categories
- Percentages
- Money being organized

## Heading

**Building your plan…**

## Supporting text

**We're looking at your income, fixed costs and priority.**

## Behavior

Automatically move to Suggested Money Plan after a short loading transition.

No complex interaction required.

---

# 17. SCREEN 8 — Suggested Money Plan

## Goal

This is the main payoff screen.

The user should immediately understand how their income can be divided.

## Header

**Here's your plan**

## Example

For an income of ₹30,000:

| Category | Amount | Percentage |
|---|---:|---:|
| Needs | ₹15,000 | 50% |
| Wants | ₹4,500 | 15% |
| Savings | ₹6,000 | 20% |
| Emergency Fund | ₹3,000 | 10% |
| Other | ₹1,500 | 5% |

Use a simple donut chart or stacked bar.

## Category Cards

Each card contains:

- Category
- Amount
- Percentage
- Short explanation

Example:

**Emergency Fund**

**₹3,000 · 10%**

“Helps build a safety buffer for unexpected costs.”

## Important note

**This is a starting point — change anything below.**

## Actions

Primary:

**Looks Good**

Secondary:

**Adjust My Plan**

## Navigation

Looks Good → Plan Saved

Adjust My Plan → Customize Rule

## Data

```text
suggested_plan[]
```

---

# 18. SCREEN 9 — Customize / Create Your Own Rule

## Goal

Give the user complete control over the final money allocation.

## Header

**Make this plan yours**

## Supporting text

**Change the percentages or amounts. You are in control of your plan.**

## Editable categories

- Needs
- Wants
- Savings
- Emergency Fund
- Other

Each row contains:

- Category name
- Percentage
- Amount
- Slider or editable input

## Total

Example:

**₹30,000 planned**

**100% allocated**

## Invalid states

If under:

**₹1,500 left to allocate**

If over:

**Your plan is ₹1,500 over your income**

## Actions

- Reset to 50/30/20
- Add category
- Rename category
- Rule name input
- Save as My Rule

Default rule name:

**My Rule**

## Important behavior

The final allocation must equal the user's available income.

If possible, changing one category should intelligently update the remaining allocation.

Otherwise clearly show the remaining/overallocated amount.

## Data

```text
custom_plan[]
rule_name
```

---

# 19. SCREEN 10 — Plan Saved

## Goal

Give clear confirmation.

## Visual

Simple success illustration/checkmark.

## Heading

**Your plan is ready**

## Supporting text

**Your monthly money plan has been saved.**

## CTA

**Go to Dashboard**

## Navigation

→ Dashboard

---

# 20. SCREEN 11 — Home Dashboard

## Goal

Give the user a quick view of their saved money plan.

The MVP dashboard is about the **plan**, not live expense tracking.

## Header

**Good morning, [Name]**

**September 2026**

## Income Card

**Monthly income**

**₹30,000**

## Money Plan

**Your money plan**

Display:

- Needs — ₹15,000 — 50%
- Wants — ₹4,500 — 15%
- Savings — ₹6,000 — 20%
- Emergency — ₹3,000 — 10%
- Other — ₹1,500 — 5%

Use a simple visual breakdown.

## Actions

**Adjust My Plan**

**View Analysis**

## Small message

**Expense tracking is coming soon.**

## Navigation

For the MVP, keep navigation simple.

Do not create the full Phase 2 bottom navigation.

---

# 21. SCREEN 12 — Money Analysis & Suggestions

## Goal

Answer:

> **How am I managing my money according to my plan?**

## Header

**Your Money Analysis**

## Summary Cards

### Fixed Costs

Example:

**43% of your income**

Supporting text:

**Your fixed costs take a significant part of your monthly income.**

### Savings

Example:

**₹6,000 planned**

Supporting text:

**You are setting aside 20% of your income for savings.**

### Emergency Fund

Example:

**₹3,000 planned**

Supporting text:

**You have a dedicated amount for unexpected expenses.**

## Suggestions

Show 2–3 simple actionable suggestions.

### Suggestion 1

**Review flexible spending**

“Your fixed costs already take a large part of your income. You may want to review non-essential subscriptions or flexible spending.”

### Suggestion 2

**Protect your savings**

“Try to treat your planned savings amount as part of your monthly plan rather than whatever is left at the end.”

### Suggestion 3

**Review when things change**

“If your income, rent, EMI or other fixed costs change, update your money plan.”

## Language rules

Use:

- “You may consider…”
- “Your plan suggests…”
- “One option is…”

Avoid:

- “You must…”
- “This is guaranteed…”
- Specific investment buy/sell recommendations.

---

# 22. SCREEN 13 — Profile / Settings

## Goal

Keep account management simple.

## UI

- Profile name
- Email
- Edit basic information
- Current rule name
- Edit Money Plan
- Logout

Do not add complex settings to the MVP.

---

# 23. SCREEN 14 — Empty State

## Goal

Show a useful state when no money plan exists.

## Heading

**You don't have a money plan yet**

## Supporting text

**Create a simple plan based on your income and priorities.**

## CTA

**Create My Plan**

Use a friendly illustration/icon.

---

# 24. SCREEN 15 — Error / Offline State

## Heading

**Something went wrong**

## Supporting text

**We couldn't complete that step. Please try again.**

## CTA

**Retry**

Do not expose technical error details to normal users.

---

# 25. Core Budget Logic

The app should use 50/30/20 as a familiar starting point.

However, the application must not blindly force it.

The suggested plan should consider:

- Monthly income
- Fixed expenses
- Financial priority

Then generate a suggested allocation.

The result is a **planning suggestion**, not guaranteed financial advice.

## Example

Income:

**₹30,000**

Starting example:

```text
Needs        ₹15,000   50%
Wants         ₹4,500   15%
Savings       ₹6,000   20%
Emergency     ₹3,000   10%
Other         ₹1,500    5%
────────────────────────
Total        ₹30,000  100%
```

The user can change this.

Example custom rule:

```text
Needs        50%
Wants        10%
Savings      20%
Emergency    15%
Other         5%
────────────────
Total       100%
```

These percentages are examples only.

---

# 26. Data Reference

Use these concepts consistently in the design:

```text
monthly_income
income_frequency

fixed_expenses[]
total_fixed_expenses

primary_goal

suggested_plan[]
custom_plan[]
rule_name
```

---

# 27. Stitch Design Rules

When generating the UI:

1. Generate all screens using one consistent design system.
2. Keep the interface mobile-first.
3. Reuse components.
4. Keep money amounts prominent.
5. Use ₹ formatting.
6. Use simple English.
7. Keep forms short.
8. Show onboarding progress.
9. Always provide a clear next action.
10. Show validation near the relevant input.
11. Use friendly loading states.
12. Use simple charts only when they improve understanding.
13. Do not make the app look like a trading platform.
14. Do not create Phase 2 screens.
15. Do not add features not described in this PRD.
16. Keep the suggested plan editable.
17. Make the custom-rule experience a major part of the product.
18. Keep the dashboard simple.
19. Make the analysis understandable to a beginner.
20. Keep all terminology consistent across screens.

---

# 28. Prototype Interactions

The Stitch prototype should demonstrate this complete path:

### Landing

Get Started → Sign Up

Log In → Login

### Sign Up

Create Account → Income Setup

### Login

Login → Dashboard if existing plan

Login → Income Setup if no plan

### Onboarding

Income → Fixed Expenses → Financial Priority

### Plan

Financial Priority → Plan Generation → Suggested Plan

### Suggested Plan

Looks Good → Plan Saved

Adjust My Plan → Customize Rule

### Customize

Save as My Rule → Plan Saved

### Saved

Go to Dashboard → Dashboard

### Dashboard

View Analysis → Analysis

Adjust My Plan → Customize Rule

### Analysis

Back → Dashboard

---

# 29. Sample Prototype User

Use this data when demonstrating the prototype:

```text
Name: Deepak
Monthly Income: ₹30,000

Rent: ₹10,000
EMI: ₹3,000

Priority:
Build an emergency fund
```

The UI should show how the suggested plan is generated and then allow the user to modify it.

Do not hard-code the product concept around this personal example in the final design; it is only prototype data.

---

# 30. States to Design

At minimum, represent:

### Buttons
- Default
- Hover/pressed where appropriate
- Disabled
- Loading

### Inputs
- Empty
- Focused
- Filled
- Invalid
- Disabled

### Onboarding
- Valid
- Invalid
- Loading

### Money Plan
- Suggested
- Customized
- Underallocated
- Overallocated
- Saved

### API/App
- Loading
- Success
- Error
- Offline
- Empty

---

# 31. Small Project Boundary

The MVP ends after:

**Dashboard + Money Analysis + basic Profile/Settings**

Do not add:

- Expense tracking
- Transaction history
- Savings goals
- Investment goals
- Stocks
- Mutual funds
- Gold
- Investment recommendations
- Advanced analytics
- Notifications
- Monthly review
- Complex financial reports

Those are future expansion features.

---

# 32. Future Expansion — Not for This Stitch Generation

The architecture should allow future features, but Stitch should not generate them now.

Possible Phase 2:

- Expense tracking
- Transaction list
- Savings goals
- Goal progress
- Monthly insights
- Monthly review
- Notifications
- Advanced analytics
- Educational investment planning
- Profile/settings expansion

---

# 33. Definition of Done

The Stitch design is complete when:

- All 15 specified screens/states exist.
- The core 12-screen journey is connected.
- The visual system is consistent.
- Income setup is clear.
- Fixed expenses are clear.
- Financial priority is clear.
- Suggested money plan is understandable.
- 50/30/20 is shown as a starting point, not a mandatory rule.
- Custom rule editing is easy to understand.
- Plan total validation is represented.
- Dashboard clearly displays the saved plan.
- Analysis gives simple suggestions.
- Loading, empty and error states exist.
- No unrelated Phase 2 screens are generated.

---

# 34. Final Stitch Prompt

Create a complete mobile-first personal finance application called **Smart Money Manager** based strictly on this PRD.

The product helps users manage their income by turning their salary into a simple personalized money plan.

The core journey must be:

**Landing → Login/Sign Up → Income → Fixed Expenses → Financial Priority → Plan Generation → Suggested Money Plan → Customize Rule (optional) → Plan Saved → Dashboard → Money Analysis → Profile/Settings**

Use **50/30/20 as a starting budgeting framework**, but never force users to follow it. The user must be able to customize the allocation and create their own rule.

The application should feel modern, clean, trustworthy, friendly and beginner-friendly.

Use Indian rupee formatting (₹).

Prioritize:
- Large readable money values
- Simple cards
- Clear hierarchy
- Progress indicators
- Simple charts
- Short explanations
- Strong CTA hierarchy
- Mobile-first responsive layouts
- Consistent reusable components

Create all screens and states described in this PRD.

Do not generate Phase 2 functionality.

Do not add:
- Expense tracking
- Transaction history
- Investment screens
- Stocks
- Mutual funds
- Gold
- Savings goals
- Notifications
- Advanced analytics
- Monthly reviews

The most important experience is:

**User tells the app how much they earn → tells the app about fixed costs → chooses what matters most → receives a suggested plan → can change the plan → saves it → sees the plan on the dashboard → gets simple analysis and suggestions.**

Make the final Stitch prototype feel like a real product that can later be implemented using React, Node.js, Express, MongoDB and Firebase Authentication.
