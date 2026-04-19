# Business Finance Manager - Frontend

A polished, multi-page finance dashboard for SMBs in Uzbekistan to manage company cash flow.

## Tech Stack
- React 18
- Vite
- TypeScript
- Tailwind CSS v3
- React Router DOM v6
- TanStack Query
- Axios
- Recharts
- lucide-react

## Setup

1. Make sure the backend (`../backend`) is running on port 3000.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` if not already present, ensuring `VITE_API_URL` points to your backend.
4. Run the development server:
   ```bash
   npm run dev
   ```

## Pages
- **Overview**: High-level stats, latest transactions, and a quick-add form.
- **Transactions**: Full searchable and filterable list of transactions with inline edit and delete.
- **Analytics**: Cash flow trend graph and expense/income breakdown donuts.
- **Categories**: Manager for creating and editing your transaction categories.

## UI Features
- Modern styling with Inter font, soft slate/white colors, emerald (income), and rose (expense) accents.
- Responsive layout with a collapsible sidebar on mobile.
- Custom skeleton loaders and animated entering states for better UX.
- Custom UZS currency formatting.
