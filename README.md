# FinFlow — Finance Dashboard

A professional, full-featured Finance Dashboard built with **Next.js 14** (App Router), **TypeScript**, **Tailwind CSS**, **Zustand**, **Recharts**, and **Framer Motion**.

---

## Features

### Authentication & Routing
- Login page with email, password, and role selection (Admin / User)
- Mock authentication (no backend needed)
- Role-based routing: Admin → `/admin/*`, User → `/users/*`
- Route protection with redirect to `/login` if unauthenticated
- Prevents users from accessing admin routes

### Layout
- Collapsible sidebar with Lucide icons and active route highlight
- Sticky header with role switcher, dark mode toggle, and logout
- Fully responsive design

### Dashboard
- Summary cards: Total Balance, Income, Expenses with trend indicators
- Monthly trend line chart (Recharts)
- Category breakdown doughnut chart
- Recent transactions table with quick navigation

### Transactions
- Full data table with Date, Description, Category, Type, Amount
- Search across description, category, amount
- Filter by type, category
- Advanced filters: date range, amount range
- Sortable columns (date, amount, category, description)
- Pagination (8 per page by default)
- Admin: Add / Edit / Delete with animated modal + validation
- User: Read-only with tooltip "Only admin can edit"
- Export to CSV and JSON

### Insights
- Expense change % vs last month with smart messages
- Savings rate with contextual advice
- Highest spending category
- Average monthly income
- Monthly income vs expense bar chart
- Top categories horizontal bar chart
- Budget tracker: set monthly limit, progress bar, overspend warning

### Tech Features
- Zustand for state management (auth, transactions, UI)
- localStorage persistence via `zustand/middleware`
- Simulated async API calls with `setTimeout`
- Loading skeletons and empty states
- Toast notifications via `react-hot-toast`
- Framer Motion animations on cards, modals, table rows
- Full dark mode support
- 50+ seed transactions across 3 months

---

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Extract the zip / clone the repo
cd finflow

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

The app redirects from `/` → `/login` automatically.

### Demo Credentials
The login form is pre-filled with demo credentials:
- **Email:** `demo@finflow.app`
- **Password:** `demo1234`
- **Role:** Select **Admin** (full CRUD) or **User** (read-only)

---

## Project Structure

```
finflow/
├── app/                          # Next.js App Router
│   ├── globals.css               # Design tokens + Tailwind
│   ├── layout.tsx                # Root layout with Providers
│   ├── page.tsx                  # Redirects to /login
│   ├── login/page.tsx            # Login page
│   ├── admin/
│   │   ├── dashboard/page.tsx
│   │   ├── transactions/page.tsx
│   │   └── insights/page.tsx
│   └── users/
│       ├── dashboard/page.tsx
│       ├── transactions/page.tsx
│       └── insights/page.tsx
├── components/
│   ├── providers.tsx             # Dark mode + Toast provider
│   ├── RouteGuard.tsx            # Auth/role protection
│   ├── layout/
│   │   ├── Sidebar.tsx           # Collapsible sidebar
│   │   ├── Header.tsx            # Top header
│   │   └── DashboardLayout.tsx   # Sidebar + Header wrapper
│   ├── ui/index.tsx              # StatCard, Badge, Skeleton, EmptyState…
│   ├── charts/index.tsx          # Recharts wrappers
│   ├── dashboard/
│   │   ├── DashboardContent.tsx
│   │   ├── InsightsContent.tsx
│   │   └── BudgetTracker.tsx
│   └── transactions/
│       ├── TransactionModal.tsx  # Framer Motion modal
│       ├── FiltersBar.tsx
│       ├── TransactionsTable.tsx
│       └── TransactionsContent.tsx
├── hooks/
│   └── useFinance.ts             # Memoized computed data hooks
├── lib/
│   ├── constants.ts              # Colors, categories, nav items
│   ├── utils.ts                  # Filter, sort, stats, export helpers
│   ├── mockData.ts               # 50+ seed transactions
│   └── mockApi.ts                # Async API simulation
├── store/
│   ├── authStore.ts              # Auth + role (persisted)
│   ├── transactionStore.ts       # Transactions + filters + budget (persisted)
│   └── uiStore.ts                # Sidebar + dark mode (persisted)
└── types/index.ts                # All TypeScript types
```

---

## Build for Production

```bash
npm run build
npm start
```

---

## Customisation Tips

- **Add new categories:** Edit `CATEGORIES_BY_TYPE` in `lib/constants.ts`
- **Change page size:** Edit `DEFAULT_PAGE_SIZE` in `lib/constants.ts`
- **Currency symbol:** Change `₹` to `$` in `lib/utils.ts → formatCurrency`
- **Color theme:** Edit CSS variables in `app/globals.css`
- **Seed data:** Edit `lib/mockData.ts`
