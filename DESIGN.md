# لوگ اسٹوڈیو (Log Studio) — Design System (`DESIGN.md`)

Single source of truth for visual identity, Urdu RTL typography, Log Blue color tokens, layout geometry, and editorial component grammar across `e:\LogStudio`.

---

## 1. Editorial Identity & RTL Broadsheet Grammar

- **Identity:** Authoritative Urdu digital newsroom (**لوگ اسٹوڈیو / Log Studio**) published from Islamabad, combining **Dawn / BBC Urdu / UrduNews** journalistic rigor with crisp modern digital legibility.
- **Directionality:** Native **RTL (`dir="rtl"`, `lang="ur"`)** across all layouts, navigation, prose, metadata rails, and interactive controls.
- **Structural Grammar (Positive Targets):**
  - Crisp `#FFFFFF` newsroom canvas paired with `#F4F6F8` cool editorial surfaces and `1px solid var(--rule-hairline)` (`#E2E8F0`) hairline dividers.
  - Anchor major desk headers and section leads with `2px solid var(--rule-strong)` (`#0F1419`) or `#06A9ED` signal cyan accent bars on dark broadcast bands (`#0F1419`).
  - Clear visual hierarchy: one unmistakable **Lead Story Package** above the fold, compact **Most Read (`سب سے زیادہ پڑھی جانے والی خبریں`)** ranked with Urdu numerals (`۱`–`۵`), structured desk bands, and dedicated **What Is Log Studio? (`لوگ اسٹوڈیو کیا ہے؟`)** brand orientation.
- **Hard Guardrails:**
  - **Zero `letter-spacing`** on Arabic/Urdu script (positive or negative tracking breaks connected Nastaliq/Naskh ligatures).
  - **Zero `::first-letter` drop caps** on Urdu prose.
  - **Zero SaaS bloat:** no purple/neon gradients, no floating drop-shadow card grids, no wireframe SVG illustrations.

---

## 2. Typography System (Urdu-First + Latin/Mono Precision)

| Token | Font Stack | Role | Optical Metrics |
| :--- | :--- | :--- | :--- |
| `--font-urdu` | `'IBM Plex Sans Arabic', 'Noto Naskh Arabic', 'Segoe UI', Tahoma, sans-serif` | All Urdu headlines, decks, prose, desk navigation, kickers, pull-quotes | `letter-spacing: 0`; headlines `line-height: 1.42`; prose `line-height: 1.85`, measure `68ch` |
| `--font-sans` | `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif` | English toggle copy, bilingual credentials, Latin labels (`Log Studio`) | `line-height: 1.6`, `text-wrap: pretty` |
| `--font-mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace` | PKT timestamps (`18:30 PKT`), desk codes, edition tags, tabular numbers | `12px` (`0.75rem`), `font-variant-numeric: tabular-nums` |

### Urdu Headline & Prose Scale
- `.urdu-headline-hero`: `clamp(1.85rem, 3.6vw, 2.85rem)`, `line-height: 1.42`, `font-weight: 700`
- `.urdu-headline-h1`: `clamp(1.65rem, 3vw, 2.35rem)`, `line-height: 1.42`, `font-weight: 700`
- `.urdu-headline-h2`: `clamp(1.25rem, 2vw, 1.65rem)`, `line-height: 1.42`, `font-weight: 700`
- `.urdu-headline-h3`: `clamp(1.05rem, 1.35vw, 1.22rem)`, `line-height: 1.42`, `font-weight: 600`
- `.urdu-prose`: `max-width: 68ch`, `font-size: 1.0625rem`, `line-height: 1.85`, `letter-spacing: 0`

---

## 3. Log Blue Newsroom Palette & WCAG AA Contrast

All foreground/background pairs meet or exceed WCAG AA (`>= 4.5:1` for normal text, `>= 3.0:1` for UI controls).

- `--bg-paper`: `#FFFFFF` — Primary crisp newsroom canvas
- `--bg-surface`: `#F4F6F8` — Cool slate surface for utility bars, primer blocks, and sidebar modules
- `--bg-dark`: `#0F1419` — Deep charcoal broadcast band and dark footer canvas
- `--bg-dark-surface`: `#18202A` — Elevated dark-band container surface
- `--ink-primary`: `#0F1419` — Headlines and primary ink (`18.6:1` on `#FFFFFF`)
- `--ink-body`: `#1E293B` — Long-form Urdu prose (`14.6:1` on `#FFFFFF`)
- `--ink-muted`: `#475467` — Timestamps, captions, bylines (`7.5:1` on `#FFFFFF`, `6.9:1` on `#F4F6F8`)
- `--rule-hairline`: `#E2E8F0` — Column and story hairline dividers
- `--rule-strong`: `#0F1419` — Section and masthead anchor borders
- `--brand-cyan`: `#06A9ED` — Signal cyan for dark-band highlights (`7.0:1` on `#0F1419`) and structural top accent bars
- `--brand-blue`: `#0077B6` — Editorial blue for links, active kickers, and primary buttons (`4.69:1` on `#FFFFFF`)
- `--brand-navy`: `#004E7C` — Deep navy for breaking news banners, hover states, and high-contrast badges (`8.63:1` with `#FFFFFF`)
- `--brand-soft`: `#E6F4FA` — Subtle editorial highlight tint

---

## 4. Layout & Accessibility Standards

1. **Container & Grid:** Max width `1360px` (`--container-max`), horizontal gutter `clamp(1rem, 3vw, 2.5rem)`, 12-column desktop grid collapsing cleanly to 1 column on `<768px` with zero horizontal overflow at `390px`.
2. **Masthead & Brand Entry:** Utility bar (`اسلام آباد · جمعہ، 27 نومبر 2026`, WhatsApp, YouTube, Search), **Concept 01** wordmark on RTL start, 5 reporting desks + Home, distinct `#0077B6` **`لوگ اسٹوڈیو کیا ہے؟`** CTA, and conditional breaking news bar (`اہم خبر`).
3. **Media & CLS:** Explicit `aspect-ratio` (`16 / 9` or `16 / 10` for lead photos, `3 / 2` for desk cards, `1 / 1` or `4 / 5` for founder portraits) with structured Urdu captions and photo credits (`CLS = 0`).
4. **Motion & Accessibility:** `.reveal-section` / `.is-visible` smooth editorial reveals automatically disabled under `@media (prefers-reduced-motion: reduce)`; visible `2px solid var(--brand-blue)` `:focus-visible` outlines; Urdu skip link (`مرکزی مواد پر جائیں`).
