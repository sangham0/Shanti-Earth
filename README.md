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
- `/perma-stay` — the same landing page, at its public address on shanti.earth (`/perma-retreat` redirects here)
- `/brochure` — the downloadable A4 brochure (`public/brochure.pdf`); the HTML it is rendered from lives at `/brochure/print`

## Domains

`shanti.earth` is shared with the main Shanti Farms site, which is built on Zoho Sites and stays there:

- `www.shanti.earth` — Zoho Sites (a CNAME to Zoho). Do not point it at Vercel or add it to this Vercel project: that would replace the Shanti Farms site.
- `shanti.earth` — this Vercel project. It serves `/perma-stay`, `/brochure` and their assets, and forwards every other path to the same path on `www.shanti.earth` (`redirects()` in `next.config.ts`).
- DNS is managed at BigRock. Email runs on Google Workspace via the MX records; leave those untouched.
- To undo or change any of this, push a new commit. Never point `shanti.earth` back at BigRock's domain forwarding: it has no HTTPS, and browsers that have seen Vercel's HSTS header will refuse to load it. Never use Instant Rollback to a deployment older than this routing.

## Deploy

Deploys cleanly on [Vercel](https://vercel.com) with zero configuration (framework preset: Next.js).

---

Imagery and copy belong to Shanti Earth and are used here with permission for this concept. Please do not reuse them elsewhere without consent.
