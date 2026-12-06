---
description: Writing filter to eliminate AI prose tells across all website copy, bio, experience, project write-ups, and blog posts.
---

# Human Writing Filter

Apply this filter to every piece of human-facing copy in this repository: `src/data/**`, `content/**/*.mdx`, UI copy in `src/app/**` and `src/components/**`, and metadata descriptions.

## Core Standard

Write the way a software engineer explains their work to another engineer over coffee. Say what something is, what you built, why you built it, and what changed. Skip hype, skip mystery, and skip filler.

Read every sentence back mentally. If you would feel awkward saying it out loud to a coworker, rewrite it.

---

## 1. Punctuation and Formatting Rules

- **No em-dashes (`—`) in prose.** Replace them with periods, commas, parentheses, or colons. In date ranges, use a plain hyphen (`Aug 2023 - Present`).
- **No rhetorical question hooks.** Do not open paragraphs or sections with fake-engagement questions ("Ever wondered why...?", "Tired of slow deploys?").
- **No bold lead-in bullet spam.** Avoid repeating `**Topic:** sentence` on every bullet unless formatting a literal key-value reference.
- **No emojis** in website prose, headings, bios, or blog posts.

---

## 2. Structural Tells to Eliminate

These syntactic habits are the strongest signals of LLM-generated prose. Cut them completely.

### Saying what something isn't instead of what it is (negative parallelism)
- **Avoid:** "It's not just X, it's Y." / "This isn't about A; it's about B." / "Far from being merely X, it represents Y." / "Not only X, but also Y." / "More than just a tool..."
- **Instead:** State what it is directly.
  - Bad: "This isn't just a cache; it's a reliability boundary."
  - Good: "This cache keeps traffic off the primary database during spikes."

### Riddle and fortune-cookie constructions
- **Avoid:** Symmetrical aphorisms, faux-philosophical paradoxes, or clever binary flips that sound profound without saying anything concrete.
  - Bad: "Code fades; systems endure." / "Speed is motion; velocity is direction." / "One builds a feature. The other builds trust."
- **Instead:** Say the plain technical fact.

### Trailing participial (`-ing`) significance tails
Empirical corpus studies show LLMs tack present-participial clauses onto sentences several times more often than human writers to manufacture importance.
- **Avoid:** `..., ensuring...`, `..., strengthening...`, `..., streamlining...`, `..., accelerating...`, `..., delivering...`, `..., highlighting...`, `..., underscoring...`, `..., fostering...`, `..., enabling...`, `..., eliminating...`.
- **Instead:** Use a concrete main verb or split into two sentences.
  - Bad: "Expanded core services for multi-region resilience, strengthening availability and failover readiness across regions."
  - Good: "Expanded core registration services and AWS infrastructure across multiple regions so traffic can fail over without single-region downtime."

### Copula avoidance
- **Avoid:** Dodging `is`, `are`, `was`, or `were` in favor of inflated verb phrases (`serves as`, `stands as`, `acts as`, `represents`, `embodies`, `constitutes`, `marks a pivotal`).
- **Instead:** Use `is`, `are`, or a direct action verb (`built`, `cut`, `replaced`, `fixed`, `wrote`).

### Forced rule of three
- **Avoid:** Reflexively stacking three adjectives, three nouns, or three parallel clauses in every sentence ("fast, scalable, and resilient"; "clarity, speed, and craft").
- **Instead:** Use the exact number of items that are true: one, two, or four.

### False ranges
- **Avoid:** "From X to Y" when X and Y are not real endpoints on a scale ("from quiet UI details to distributed reliability").
- **Instead:** Name the two things plainly ("frontend and backend", "React UIs and AWS infrastructure").

### Throat clearing and wrap-up clichés
- **Avoid openers:** "In today's fast-paced world...", "When it comes to...", "It's important to note that...", "In the realm of...", "As software engineers, we often..."
- **Avoid closers:** "In conclusion,", "Overall,", "Ultimately,", "Looking ahead,", "Time will tell."
- **Instead:** Start on the actual subject. End once the last real point is made.

### Synonym cycling
- **Avoid:** Rotating theatrical synonyms for the same noun in one paragraph ("the API" -> "the service interface" -> "the backend gateway" -> "the communication layer").
- **Instead:** Repeat the plain word or use a pronoun.

---

## 3. Grandiose and AI-Typical Vocabulary Watchlist

Cut or replace these words unless they are literal technical terms in context:

| Flagged word / phrase | Plain replacement or fix |
| --- | --- |
| delve, unpack, explore (abstract) | look at, inspect, read, dig into |
| robust, seamless, holistic, multifaceted | reliable, fast, simple, or state the exact property |
| pivotal, crucial, vital, paramount | important, or drop the adjective entirely |
| tapestry, landscape, realm, beacon, testament | cut the metaphor and name the thing |
| leverage, utilize | use |
| spearhead, champion, orchestrate, drive (abstract) | led, built, coordinated, ran |
| foster, bolster, elevate, empower, enhance | improved, helped, raised, cut, sped up |
| showcase, highlight, underscore | show, list, explain |
| craft (as a lofty noun), thoughtful, quiet clarity | clear, simple, maintainable |
| unlock, game-changer, transformative, cutting-edge | state the concrete capability or outcome |
| resonate, align, synergy, velocity (outside agile) | match, work well, speed |
| corner of the web / digital garden / living archive | my site, notes, projects |

---

## 4. Human Technical Voice and Rhythm

- **Vary sentence length.** LLMs produce uniform medium-length sentences and neat 3-sentence paragraphs. Mix short, direct sentences with longer technical ones when a detail needs room.
- **Prefer specifics over abstractions.** Name the tool, the constraint, the bug, or the trade-off.
- **STAR format without resume-speak.** For experience bullets, follow Situation/Task -> Action -> Result in plain English:
  1. State the concrete problem or goal briefly (no grand framing).
  2. State what you actually built, changed, or coordinated.
  3. State the measurable or observable outcome in a plain clause or short follow-up sentence.
- **Never invent metrics or claims.** Only state numbers and outcomes that are real and verified.

---

## 5. Pre-Publish Audit Checklist

Before finalizing any copy change in this repo, check all 8 items:

1. Search for `—` (em-dash). Remove every instance from prose.
2. Check for "not just X, but Y", "isn't about X", "more than just", or "rather than X". Rewrite as a positive statement of what it is.
3. Check for comma + `-ing` tail clauses (`..., delivering/strengthening/streamlining/accelerating...`). Replace with a direct verb or a second sentence.
4. Scan for flagged grandiose/AI vocabulary from Section 3. Cut or replace with plain words.
5. Check for riddle-like or fortune-cookie lines. Replace with concrete facts.
6. Check for forced 3-item lists and uniform sentence lengths. Break the symmetry where natural.
7. Check openers and closers for throat clearing or summary fluff. Cut the first or last sentence if the meaning survives without it.
8. Read the text aloud. Every sentence should sound like Joan talking directly to another engineer.
