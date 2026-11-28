---
name: ui-critique-polish
description: >-
  Audit, typeset, critique, and polish rendered pages in a live browser across desktop and mobile viewports.
  Activate after building or editing UI pages and components, or when asked to review, polish, or fix visual design.
---

# UI Critique & Polish

Runs deterministic typesetting, visual hierarchy, and accessibility passes against the rendered site so layouts meet publication standards.

## Workflow Steps

### 1. Render Desktop & Mobile Viewports
Start or connect to the local dev/preview server and inspect every modified route at two viewports:
- **Desktop:** `1440x900`
- **Mobile:** `390x844`

Capture screenshots and inspect the accessibility tree / console issues before judging the layout.

**Completion criterion:** Both `1440x900` and `390x844` views of every modified route have been rendered and inspected.

### 2. Typeset & Hierarchy Critique
Evaluate the rendered screenshots against five editorial checks:
1. **3-second squint test:** Does the eye land immediately on the primary headline/thesis first, section kickers/wire second, and metadata last? If two adjacent regions compete at equal size/weight, promote the primary or quiet the secondary.
2. **Rag & measure discipline:** Confirm body paragraphs stay within `60–72ch`, display headlines apply `text-wrap: balance`, and decks/summaries apply `text-wrap: pretty` with no orphaned single-word lines where avoidable.
3. **Rule & gutter alignment:** Verify vertical and horizontal `1px` hairline dividers meet cleanly at intersections without doubled `2px` borders or uneven column padding.
4. **Template-tell removal:** Replace any uniform card boxes, generic pill clutter, or vague button labels with hairline editorial rows and specific editorial micro-copy.
5. **Mobile pacing:** Confirm zero horizontal scroll (`document.documentElement.scrollWidth <= window.innerWidth`), readable mobile headline scale, and `>= 44px` tap targets on navigation, switcher, and desk links.

**Completion criterion:** Every hierarchy, rag, border-doubling, or mobile overflow defect found in inspection is fixed in source.

### 3. Accessibility & Build Verification
Verify technical compliance across modified routes:
- Single `<h1>` per page with unbroken `h1 -> h2 -> h3` heading order.
- Foreground/background contrast meets WCAG AA (`>= 4.5:1` normal text, `>= 3.0:1` large text) across active palettes.
- Keyboard `Tab` navigation reveals clear `:focus-visible` rings on all links and controls, beginning with the skip-to-content link.
- `npx astro check` and `npm run build` exit with code `0`.

**Completion criterion:** Zero console/accessibility errors, verified contrast and heading structure, and passing typecheck + production build.
