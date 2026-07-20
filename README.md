# Lucky Lucky

AI-powered, persona-driven tarot reading web app.

Built with Vite + React + TypeScript on the frontend, Vercel Functions (Node + TS) on the backend. Styled with Emotion. Deployed on Vercel.

> **Status:** Week 1 skeleton — single screen, hardcoded prompt. Persona system, theming, and card draw mechanics are coming in Weeks 2–4.

---

## Running locally

### Prerequisites

- Node 22 (use [nvm](https://github.com/nvm-sh/nvm): `nvm use`)
- An Anthropic API key (or whichever LLM provider you wire up)

### Setup

```bash
nvm use          # picks up .nvmrc → Node 22
npm install
```

Create a `.env.local` file at the project root:

```
ANTHROPIC_API_KEY=sk-...
```

### Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The frontend proxies `/api/*` requests to the Vercel Functions backend via Vite's dev proxy (configured once LUC-11 is done).

### Other commands

```bash
npm run build    # type-check + production build
npm run lint     # oxlint
npm run format   # prettier --write .
npm run preview  # serve the production build locally
```

---

## Project structure

```
/
├── src/              # React app (Vite entry point)
│   ├── App.tsx       # Single reading screen (Week 1)
│   └── main.tsx
├── api/              # Vercel Functions backend (added in LUC-11)
├── docs/             # Architecture write-up, persona schemas, handover notes
├── public/
├── vite.config.ts
└── package.json
```

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Frontend | Vite 9 + React 19 + TypeScript 6 |
| Styling | Emotion styled |
| Linting | oxlint |
| Formatting | Prettier |
| Backend | Vercel Functions (Node + TS) — LUC-11 |
| AI client | Provider-agnostic BaseAIClient wrapper — LUC-12 |
| Deployment | Vercel — LUC-13 |

---

## Tracking

All work is tracked in [Linear — Lucky Lucky (LUC)](https://linear.app/lucky-lucky).
