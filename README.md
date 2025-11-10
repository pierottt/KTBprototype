# CloudPocket+

CloudPocket+ is a Progressive Web App prototype (Next.js 14 App Router + TypeScript + Tailwind + shadcn/ui) designed for seniors (60+) who want a calm, trustworthy hub for family, savings, healthcare, and investments. The UI now mimics a compact mobile application with a centered “device” shell, large tap targets, and stripped-down surfaces.

## ✨ Highlights
- **Family Portal – “Watching Family Port”** with mocked photo/video cards, reactions, and quick call/message buttons.
- **Cloud Pocket savings goals** featuring large progress displays, KBank-like visuals, and goal creation modal.
- **Transactions with secure review** including document upload, step-by-step layout, and mock confirmations.
- **Chat & Call** spaces for KTB staff and doctors using oversized chat bubbles and quick-call cues, all within the new mobile shell.
- **Stock & Investment dashboard** with simplified stock cards, Recharts portfolio area, and mock Buy/Sell flows.
- **Accessibility-first**: minimum `text-xl`, ≥64px buttons, high-contrast palettes, stepper-like dialogs, and bottom tab navigation.

## 🧱 Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS v4 with custom theme tokens
- shadcn/ui primitives (Button, Card, Dialog, Tabs, Toast, etc.) backed by Radix UI
- Recharts for charts, Lucide icons for pictograms
- Custom React context for global mock state
- PWA manifest + lightweight service worker

## 📂 Folder Overview
```
cloudpocket-plus/
├── app/
│   ├── page.tsx (home dashboard)
│   ├── family/page.tsx
│   ├── savings/page.tsx
│   ├── transactions/page.tsx
│   ├── chat/page.tsx
│   ├── stocks/page.tsx
│   └── api/mock/*/route.ts (JSON endpoints)
├── components/
│   ├── Navbar, Footer, FeatureCard
│   ├── FamilyPortCard, ChatBox, PortfolioChart
│   └── ui/* (shadcn-style primitives)
├── context/mock-data-context.tsx (global mock provider)
├── data/*.json (family, savings, transactions, chat, stocks)
├── public/
│   ├── icons/ (PWA icons)
│   ├── mock/ (family thumbnails)
│   └── service-worker.js
├── styles/globals.css
├── tailwind.config.ts
└── README.md
```

## 🧪 Mock APIs & Data
- JSON sources live in [`/data`](./data) and are exposed via App Router endpoints:
  - `GET /api/mock/family`
  - `GET /api/mock/savings`
  - `GET /api/mock/transactions`
  - `GET /api/mock/chat`
  - `GET /api/mock/stocks`
- `context/mock-data-context.tsx` hydrates pages/components so they stay type-safe and synchronous.

## 📱 PWA Setup
- [`public/manifest.json`](./public/manifest.json) describes icons, theme colors, and standalone display.
- [`public/service-worker.js`](./public/service-worker.js) performs basic install/fetch caching for the main routes.
- `app/layout.tsx` registers the manifest/Apple tags and runs a client-only service worker registrar.

## 🚀 Getting Started
```bash
# install deps
npm install

# run locally
npm run dev

# lint (eslint + type-aware rules)
npm run lint

# production build
npm run build && npm run start
```
The default dev server runs at [http://localhost:3000](http://localhost:3000). All mock JSON is bundled, so no additional services are required.

## 🎨 Accessibility & UX Notes
- Consistent large typography (`text-xl` min) and ≥64px buttons via shadcn variants.
- Soft mint/sky/cream palette defined in `tailwind.config.ts` for visual comfort.
- Dialogs, tabs, and cards use high-contrast borders/shadows for depth and focus states.
- Bottom tab footer plus top hero minimize navigation depth for seniors.

## ✅ Build Checklist
| # | Task | Status |
|---|------|--------|
| 1 | Initialize Next.js project | ✅ |
| 2 | Setup Tailwind & shadcn UI | ✅ |
| 3 | Add mock data files | ✅ |
| 4 | Implement Family Portal page | ✅ |
| 5 | Implement Savings page | ✅ |
| 6 | Add secure transaction confirmation | ✅ |
| 7 | Add Chat & Call mock | ✅ |
| 8 | Add Stock mock | ✅ |
| 9 | Setup PWA (manifest + service worker) | ✅ |
| 10 | Polish accessibility (colors, font size) | ✅ |

## 🔮 Next Ideas
1. Hook up real KTB/KBank APIs or Supabase for live data.
2. Add biometric confirmation (Touch ID / Face ID) for higher assurance.
3. Expand service-worker to support offline queueing of transactions.
