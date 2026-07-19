# CLAUDE-2 (Fortune Teller) — Session Handover

*Prepared for handover to another assistant. This summarizes everything
decided/built in the most recent working sessions, on top of the existing
project doc (CLAUDE-2.md) and its prior update files. Read CLAUDE-2.md first
for original scope/context — this doc covers what changed/was added since.*

---

## Where things stand

All of §4's pre-build steps (differentiation research, design decisions,
architecture write-up) are complete. §3's open design questions are all
resolved. A full round of UI mockups exists for all four personas. Asset
sourcing and hosting are planned. The project has **not** started Week 1
build yet — all work so far has been planning/design.

There are **9 update files** (`CLAUDE-2-updates.md` through
`CLAUDE-2-updates-9.md`) plus `persona-schemas-v2.json` and
`architecture-writeup.md` that need to be folded into the main `CLAUDE-2.md`
doc — they exist as separate files because the project doc was read-only
from this session's environment. Whoever picks this up should either merge
them manually or regenerate a clean consolidated `CLAUDE-2.md`.

---

## Key decisions made (chronological)

1. **Differentiation research** — closest prior art is Tarotap (persona
   voices, no theme shift) and tarotqa/MyShell (category-based draws, no
   personas). No competitor combines persona + full theme shift +
   category/question flow. Honest positioning: "best-executed combination of
   existing approaches," not a claim of novelty.

2. **Input ritual** — tarot draw (not birth chart, not human design). Zero
   data-entry friction, fits 30-second recruiter demo.

3. **Flow (final)**: Persona → Category → Question → Mode (Quick/Intense) →
   Breathe → Draw → Reading → Follow-up

4. **Categories + questions** (JSON data, not code): Love (3 questions),
   Career & Money (3), Life Direction (3), Health (2, intentionally
   thinner — gentlest framing, tightest guardrail scrutiny), optional
   Surprise Me (skips straight to random draw).

5. **Four personas locked**: Victorian Mystic, Trickster (Loki-adjacent,
   original), Auntie (warm-scolding core, Molly-Weasley-ish protectiveness,
   dry humor as texture not a separate mode), Noir Detective (deliberately
   original archetype — NOT modeled on any specific licensed
   character/actor, this was an explicit correction mid-session for IP
   reasons). Full JSON schemas for all four exist in
   `persona-schemas-v2.json` (see below).

6. **Two draw modes, both in v1**: Quick (continuous shuffle, drag/tap one
   card, single-card interpretation) and Intense (shuffle once, reveal 3
   cards — past/present/future). This was an explicit scope addition,
   flagged to the user at the time.

7. **Card pick mechanic**: deck displays face-down, user physically picks a
   card (the ritual moment), actual card identity randomly assigned at pick
   time (client-side RNG fine, backend just needs resulting card ID).

8. **Reversed/inverted cards: YES in v1** (4th scope addition, flagged
   explicitly). Cheap on frontend (CSS `rotate(180deg)`, same base image —
   no extra art needed), but doubles prompt-construction/guardrail surface
   since every card needs upright + reversed meanings, and reversed skews
   more negative — ties into the ominous-card reframing principle below.

9. **Breathe beat**: settling moment between Mode selection and the draw,
   persona-voiced line + slow expand/contract visual. **Auto-advances after
   ~10-12s, no manual button** (per-persona timing varies — Mystic ~11s
   slow pulse, Auntie ~9s brisk pulse, Trickster ~9s irregular/wobbly,
   Detective ~8s hard-stepped/no-easing). Respects
   `prefers-reduced-motion`.

10. **Multi-turn follow-up (structured, not open chat)**: initial reading
    always delivered complete first. Follow-up input appears after, for
    clarification only, capped at 2-3 turns (enforced server-side, never
    trust client-side cap alone). Two distinct UI behaviors:
    - **Guardrail trip** (forbidden topic touched) → in-character
      `declineLine` (new schema field, one per persona), follow-up UI stays
      open.
    - **Cap reached** → follow-up input hides, in-character `signOffLine`
      (new schema field).
    - Full persona schema must be passed into every follow-up call (not
      "continue the conversation") so voice doesn't drift generic on turn
      2+. Week 4 validator pipeline must run on follow-ups too, not just
      the initial reading.

11. **"Death card" design principle**: traditionally ominous cards (Death,
    Tower, etc. — upright AND reversed) must be reframed non-literally
    (transformation/ending-of-a-phase) in the INITIAL reading, not patched
    via follow-up. Baked into prompt construction for every persona, not
    left to the validator alone. This is the single most-referenced design
    principle across the UI mockups — every persona's example reading uses
    a Death-in-love scenario to demonstrate it in voice.

