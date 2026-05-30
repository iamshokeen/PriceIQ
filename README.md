# PriceIQ — CARS24 Pricing Intelligence

Competitive pricing intelligence dashboard for India's used-car market.
ML-driven fair value · parity vs Spinny and CarDekho · AI-generated insights.

> MVP demo build. Synthetic-but-realistic seed data; OpenAI-powered AI Assistant grounded in the inventory snapshot.

## Stack

- **Next.js 16** App Router · TypeScript · Tailwind v4
- **Recharts** for scatter, residuals, feature importance
- **OpenAI** `gpt-4o-mini` (configurable) for the AI Assistant
- Designed for **Vercel** deployment

## Local development

```bash
npm install
cp .env.example .env.local   # add your OPENAI_API_KEY
npm run dev                  # → http://localhost:3000
```

Sign-in is a stub: click `Continue with Email` to enter the app.

## Deploy to Vercel

Two paths, pick whichever is easier:

### A. CLI (fastest, ~3 min)

```bash
npx vercel              # first run: log in via browser, follow prompts
npx vercel --prod       # production deploy after the first time
```

When prompted (or via the Vercel dashboard later), set the env var:
```
OPENAI_API_KEY = sk-proj-...
```

### B. GitHub + Vercel dashboard

1. Push to GitHub: `git remote add origin <url>` then `git push -u origin main`
2. Go to vercel.com → New Project → Import from GitHub
3. Add env var `OPENAI_API_KEY` during setup
4. Deploy

## Project layout

```
app/
  layout.tsx              root shell, font + theme tokens
  page.tsx                → redirects to /signin
  signin/                 sign-in page (no real auth in MVP)
  (app)/                  route group with sidebar + topbar
    dashboard/            KPI strip, AI pulse, charts
    inventory/            sortable table + ListingDrawer
    parity/               body x city heatmap
    alerts/               red/amber/green action cards
    ai-assistant/         chat UI -> /api/chat
    reports/              static reports library
    model-performance/    gauges, feature importance, residuals
  api/
    chat/route.ts         OpenAI proxy, injects inventory context

components/               Sidebar, Topbar, KpiCard, GapChip,
                          ListingDrawer, PriceScatter,
                          FeatureImportance, ResidualsScatter

lib/
  seed.ts                 deterministic 500-listing corpus
  types.ts                Listing, ScoredListing, Alert types
  format.ts               INR formatting, gap chips, cx()
```

## What's real vs mocked

| Real                                                        | Mocked for MVP                       |
| ----------------------------------------------------------- | ------------------------------------ |
| All UI built from the Stitch design system                  | Scraper (use synthetic seed data)    |
| OpenAI AI Assistant grounded in the inventory snapshot      | Real ML serving (precomputed)        |
| Listing detail drawer with SHAP-style waterfall             | Real DB (JSON in /lib/seed.ts)       |
| Recharts visualisations (scatter, bar, residuals)           | Auth (button → dashboard)            |
| 9 navigable screens, responsive desktop layout              | PDF export / email / webhook alerts  |

## Next steps (post-MVP)

1. Wire a real Postgres backend (Neon)
2. Schedule a nightly GitHub Actions scraper (Playwright) writing to Postgres
3. Train a LightGBM fair-value model, deploy on Modal/Railway
4. Add Clerk for SSO
5. Add PDF export via @sparticuz/chromium route
