# Lucky Lucky

AI-powered, persona-driven tarot reading web app — portfolio project and recruiter demo.

Built with Vite + React + TypeScript on the frontend and Vercel Functions (Node + TS) on the backend. Styled with Emotion. Deployed on Vercel.

---

## User flow

```
Persona → Category → Question → Mode (Quick / Intense) → Breathe → Draw → Reading → Follow-up
```

Four personas (Victorian Mystic, Trickster, Auntie, Noir Detective) each have their own voice, palette, and background art. Cards are pre-drawn at page load so the reading streams the moment the user finishes the draw ritual.

---

## Architecture

```mermaid
flowchart TD
    User([User]) --> SPA["React SPA\n(Vite + React 19)"]
    SPA --> Router["React Router v7\nPersonaPicker → CategoryPicker\n→ QuestionPicker → ModePicker → DrawPage"]
    Router --> DrawPage["DrawPage\nBreatheBeat → QuickDraw / IntenseDraw → Reading"]

    DrawPage -- "POST /api/reading\nAccept: text/event-stream" --> API["Vercel Function\napi/reading.ts"]

    API --> RateLimit["Rate limit\nUpstash Redis\n10 req / IP / hour"]
    API --> PromptFn["lib/ai/prompt.ts\nbuildPrompt()"]
    PromptFn --> Gemini["Gemini Flash\n@google/genai"]
    Gemini -- "validate (2nd call)" --> Gemini
    Gemini -- "stream validated text" --> API
    API -- "SSE chunks → client" --> DrawPage

    API --> Token["lib/ai/token.ts\nHMAC-SHA256 signed token\n2 follow-ups · 15 min window"]
    Token -- "advance / cap check" --> API
```

### Key design decisions

| Concern | Decision |
|---|---|
| Streaming | SSE via `fetch` + `ReadableStream`; JSON fallback if SSE fails |
| Guardrail | Second Gemini call validates every reading before streaming; retries up to 3× |
| Follow-up cap | Stateless HMAC-SHA256 signed token — no database; 2 follow-ups or 15-min window |
| Rate limiting | Upstash sliding window, gracefully disabled when env vars absent |
| Persona theming | CSS custom properties (`--ll-primary`, `--ll-accent`, `--ll-light`, `--ll-label`) injected by `Layout` via Emotion `Global` |
| Accessibility | WCAG AA contrast on all 4 palettes; `aria-live` region populated only on stream complete (no per-word announcements); high-contrast toggle |

---

## Project structure

```
/
├── api/
│   └── reading.ts          # Vercel Function — rate limit → prompt → generate+validate → SSE
├── lib/
│   ├── ai/
│   │   ├── base.ts         # BaseAIClient abstract class
│   │   ├── gemini.ts       # GeminiClient — generate, generateStream, validate
│   │   ├── client.ts       # Singleton export
│   │   ├── prompt.ts       # buildPrompt() — pure function, persona + category + cards + history
│   │   └── token.ts        # HMAC-SHA256 follow-up cap token
│   ├── cards/              # drawCards(), cardImageUrl()
│   ├── categories/         # getCategories()
│   ├── personas/           # getPersonaById()
│   └── rateLimit.ts        # Upstash sliding window
├── src/
│   ├── components/
│   │   ├── BreatheBeat/    # Breathing orb — persona-specific animation
│   │   ├── CategoryPicker/
│   │   ├── IntenseDraw/    # 3-card reveal sequence
│   │   ├── Layout/         # Injects CSS theme tokens + high-contrast toggle
│   │   ├── ModePicker/
│   │   ├── PersonaHeader/
│   │   ├── PersonaPicker/
│   │   ├── QuestionPicker/
│   │   └── QuickDraw/      # Single-card tap reveal
│   ├── hooks/
│   │   ├── useHighContrast.ts
│   │   └── useNavigateHC.ts
│   ├── pages/              # One page component per route
│   └── App.styles.ts       # Shared Emotion styled components
├── docs/                   # Persona schemas, category data, tarot deck JSON
├── index.html
└── vercel.json
```

---

## Running locally

### Prerequisites

- Node 22 — `nvm use` (picks up `.nvmrc`)
- Gemini API key

### Setup

```bash
nvm use
npm install
```

Create `.env.local`:

```
GEMINI_API_KEY=...

# Optional — rate limiting via Upstash (disabled gracefully if absent)
KV_REST_API_URL=...
KV_REST_API_TOKEN=...

# Optional — pin a specific model (default: gemini-flash-latest)
GEMINI_MODEL=...
```

### Dev server

```bash
npx vercel dev   # frontend + API functions together on http://localhost:3000
npm run dev      # Vite only on http://localhost:5173 (API calls will 404)
```

### Other commands

```bash
npm test         # vitest (36 tests)
npm run build    # tsc + vite build
npm run lint     # oxlint
npm run format   # prettier --write .
```

---

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | Vite 8 + React 19 + TypeScript 6 |
| Styling | Emotion styled + CSS custom properties |
| Routing | React Router v7 |
| Testing | Vitest + Testing Library |
| Linting / formatting | oxlint + Prettier |
| Backend | Vercel Functions (Node + TS) |
| AI | Gemini Flash via `@google/genai`; provider-agnostic `BaseAIClient` |
| Rate limiting | Upstash Redis (`@upstash/ratelimit`) |
| Deployment | Vercel |

---

## Tracking

All work tracked in [Linear — Lucky Lucky (LUC)](https://linear.app/lucky-lucky).
