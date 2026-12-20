# AQUA CARE For Water Treatment (أكوا كير لأنظمة معالجة المياه)

Bilingual (**Arabic RTL / English LTR**) B2B engineering website for **AQUA CARE For Water Treatment**, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Framer Motion**.

## Tech Stack

- **Framework**: Next.js `^16.1.0` (App Router, Turbopack, static/SSG pre-rendering)
- **UI & Motion**: React `^19.2.0`, Framer Motion `^15.0.3`
- **Fonts**: `Cairo` (Arabic) and `Inter` (English) via `next/font/google`
- **Language & Quality**: TypeScript `^5.9.0`, ESLint `^9.0.0` (`eslint-config-next`)

## Routes & Features

- **`/`** — Homepage featuring hero gallery, trust highlights, engineering approach, water treatment systems grid, core values, featured installations, 4-stage treatment process, 7 sectors served, FAQ accordion, and CTA banner.
- **`/about`** — Company profile (15+ years experience), engineering pillars, core values, specialized engineering/field/support teams, and 4 after-sales support pillars.
- **`/products`** — Interactive category filter (`All`, `RO Systems`, `Deionized`, `Filtration`, `Softening & Iron`, `Sterilization`, `Spare Parts`) covering all 6 treatment systems and 8 original spare-parts categories.
- **`/products/[slug]`** — Static (SSG) technical specification pages for:
  - `ro-systems` (comparison table and gallery for 9 standard capacities: 3–200 m³/day)
  - `distilled-water`
  - `filtration-systems`
  - `water-softeners`
  - `iron-manganese`
  - `sterilization-systems`
- **`/projects`** — Searchable & filterable directory of 70 documented water treatment installations across Egypt (filterable by keyword, sector, and governorate).
- **`/contact`** — Direct phone/WhatsApp details and an interactive proposal request form that formats a WhatsApp inquiry or copies a request summary.
- **Bilingual Switcher** — Instant Arabic (`rtl`) / English (`ltr`) toggle persisted in `localStorage` (`aquacare-lang`), dynamically switching fonts, layout direction, and SVG navbar/footer lockups.

## SEO, GEO & Indexing

- **Per-Route Metadata** (`src/lib/seo.ts`): Unique `<title>`, `<meta name="description">`, canonical URLs, Open Graph (`ar_EG` / `en_US`), and Twitter Card tags across every page.
- **JSON-LD Structured Data** (`src/components/json-ld.tsx`): `Organization` / `LocalBusiness`, `WebSite`, `OfferCatalog`, `FAQPage`, `CollectionPage`, `Product`, `ContactPage`, and `BreadcrumbList`.
- **Crawler & AI Endpoints**:
  - `src/app/sitemap.ts` → `/sitemap.xml`
  - `src/app/robots.ts` → `/robots.txt`
  - `public/llms.txt` → `/llms.txt`

## Project Structure

```text
├── public/
│   ├── brand/                 # Bilingual SVG lockups, icon SVG, and 16–512px favicons
│   ├── images/
│   │   ├── banners/           # 16:9 hero, about, and project banners
│   │   ├── products/          # 4:3 studio product photos (#F4F7FB backdrop)
│   │   ├── spare-parts/       # 4:3 studio spare-part photos (#F4F7FB backdrop)
│   │   ├── sectors/           # 4:3 sector photography
│   │   └── team/              # Team field banner and team member cards
│   └── llms.txt               # Structured Markdown summary for AI search crawlers
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── products/page.tsx
│   │   ├── products/[slug]/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/            # UI views, custom dropdown, motion primitives, header/footer
│   ├── data/catalog.ts        # Bilingual product specs, spare parts, FAQs, and 70 projects
│   └── lib/
│       ├── seo.ts             # Metadata and Schema.org JSON-LD builders
│       └── site-config.ts     # Environment-backed config and Vercel URL resolution
├── .env.example
└── next.config.ts             # Security headers and AVIF/WebP image optimization
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional for local dev):**

   Copy `.env.example` to `.env.local` if you want to override defaults:

   - `NEXT_PUBLIC_SITE_URL` — Canonical site URL (falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` on Vercel, or `https://aquacare-eg.com`).
   - `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_PHONE_PRIMARY`, `NEXT_PUBLIC_PHONE_SECONDARY`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_TIKTOK_URL`, `NEXT_PUBLIC_LINKEDIN_URL`.

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint (`eslint .`) |
| `npx tsc --noEmit` | Run TypeScript type checking |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |

## Deployment on Vercel

This project is pre-configured for zero-config deployment on **Vercel**:

1. Import the GitHub repository into [vercel.com/new](https://vercel.com/new).
2. Leave the default Next.js build settings (`npm run build`).
3. Add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** once a custom domain is attached.
4. Deploy — security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and AVIF/WebP image formats are applied automatically via `next.config.ts`.
