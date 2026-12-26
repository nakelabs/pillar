# Pillar

Ultra-minimalist, single-viewport (`100dvh`) Swiss-style landing page for **Pillar** (by Pillar Technologies).

## Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`Space Grotesk` + `JetBrains Mono`)
- **Motion:** Framer Motion
- **Icons:** Lucide React

## Project Structure

```text
pillar/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── brand/          # Geometric brand marks (PillarLogo)
│   │   ├── layout/         # Single-viewport structural regions (TopNav, Centerpiece, ProductDock)
│   │   ├── pages/          # Full-viewport views (AboutView, EcosystemView + ecosystem/)
│   │   ├── ui/             # Reusable overlay & dialog primitives (Modal)
│   │   └── index.ts
│   ├── data/               # Static navigation and product catalog copy
│   ├── hooks/              # Custom React hooks (useEscapeKey)
│   ├── styles/             # Global stylesheet & Tailwind theme tokens
│   ├── types/              # Shared TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Run TypeScript typecheck and build production bundle
- `npm run preview` — Preview production build locally