12. **Session/state handling**: client-side only
    (`ReadingSession` type — persona, category, question, cardsDrawn,
    initialReading, followUps[]), no backend session store, no Firestore in
    v1. Backend is stateless per-request.

13. **Backend endpoints** (shape, not final names): `POST /reading`,
    `POST /reading/followup`. Both run the same generate→validate pipeline.
    Prompt construction is one pure function:
    `(persona, category, question, cardsDrawn, followUpHistory?) =>
    promptString` — same function for initial and follow-up, `cardsDrawn`
    length 1 or 3 depending on mode. Keeps the "2-3 step pipeline max"
    promise honest even with two draw modes.

14. **Accessibility — high-contrast toggle**: NOT a 5th persona/theme. A
    toggle applied on top of whichever persona is selected — swaps color
    tokens only, keeps that persona's font/icons/pacing intact. Surfaced on
    the landing screen (first thing visible), persists for the whole
    session. Scoped to color contrast ONLY — does not control motion.
    Reduced motion is separate and automatic via OS-level
    `prefers-reduced-motion` (no manual toggle for that).
    Schema implication: each persona needs a `paletteHighContrast` variant.
    Still open: exact toggle UI treatment (icon/switch/link).

15. **Accessibility/webview checklist for Week 3/4** (treated as core work,
    not stretch): keyboard alternative to drag-to-pick ("pick for me"),
    `prefers-reduced-motion` everywhere (not just breathe beat), screen
    reader handling of streamed reading (announce complete reading once
    streaming finishes via debounced `aria-live="polite"`, don't pipe
    word-by-word SSE to a screen reader), real WCAG contrast audit per
    persona palette (not assumed from mockup vibes), explicit testing in at
    least one in-app webview (LinkedIn/Slack in-app browser) since a real
    chunk of recruiter clicks will land there, not a full mobile browser.

16. **Asset sourcing**: tarot card art from public domain Rider-Waite-Smith
    deck (Wikimedia Commons primary scans, or itch.io CC0 pre-cleaned set
    by luciellaes). User has now sourced actual persona avatar + background
    art separately (uploaded a design handover doc,
    `Horoscope_Webview_Visual_Handover.md`, specifying palette/background/
    avatar/frame/ambient-animation direction per persona — matches existing
    `themeTokens` palettes exactly).

17. **Asset hosting: Google Cloud Storage**, not bundled in the frontend
    repo. Rationale: binary art assets bloat git history permanently and
    risk Vercel deploy size limits; GCS keeps one cloud story consistent
    with the existing Cloud Run backend. Bucket structure:
    `fortune-teller-assets/{personaId}/avatar.jpg`,
    `{personaId}/background.jpg`, `cards/` (shared). Public read, long
    cache headers, no Cloud CDN for v1 (revisit only if real traffic shows
    a need), compress to WebP before upload (source cinematic renders often
    export far larger than the web needs — this directly affects the
    30-second demo goal since these load on first click).

18. **Shared tarot deck decision**: ONE shared ~78-image deck across all
    four personas, styled per persona via CSS filters/overlays (e.g. sepia/
    vignette for Mystic, duotone-glitch for Trickster) — NOT four fully
    re-illustrated decks (~312 images), to keep the asset/storage budget
    small. Exact filter treatment per persona is still an open follow-on
    question, needs a real visual pass once base deck art is in the bucket.

19. **Ambient animations added to `themeTokens`** (from the visual handover
    doc, matches existing palettes): Mystic (candle-flicker, floating-dust,
    slow-drifting-mist), Trickster (rgb-glitch, crt-flicker, neon-pulse,
    graffiti-animation), Auntie (tea-steam, warm-light-flicker,
    gentle-dust-particles), Detective (rain-on-windows, cigarette-smoke,
    slow-moving-blind-shadows, desk-lamp-flicker). Avatar/background URL
    fields (e.g. `avatarUrl`, `backgroundUrl`) NOT yet added to schema —
    user has the actual images already, so this is just a naming/wiring
    task, not a sourcing one.

20. **Scope creep — tracked explicitly, discussed with user at each step**:
    four additions beyond the original plan, in order: (1) full theme-shift
    per persona, (2) category→question flow, (3) dual draw modes
    (Quick/Intense), (4) reversed cards. Not treated as a problem, but
    flagged each time so Week 2/3 time budget doesn't get quietly
    overrun. Worth restating this to the user if picking planning back up.

