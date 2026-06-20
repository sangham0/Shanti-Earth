# Shanti Earth

Landing page for **Shanti Earth**, a semi-structured perma-retreat in the hills outside Nellivarai, near Kodaikanal, in the Western Ghats.

> Morning practice. Forest air. Simple food. Good work. A place to live close to the land for weeks or months, not a long weekend.

This is a concept mockup. It is not the official Shanti Earth website.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- framer-motion (scroll reveals)
- lucide-react (icons)
- Cormorant Garamond + DM Sans via `next/font`

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page lives in `app/page.tsx`; sections are in `components/sections/`.

## Build

```bash
npm run build
npm start
```

## Routes

- `/` — the landing page
- `/brochure` — a print-styled A4 advertisement (rendered to PDF for offline sharing)

## Deploy

Deploys cleanly on [Vercel](https://vercel.com) with zero configuration (framework preset: Next.js).

---

Imagery and copy belong to Shanti Earth and are used here with permission for this concept. Please do not reuse them elsewhere without consent.
