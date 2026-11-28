# LogStudio Workspace Rules

## Context Pointers

- **Visual tokens, typography, palettes, and editorial layout grammar** — read [`DESIGN.md`](DESIGN.md) before creating or editing any page, component, or stylesheet.
- **New page, layout, or UI component implementation** — load [`.agents/skills/editorial-design-direction/SKILL.md`](.agents/skills/editorial-design-direction/SKILL.md) before writing markup.
- **Exploring multiple layout directions for an undecided screen** — load the `prototype` skill (`UI.md` branch) to ship 3 structurally distinct `?variant=A|B|C` options with a dev-only bottom switcher.
- **Finishing any frontend change** — load [`.agents/skills/ui-critique-polish/SKILL.md`](.agents/skills/ui-critique-polish/SKILL.md) to run desktop (`1440x900`) and mobile (`390x844`) browser visual and accessibility checks before declaring work complete.

## Engineering & Editorial Invariants

1. **Token fidelity:** Express all colors, fonts, and structural rules through the CSS custom properties and Tailwind theme tokens defined in [`DESIGN.md`](DESIGN.md) and `src/styles/global.css` (`bg-paper`, `bg-surface`, `text-ink`, `text-ink-muted`, `border-rule`, `text-signal`, `font-serif`, `font-sans`, `font-mono`).
2. **Authentic copy & density:** Populate prototypes, fixtures, and empty states with realistic journalism headlines, decks, timestamps, and actionable guidance so hierarchy is tested under real reading density.
3. **Semantic landmarks & accessibility:** Every route renders one `<main id="main-content">`, a skip link, logical `h1 -> h2 -> h3` order without skipped levels, explicit image dimensions/aspect ratios (`CLS = 0`), and visible `:focus-visible` outlines.
4. **Verification gate:** Every code change passes `npx astro check` and `npm run build` cleanly prior to completion (set `ASTRO_TELEMETRY_DISABLED=1` in sandboxed shells).
