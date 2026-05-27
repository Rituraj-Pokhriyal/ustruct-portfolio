# UStruct Steel Detailing — Premium Portfolio Website

A cinematic-grade portfolio website for UStruct Steel Detailing — Tekla-certified structural steel detailing firm serving USA clients.

## Tech Stack
- **Next.js 14** (App Router + TypeScript)
- **Tailwind CSS** with custom design tokens
- **Framer Motion** — hero reveals, card interactions
- **GSAP** — stats counters
- **Lenis** — physics-based smooth scroll
- **React Three Fiber** — welding spark particles
- **React Hook Form + Zod** — contact form

## Run Locally
```bash
npm install
npm run dev   # http://localhost:3000
npm run build # production build
```

## Deploy to Vercel
```bash
npx vercel --prod
```
Or connect GitHub repo to Vercel for auto-deploys.

## Add Real PDF Samples
Drop client PDF files into `public/samples/` named `sample-01.pdf` through `sample-10.pdf`.

## Customize Content
Edit `src/lib/constants.ts` — all text, services, projects, stats, testimonials, PDF samples.
