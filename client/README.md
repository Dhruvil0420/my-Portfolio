# Portfolio Client

React 19 + Vite + Tailwind CSS v4 frontend for Dhruvil Parmar's MERN Stack Developer portfolio.

## Features

- Winter Ice design system with light/dark themes following OS `prefers-color-scheme` (manual toggle persisted in `localStorage`).
- Frosted glass navbar & cards, scoped Home hero snowfall canvas (60 desktop / 25 mobile flakes, reduced-motion safe, on/off toggle).
- Project showcase with compressed WebP screenshots, uncropped `object-contain` frames, click-to-expand lightbox (keyboard arrows, Esc, scroll lock), and verified case studies.
- Live LeetCode DSA dashboard (`GET /api/leetcode`) with loading skeleton, error retry, stale notice, heatmap, topic counts, and recent submissions.
- Contact form (`POST /api/contact`) with validation, honeypot field, and server error handling.

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Scripts

```bash
npm install     # Install dependencies
npm run dev     # Start Vite dev server
npm run lint    # Run Oxlint checks
npm run build   # Build production bundle to dist/
npm run preview # Preview production build locally
```
