# Dhruvil Parmar — Portfolio

Full-stack MERN developer portfolio split into a React + Vite frontend (`client/`) and an Express + MongoDB backend (`server/`).

## Structure

```text
Portfolio/
├── client/   # React 19, Vite, Tailwind CSS v4, Framer Motion, React Router
└── server/   # Node.js, Express, Mongoose, Zod, Nodemailer, Helmet, Rate Limit
```

## Features

- **Projects**: Real screenshots (compressed JPG), click-to-zoom lightbox, verified problem/solution/database case studies, direct Live Demo & GitHub links.
- **Live LeetCode Stats (`GET /api/leetcode`)**: Fetches real public profile data via LeetCode GraphQL, cached in MongoDB for 6 hours with stale-cache fallback (`503` if upstream fails with no cache).
- **Contact Form (`POST /api/contact`)**: Zod validation, honeypot field, 5 req / 15 min per-IP rate limiting, MongoDB persistence, and Gmail SMTP notification via Nodemailer (`replyTo` set to visitor email).
- **Theme & Accessibility**: Follows OS `prefers-color-scheme` by default (with manual light/dark toggle persisted in `localStorage`), reduced-motion support, keyboard focus outlines, 404 page, SEO/Open Graph preview image, `sitemap.xml`, and `robots.txt`.

## Environment Variables

### `server/.env` (see `server/.env.example`)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=<your-mongodb-atlas-uri>
CLIENT_URL=http://localhost:5173
LEETCODE_USERNAME=Dhruvilparmar20
SMTP_USER=<your-gmail>
SMTP_PASS=<your-gmail-app-password>
CONTACT_TO_EMAIL=dhruvilparmar1819@gmail.com
```

### `client/.env` (see `client/.env.example`)
```env
VITE_API_URL=http://localhost:5000
```

Never commit `.env` files.

## Local Development

```bash
# Terminal 1 — Backend
cd server
npm install
npm run dev

# Terminal 2 — Frontend
cd client
npm install
npm run dev
```

## Scripts

- **Server**: `npm run dev` | `npm start` | `npm test` (automated API test suite using `node:test`)
- **Client**: `npm run dev` | `npm run build` | `npm run lint` | `npm run preview`

## Deployment (Vercel)

Deploy `client/` and `server/` as two separate Vercel projects:
- **Client**: Root Directory = `client`, Framework = Vite, set `VITE_API_URL` to your deployed server URL. Uses `client/vercel.json` for SPA route rewrites.
- **Server**: Root Directory = `server`, add all keys from `server/.env.example` in Vercel Environment Variables (set `CLIENT_URL` to your deployed client URL). Uses `server/vercel.json`.

Before sharing publicly, replace `https://your-domain.vercel.app` in `client/public/sitemap.xml` and `client/public/robots.txt`, and place your resume PDF at `client/public/Dhruvil_Parmar_Resume.pdf`.
