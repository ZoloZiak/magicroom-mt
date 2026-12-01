# MagicRoom (`magicroom.sk`)

Bilingual (Slovak / English) production website for the MagicRoom wedding salon in Martin, Slovakia: **[www.magicroom.sk](https://www.magicroom.sk)**.

Built spec-first from `0-docs/10-SPEC-sk.md` with content separated into plain JSON files under `1-content/02-json/`, so the salon owner updates dress catalogs, pricing, FAQs, partner links, and blog posts directly in the GitHub web interface using the Slovak step-by-step guides in `1-content/03-tutorials/`.

## Pre Natáliu (`1-content/03-tutorials/`)

Všetok obsah stránky, ktorý bežne upravuješ (šaty, ceny, služby, otázky, galéria, blog), je oddelený od kódu v priečinku `1-content/`:

- **Návody krok za krokom:** `1-content/03-tutorials/README.md` (a samostatné návody `saty.md`, `sluzby.md`, `galeria.md`, `decor.md`, `faq.md`, `blog.md`, `partneri.md`)
- **Texty a cenníky (JSON):** `1-content/02-json/`
- **Fotky šiat, výzdoby a salónu:** `1-content/01-images/`
- **Admin rozhranie:** `/admin/login`

## Repository layout

```
magicroom-mt/
├── 0-docs/                      # Specs, bilingual workflow, SEO/UX notes, refactoring logs
├── 1-content/                   # Content layer, edited without touching code
│   ├── 00-static/               # Served at site root (robots.txt, llms.txt, favicons, fonts)
│   ├── 01-images/               # dresses/, decorations/, gallery/, systemassets/ (optimized by Sharp)
│   ├── 02-json/                 # SK/EN data: dresses, services, decor, gallery, faqs, partners, blog
│   └── 03-tutorials/            # Slovak step-by-step editing guides for the owner
├── 2-src/                       # Astro 6 application
│   ├── middleware.ts            # /admin guard (signed session) + /sk/* → /* redirects
│   ├── 02-components/
│   │   ├── templates/           # One template per page type (Home, Dresses, Contact, Blog...)
│   │   ├── layout/              # Header, Footer, WhatsApp button, scroll-to-top
│   │   ├── forms/               # BookingForm
│   │   └── ui/                  # Small shadcn-style primitives (Button, Card, Input...)
│   ├── 03-data/
│   │   ├── site.ts              # Contact info, nav links, JSON-LD schemas
│   │   └── content/             # Loaders over 1-content/02-json, one file per domain
│   │       ├── index.ts         #   barrel: import everything from '@/03-data/content'
│   │       ├── images.ts        #   static images + dynamic lookup in 1-content/01-images
│   │       └── home, services, dresses, decor, gallery, blog, partners, contact, consignment
│   ├── 04-layouts/              # Layout (public pages), AdminLayout
│   ├── 05-lib/
│   │   ├── routes.ts            # THE list of content pages (SK slug, EN slug, template)
│   │   ├── i18n.ts              # Language type, slug mapping, SK/EN URL helpers
│   │   ├── translations.ts      # UI strings SK/EN
│   │   ├── admin-auth.ts        # Password check + HMAC-signed admin session cookie
│   │   ├── github-content.ts    # GitHub Contents API read/write for admin saves
│   │   ├── api.ts, form.ts      # JSON responses, admin form parsing
│   │   └── storage.ts, schemas.ts, utils.ts
│   ├── 06-pages/
│   │   ├── index.astro          # SK homepage
│   │   ├── [...rest].astro      # All other SK + /en/* pages and blog, from routes.ts
│   │   ├── admin/               # Owner admin (server-rendered, password protected)
│   │   └── api/                 # booking, info, admin/* endpoints
│   └── 07-styles/               # Tailwind CSS v4
└── 3-tests/
    ├── 01-unit/                 # Vitest: data integrity, i18n, admin auth, helpers
    └── 02-e2e/                  # Playwright: routes, SEO, a11y, admin, mobile menu
```

### Where do I change...

| What | File |
|------|------|
| Dress, decor, gallery, blog, FAQ, partner content | `1-content/02-json/*.json` (see `1-content/03-tutorials/`) |
| Add or rename a page / its URL | `2-src/05-lib/routes.ts` + template in `02-components/templates/` |
| Button labels, headings (SK/EN) | `2-src/05-lib/translations.ts` |
| Phone, email, address, menu | `2-src/03-data/site.ts` |
| Homepage texts (stats, offer cards) | `2-src/03-data/content/home.ts` |

Environment variables are listed in `.env.example` (`ADMIN_PASSWORD`, `RESEND_API_KEY`, optional `GITHUB_TOKEN`). They live in Vercel, never in the repo.

## Stack and CI

- **App:** Astro 6 (static output with Vercel adapter for `/api/*` and `/admin/*`), TypeScript, Tailwind CSS v4, PhotoSwipe, Resend
- **Testing:** 109 Vitest unit tests (`npm test`) and 165 Playwright E2E checks (`npm run test:e2e`) running across 8 parallel shards in `.github/workflows/test.yml`
- **Deployment:** Automatic Vercel builds on `main` alongside `.github/workflows/deploy.yml`
- **Search and structured data:** `hreflang` pairs for SK/EN routes, filtered XML sitemap, RSS (`/rss.xml`), OpenSearch (`/opensearch.xml`), `llms.txt`, and `Schema.org` JSON-LD (`LocalBusiness`, `Product`, `Service`, `FAQPage`, `HowTo`, `BreadcrumbList`)

## Commands

Requires Node.js `>= 22.12.0`:

```bash
npm ci
npm run dev        # local Astro dev server at http://localhost:4321
npm test           # Vitest unit suite (109 tests)
npm run build      # production static + Vercel adapter build
npm run test:e2e   # Playwright E2E suite (165 tests)
```

## Contact

`info@magicroom.sk` · `+421 950 490 323`
