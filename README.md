# పెళ్లి వంట సరుకులు — Wedding Grocery Manager

A **Telugu-first**, mobile-first PWA for wedding cooks (catering masters) to build,
save, print, and share grocery lists for large events. No English knowledge needed.

## ✨ Features

- **Telugu ⇄ English** toggle across the whole UI (every grocery item has a Telugu name)
- **Dashboard** — welcome hero, live stats (total / today / upcoming), search, recent lists
- **Create wizard** — 3 steps: Details → Groceries → Review
  - 9 categories, 60+ prefilled items with Telugu names & sensible default units
  - Bi-directional search (type `Rice` finds `బియ్యం`, type `బియ్యం` finds Rice)
  - Big **+ / −** quantity controls, unit dropdown (Kg, Gram, Liter, Packet, Box, Piece, Bundle)
  - **Add Custom Item** for anything not in the catalog
- **View / Save** — grouped-by-category display, edit, delete
- **PDF export** (jsPDF + html2canvas — renders Telugu correctly) & **one-click Print**
- **Share** — WhatsApp, native share / copy link, download PDF
- **Offline** — all lists persist in `localStorage`; service worker caches the app shell
- **Premium UI** — glassmorphism, wedding maroon + gold palette, dark/light mode,
  Framer Motion animations, toasts, skeletons, bottom nav + floating action button

## 🛠 Stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Zustand (persisted) ·
Framer Motion · lucide-react · next-themes · jsPDF + html2canvas · PWA (manifest + SW)

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

> The service worker registers only in production, so offline install works after `npm run build && npm start`.

## 📁 Structure

```
src/
  app/            # routes: / (dashboard), /lists, /create, /list/[id]
  components/     # UI, forms, grocery selector, PDF/print, nav, toasts
  lib/            # types, i18n (Telugu), grocery catalog, store, pdf, utils
public/           # manifest.json, icon.svg, sw.js
```

## 🔮 Designed for future growth

The data model & store are structured to later add: login, cloud sync,
expense tracking, cost calculator, vendor/worker management, menu planner,
and guest-based quantity calculation.
