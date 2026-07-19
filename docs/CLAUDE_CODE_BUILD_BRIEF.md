# Lucky Lucky — Build Brief for Claude Code (Week 1 start)

*This is a self-contained brief for starting the build. Claude Code has no
memory of the planning conversation that produced this — everything needed
is here or referenced by file/ticket.*

---

## What this is

An AI-powered, persona-driven tarot reading web app. Portfolio project,
dual purpose: (1) a 30-second recruiter demo, (2) a genuine product. Full
planning/design phase is complete — this is a request to start **Week 1:
Skeleton + Deploy** only. Don't build ahead into personas/theming/streaming
yet — that's Week 2/3/4, tracked separately in Linear.

## Source files (place these in the repo, e.g. under `/docs`)

- `persona-schemas-final.json` — canonical 4-persona schema (tone, speech
  quirks, catchphrases, forbidden topics, theme tokens, decline/sign-off
  lines). Not needed for Week 1's single-hardcoded-prompt goal, but worth
  having in the repo from commit one.
- `architecture-writeup.md` — backend/frontend architecture, endpoint
  shapes, client-side session type.
- `HANDOVER.md` — full narrative history of every design decision, useful
  if Claude Code needs "why" context on anything below.

## Week 1 scope (this is the actual ask)

Build a minimal, ugly-is-fine skeleton and deploy it. Nothing more.

1. **Frontend**: Vite + React + TypeScript. Basic structure, ESLint/Prettier.
   One screen: a text input for a question, a submit button, a display area
   for the response.
2. **Backend**: Vercel Functions (Node + TS) — **not** Cloud Run (this
   changed from an earlier draft of the plan; Vercel Functions is the
   confirmed choice, for devops simplicity of colocating frontend + backend
   on one platform). One endpoint: `POST /api/reading`. Accepts a question
   string, returns a hardcoded-prompt LLM response. No persona/category
   logic yet — that's Week 2.
3. **AI client**: wrap the LLM call in a provider-agnostic client (mirrors a
   sibling project's `BaseAIClient` pattern — keep the provider swappable,
   don't hardcode to one vendor's SDK in the calling code).
4. **Deploy**: both frontend and backend to Vercel. Confirm the full loop
   works on a public URL: type a question → get a fortune.

**Non-goals for Week 1** (confirmed elsewhere in planning, don't build):
user accounts, database/Firestore, streaming, personas, categories, card
draw mechanics, guardrail validation pipeline. All of that is Week 2-4.

## Key architectural decisions Claude Code should respect going forward
## (not all needed for Week 1, but don't build anything that contradicts these)

- **Backend is fully stateless per-request.** No session store. Any
  continuity (follow-up flow, later) is handled via a signed stateless
  token, not server-side session state — see `architecture-writeup.md` and
  `HANDOVER.md` for the full mechanism once you reach that ticket.
- **Prompt construction will eventually be one pure function**:
  `(persona, category, question, cardsDrawn, followUpHistory?) =>
  promptString`. For Week 1, this can just be a hardcoded string — but keep
  the eventual signature in mind so Week 2 is an extension, not a rewrite.
- **Streaming (when you reach it, Week 3)**: backend SSE, but only of
  already-generated, already-validated text — never raw token-by-token
  generation, since the guardrail validator needs the complete reading
  before anything is shown. Full detail in `HANDOVER.md` if/when relevant.

## Ticket tracking

All work is tracked in Linear, team **Lucky Lucky** (key `LUC`), workspace
`linear.app/lucky-lucky`. Week 1 is epic **LUC-5**, with sub-issues
**LUC-10** through **LUC-13**:

- LUC-10 — Scaffold Vite + React + TS frontend
- LUC-11 — Scaffold Vercel Functions backend
- LUC-12 — Provider-agnostic AI client
- LUC-13 — Deploy skeleton to Vercel

If Claude Code has Linear MCP access in this environment, it can read these
directly rather than relying on the summary above (see linking note below).

## Working conventions

- One branch per task, PR into main, meaningful commit messages (this
  project is also interview material — clean commit history matters).
- Update Linear issue status as work progresses (Backlog → In Progress →
  Done) if Claude Code has write access to Linear; otherwise flag status
  back to the user to update manually.
