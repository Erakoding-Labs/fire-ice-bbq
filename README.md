# 🔥 Fire and Ice BBQ

Premium Texas BBQ restaurant website for **Fire and Ice BBQ** — 506 W Commerce St, Brady, TX 76825.

A bold, cinematic, production-ready marketing site built to look like a high-end agency project.

## Tech Stack

- **SvelteKit 2** + **Svelte 5** (runes)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first `@theme` design tokens)
- **Motion** (`motion`) — scroll reveals & micro-interactions
- **Lucide** icons (`lucide-svelte`)
- **shadcn-svelte**-style component primitives (`tailwind-variants`, `clsx`, `tailwind-merge`)
- Fully **prerendered** static output — deploy anywhere

## Pages

| Route        | Description                                                            |
| ------------ | ---------------------------------------------------------------------- |
| `/`          | Hero (parallax + ember/smoke), features, featured menu, reviews, map   |
| `/about`     | Story, cooking philosophy, meet the pitmaster                          |
| `/menu`      | 10 categories with sticky nav, signature badges, prices                |
| `/reviews`   | 5.0★ summary, review stats, testimonial cards, trust section           |
| `/gallery`   | Premium masonry gallery with lightbox                                  |
| `/contact`   | Address, hours, Google Maps embed, contact form, Facebook              |

## Features

- Sticky navigation with mobile drawer
- Scroll-triggered reveal animations (`use:reveal`) + parallax (`use:parallax`)
- Animated CSS fire/ember/smoke effects (reduced-motion aware)
- SEO: per-page meta + Open Graph + Twitter cards (`<Seo>`)
- **LocalBusiness / BarbecueRestaurant** JSON-LD schema
- `sitemap.xml` + `robots.txt`
- Accessible (semantic landmarks, focus states, `aria-*`, `prefers-reduced-motion`)
- Mobile-first responsive, optimized lazy-loaded imagery

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build (fully prerendered)
npm run preview    # preview the build
npm run check      # type-check (0 errors, 0 warnings)
```

## Deploy

Uses `@sveltejs/adapter-auto` — zero-config on **Vercel** and **Cloudflare Pages**.
For another host, swap to the matching adapter (`adapter-static`, `adapter-node`, etc.).

## Production checklist

1. Replace Unsplash imagery in `src/lib/data/images.ts` with optimized local assets in `static/`.
2. Add a real `static/og-image.jpg` (1200×630) for social sharing.
3. Update `site.url`, `social.facebook`, and `email` in `src/lib/config/site.ts`.
4. Wire the contact form (`src/routes/contact/+page.svelte`) to a form service (Formspree / Web3Forms / your API).
5. Confirm hours & menu prices with the business.