---

## UI mockups built (all via the Visualizer tool, not saved as files —
## exist only as descriptions here, would need to be rebuilt if needed again)

- Low-fi wireframe of the full 6-screen flow (stepper format)
- Persona picker with one-line captions per persona
- **Victorian Mystic**: reading screen (Death-in-love example, full
  Cormorant Garamond/EB Garamond treatment, sigil card-back icons), breathe
  beat (auto-advance ring, ~11s), mode selection
- **Auntie**: same three screens, Quicksand/Nunito fonts, domestic icon set
  (bowl/ladle/clock), ~9s brisk breathe beat, voice-forward follow-up
  counter copy
- **Trickster**: same three screens, Syne/Space Grotesk fonts, asymmetric
  icon set, wobbly/irregular breathe beat that deliberately undercuts its
  own sincerity ("Fine, breathe if you must. Very mystical of you.")
- **Noir Detective**: same three screens, Special Elite/Bitter fonts,
  investigative icon set (magnifying glass/fingerprint/folder), hard-stepped
  no-easing breathe beat animation (~8s)

**NOT yet mocked up in any full persona theme**: landing screen, category
screen, question screen — these still only exist as low-fi wireframes. This
is the clearest remaining visual gap before Week 3 build.

---

## Files produced this session (in /mnt/user-data/outputs/, or wherever the
## next environment's equivalent is — these need to be re-delivered/
## re-uploaded if continuing elsewhere)

- `CLAUDE-2-updates.md` through `CLAUDE-2-updates-9.md` — chronological doc
  updates, need folding into main CLAUDE-2.md
- `persona-schemas-v2.json` — current canonical 4-persona schema (includes
  `ambientAnimations`, does NOT yet include `avatarUrl`/`backgroundUrl`/
  `paletteHighContrast`/`declineLine`/`signOffLine` — those are named as
  needed fields in the update docs but not yet added to the actual JSON
  file)
- `architecture-writeup.md` — backend/frontend architecture, confirmed
  stack, endpoint shapes, client-side session type

---

## Explicit next steps (user's own stated priorities, most recent first)

1. **Linear ticketing** — user wanted to set up a Linear team/project to
   track the backlog above. A new team "Lucky Lucky" (key: LUC) was created
   in Linear during this session at the user's request, confirmed to exist
   (workspace: lucky-lucky). Attempted to create the first epic issue
   ("Week 1 — Skeleton + Deploy") but the tool call was not approved by the
   user — unclear if this was an intentional decline or an interface issue.
   **This is unfinished** — whoever continues should ask the user whether
   they still want issues created in the Lucky Lucky Linear team, and if so
   restart from there. A full epic/sub-issue breakdown (5 epics: Week 1-4 +
   Assets & Infra) was drafted in this session's reasoning but never
   actually created in Linear — would need to be redone.

2. **persona-schemas-v2.json field additions still pending**:
   `avatarUrl`, `backgroundUrl` (asset URLs, once GCS upload happens),
   `paletteHighContrast` (per-persona high-contrast color variant),
   `declineLine`, `signOffLine` (in-character follow-up guardrail/cap
   messages — these were specified conceptually per persona in conversation
   but not yet written into the actual JSON file).

3. **GCS bucket setup** — plan is fully specified (see decision #17 above)
   but not yet executed. No bucket has actually been created.

4. **CSS filter treatment per persona** for the shared tarot deck — open
   question, needs real visual pass once base deck art is uploaded.

5. **Remaining screens** (landing, category, question) need a themed mockup
   pass in at least one persona to confirm the whole flow holds together
   visually, not just the three mid-flow screens already done.

6. **Week 1 skeleton build has not started.** All work to date is planning
   and design.

---

## Tone/working-style notes for whoever continues

- User works from CLAUDE-2.md as source of truth, prefers decisions
  resolved explicitly (often via quick multiple-choice style questions)
  rather than assumed.
- User is receptive to honest scope-creep flags — has said yes to several
  additions after being told plainly what each one costs, rather than
  either blindly agreeing or being talked out of them.
- User caught and corrected a specific licensed-character reference (Noir
  Detective persona was drifting toward a very specific actor's take on
  Sherlock Holmes) — good instinct to preserve original archetypes over
  named IP going forward.
- User is thinking in both portfolio-demo terms (30-second recruiter click)
  and product-quality terms (accessibility, webview support, guardrails) —
  both should keep being treated as first-class, not one traded off against
  the other by default.
