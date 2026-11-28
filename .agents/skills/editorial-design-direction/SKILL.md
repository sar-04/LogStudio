---
name: editorial-design-direction
description: >-
  Plan and structure publication-grade layouts, newsroom grids, brand-manifesto pages, and editorial UI components.
  Activate before writing markup or styles for any new page, section, or component in LogStudio.
---

# Editorial Design Direction

Translates product and journalism goals into intentional editorial interfaces anchored to [`DESIGN.md`](../../../DESIGN.md).

## Workflow Steps

### 1. Commit to a Structural Brief
Before writing component markup, establish four decisions explicitly:
- **Reader job & scan path:** What a reader scans in the first 3 seconds (e.g., Lead Headline -> Live Wire Timestamps -> Brand Primer) vs. what they read deeply.
- **Asymmetric grid allocation:** Exact 12-column split on desktop (e.g., `3 / 6 / 3` broadsheet desk, `8 / 4` lead + wire, or `4 / 8` manifesto thesis + evidence) and single-column collapse order on `<768px`.
- **Single focal point:** Pick one high-impact anchor per viewport (monumental display serif headline, live studio log ticker, or structured story breakdown) and keep adjacent regions quiet.
- **Story weight differentiation:** Distinguish formats structurally—lead features carry hero imagery + deck + signal summary; wire dispatches carry monospace timestamp + compact headline; explainers/manifestos carry numbered thesis blocks.

**Completion criterion:** Reader scan path, column split, focal point, and mobile collapse order are chosen and consistent with `DESIGN.md`.

### 2. Build With Print-Inspired Web Grammar
Apply these positive structural patterns in markup and styles:
- **Hairline architecture:** Divide columns and story rows with `1px solid var(--rule-hairline)` and crown major desks with `2px solid var(--rule-strong)` plus uppercase `--font-mono` kickers.
- **Tri-part typography:** Pair `--font-serif` (`text-balance`, tight leading) for headlines and pull quotes, `--font-sans` (`62–68ch`, `1.62` leading, `text-pretty`) for decks and body copy, and `--font-mono` (`tabular-nums`) for timestamps, edition numbers, and reading durations.
- **Dual-audience framing:** Keep first-time visitors oriented with unobtrusive brand-intro entry points (*"What is LogStudio?"*) while keeping primary journalism above the fold.

**Completion criterion:** Zero off-token hex colors, zero floating shadow-card grids, and clear typographic role separation across serif, sans, and mono.

### 3. Cover Every Operational UI State
Account for real publishing states beyond the populated happy path:
- **Populated:** Handles both terse 4-word headlines and long 18-word investigative headlines without colliding or overflowing.
- **Empty desk / zero filter matches:** Renders an editorial note explaining what belongs in the desk with direct links back to active coverage.
- **Media fallback:** Preserves `aspect-ratio` framing with a clean typographic studio plate when an article has no photograph.
- **Interactive & reduced-motion:** Provides `:hover` and `:focus-visible` states using `--accent-signal` and honors `prefers-reduced-motion: reduce`.

**Completion criterion:** Populated, long-copy, media-optional, empty, and keyboard-focused states all render cleanly without layout shift.
