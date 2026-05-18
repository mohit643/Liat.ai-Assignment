# American Dream — Interactive Sales Platform

A cinematic, browser-based commercial sales deck for American Dream Mall (East Rutherford, NJ) — built as an assignment for LIAT.AI.

## Live Demo
Deploy to Vercel: `vercel --prod`

## Tech Stack
- **React 19** + **Vite** — fast, modern build
- **Framer Motion** — cinematic scroll animations
- **Recharts** — data visualizations (demographics radar, visitor bar chart)
- **Tailwind CSS v3** — utility styling
- **react-intersection-observer** — scroll-triggered animations
- **Google Fonts** — Playfair Display (luxury serif) + Inter (clean sans)

## Sections
1. **Hero** — Full-screen cinematic opener with key stats
2. **Property** — Location, demographics radar chart, monthly visitor bar chart
3. **Retail** — 450+ brands breakdown, leasing formats table
4. **Luxury** — Luxury Concourse storytelling with brand marquee
5. **Dining** — 100+ venues with image cards
6. **Entertainment** — 6 anchor attractions (Nickelodeon Universe, Big SNOW, etc.)
7. **Events** — Tabbed module: Concerts, Brand Activations, Corporate Events, Sports + Sponsorship tiers
8. **Contact** — Inquiry form with department routing

## Design Decisions
- **Dark luxury aesthetic** — #0D0D0D base with gold (#C9A84C) accents, inspired by Hermès + Apple
- **Non-linear navigation** — Top nav lets prospects jump to any section
- **Scroll-triggered animations** — Framer Motion + IntersectionObserver for cinematic reveal
- **Data-driven** — Real demographic + traffic data visualized with Recharts
- **Expandable architecture** — Each section is a self-contained component; sub-modules can be dropped in without rewrites

## Setup Instructions
```bash
npm install
npm run dev       # Development server at localhost:5173
npm run build     # Production build → dist/
```

## Deploy to Vercel
```bash
npm i -g vercel
vercel --prod
```

## AI Tools Used
- **Claude (Anthropic)** — Architecture planning, component generation, copy writing
- **Midjourney / DALL·E** — Supplementary AI-generated visuals (where real assets unavailable)
- **Unsplash** — High-quality photography for section imagery

## What I'd Improve With More Time
- Add actual video autoplay hero (YouTube embed or self-hosted)
- Lazy load images with blur-up placeholder
- Add a 3D property map using Three.js
- Deeper event module with calendar booking widget
- Real CMS backend for dynamic content
- Lighthouse optimization to hit 95+ score

---
Built for LIAT.AI Senior Frontend Engineer & AI-Powered Interactive Design Assignment
