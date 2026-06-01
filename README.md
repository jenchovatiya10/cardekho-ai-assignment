# CarDekho AI — Car Recommendation App

> Live demo: [https://cardekho-ai-peach.vercel.app](https://cardekho-ai-peach.vercel.app)

A quiz-based car advisor. Answer 3 questions → get 5 AI-matched cars with personalised reasons → save a shortlist.

## Run locally

1. Clone: `git clone <repo-url> && cd cardekho-ai`
2. Install: `npm install`
3. Copy env: `cp .env.example .env.local` — fill in your MongoDB URI and Anthropic key
4. Run: `npm run dev`
5. Open: http://localhost:3000

## Environment variables

| Variable | Where to get it |
|----------|----------------|
| `MONGODB_URI` | MongoDB Atlas → Connect → Drivers |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |

## Architecture

```
Quiz page (CSR) → POST /api/recommend → matchCars() [pure JS] → explainMatches() [Claude API]
                                                                        ↓
Shortlist page (CSR) ←→ GET/POST/DELETE /api/shortlist ←→ MongoDB Atlas
```

**Key decision: filtering is code, not AI.** `lib/matchCars.ts` is pure TypeScript — deterministic, free, and instant. Claude only adds personalised reasons for the top 5 results (one API call per search, ~200 tokens).

## Tech stack

- **Next.js 14** (App Router) — monorepo, SSR layout, CSR pages
- **TypeScript** — strict mode throughout
- **Tailwind CSS** — utility-first, dark mode ready
- **React Query** — client caching, request deduplication
- **MongoDB Atlas** — shortlist persistence (free tier)
- **Anthropic Claude** — explanation generation only

## What was deliberately cut

- User auth (shortlist uses anonymous session ID in localStorage)
- Car images (placeholder layout ready for CDN integration)
- Side-by-side comparison view
- Pagination

## AI tool usage

Built with Cursor. AI generated: cars.json dataset, component boilerplate, Tailwind classes.
Written manually: matchCars.ts scoring logic, API route validation, claude.ts prompt design.

## If I had 4 more hours

- Compare 2-3 shortlisted cars side by side
- Chat follow-up: "what if my budget increases by ₹2L?"
- Real car images via a CDN
- Shareable shortlist via URL
# cardekho-ai-assignment
