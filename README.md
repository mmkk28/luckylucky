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
GEMINI_API_KEY=...
```

### Start the dev server

```bash
npx vercel dev     # starts Vite frontend + api/ functions together on http://localhost:3000
```

Or frontend only (API calls will 404):

```bash
npm run dev        # Vite only on http://localhost:5173
```

`npx vercel dev` is the closest match to production — it serves both the frontend and the Vercel Functions together.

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
| Backend | Vercel Functions (Node + TS) |
| AI | Gemini 2.0 Flash via `@google/genai`, provider-agnostic `BaseAIClient` wrapper |
| Deployment | Vercel — LUC-13 |

---

## Tracking

All work is tracked in [Linear — Lucky Lucky (LUC)](https://linear.app/lucky-lucky).
