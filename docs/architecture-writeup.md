# Architecture write-up (§4.3)

*Mostly confirms what §2 already settled. New content: what falls out of the
design session (session state shape, persona loading, endpoint shape).*

## Stack (confirmed, no changes)

- Frontend: Vite + React + TypeScript, deployed on Vercel
- Backend: Node + TypeScript, deployed on Cloud Run/Functions
- LLM API key server-side only, thin backend proxy, frontend never calls the LLM
  directly
- Provider-agnostic AI client (mirrors Howdy's `BaseAIClient`)
- Streaming responses via SSE
- No database in v1 — Firestore stays deferred (confirmed again by today's
  session-handling decision, see below)

## Client-side state (new — falls out of multi-turn decision)

No backend session store. Browser holds a single session object for the
lifetime of one reading:

```ts
type ReadingSession = {
  personaId: string;
  categoryId: string;
  questionId: string;
  cardsDrawn: Card[];
  initialReading: string;
  followUps: { question: string; answer: string }[]; // capped at 2-3
};
```

This object is what gets sent back to the backend on every follow-up call —
the backend is stateless per-request; all continuity lives client-side. Simple,
matches "ship simple first," and defers any real persistence question to the
Firestore stretch goal (reading history).

## Backend endpoints (shape, not final route names)

- `POST /reading` — body: `{ personaId, categoryId, questionId }` → server
  draws cards, constructs prompt from persona schema, streams back the initial
  reading (SSE).
- `POST /reading/followup` — body: `{ ReadingSession, followUpQuestion }` →
  server reconstructs full persona context (not just "continue the
  conversation" — full schema every time, per today's voice-consistency
  decision), checks follow-up count against cap server-side (never trust a
  client-side cap alone), streams back the answer or the persona's
  `declineLine`/`signOffLine` as appropriate.

Both endpoints run the same generate→validate pipeline (Week 4) before
streaming out — this applies to follow-ups too, not just the initial reading,
per the session-2 guardrail decision.

## Persona loading

Personas load from `persona-schemas.json` (or split into one file per persona
if it grows) at backend startup or build time — not fetched per-request. This
is the concrete version of §2's "personas are data, not code": adding a
persona is adding a JSON entry + rebuild/redeploy, no code changes to the
prompt-construction logic itself.

Prompt construction is a pure function: `(persona, category, question,
cardsDrawn, followUpHistory?) => promptString`. Same function whether it's the
initial reading or a follow-up — just different inputs — which keeps the
"2-3 step pipeline max" promise from §2 honest (this isn't a new pipeline step,
it's the same step called twice).

## Rate limiting (confirms §5 Week 4 note, nothing new)

Follow-up cap is enforced server-side (see above) as one layer; broader
per-IP/per-session rate limiting on `/reading` itself is still a Week 4 task,
unchanged from the original plan — flagging here only because today's cap
decision is a special case of the same underlying concern (protect the API
bill), not a separate system.

## What's still open / explicitly deferred

- Reading history, custom personas, custom questions, share-a-reading, PWA —
  all stretch, unchanged from §5.
- Firestore — deferred, confirmed again (no new reason to add it yet).

Architecture write-up complete. All of §4's pre-build steps are now done.
