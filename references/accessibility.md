# Accessibility

Whether real users, keyboard-only, screen-reader, low-vision, motor-impaired, can perceive and operate the interface. This file covers the non-contrast surface (names, focus, keyboard, targets, non-color cues); text/UI **contrast** lives in [contrast.md](contrast.md).

Scaffold based on WCAG 2.2 AA and common platform guidance. Treat as a baseline, not exhaustive.

## Purpose

Make every interactive element reachable, labeled, and operable without a mouse or perfect vision, so the design holds up for the people who need it most.

## Rules

### 1. Accessible names on every control

Every interactive element exposes a name to assistive tech.

- Images that carry meaning have `alt`; decorative images use `alt=""`.
- Icon-only buttons/links get an `aria-label` (or visually-hidden text). A bare `<button><svg/></button>` is unnamed.
- Inputs have a real `<label>` (or `aria-labelledby`); placeholder is **not** a label.
- Where a control has a visible text label, its accessible name includes that
  text, preferably at the start, so speech-input users can say what they see.

### 2. Visible focus indicator

Keyboard users must always see where they are.

- Never `outline: none` without a replacement.
- Sleak's stronger focus-ring default is **3:1** against both the component and the page.
  WCAG's applicable contrast test depends on indicator placement; see [contrast.md](contrast.md).
- Prefer `:focus-visible` so pointer users don't get rings but keyboard users do.

### 3. Full keyboard operability

Everything you can do with a mouse works from the keyboard.

- Logical tab order; no keyboard traps.
- Custom widgets (menus, tabs, dialogs) implement expected key handling (Esc, arrows, Enter/Space).
- Prefer native elements (`<button>`, `<a>`, `<input>`) over `div`+`onClick`, which ship these behaviors for free.
- Follow the appropriate ARIA Authoring Practices pattern for composite
  controls. Keep focus visible and move it to a logical place when the focused
  item is removed or a dialog closes.
- Let users disable or remap single-character shortcuts, or scope them to
  focus, as required by WCAG 2.2 SC 2.1.4.

### 4. Size targets for the input method

Pointer and touch targets are large enough to hit reliably.

- **Desktop pointer:** minimum **24×24px**. Compact controls around **32–40px** are normal when a precise mouse or trackpad is the primary input.
- **Touch or coarse pointer:** aim for **44×44px** or larger. The visible control may stay smaller when its invisible hit area reaches 44px and does not overlap another target.
- WCAG 2.2 target size minimum is **24×24 CSS px**, subject to its spacing and exception rules. Treat 44px as touch guidance, not a universal desktop floor.
- Spacing between adjacent targets prevents mis-taps.
- The clickable area can extend past the visible glyph via padding.

### 5. Never encode meaning by color alone

Anyone with color-vision deficiency must get the same information.

- Pair color with text, icon, shape, or pattern (error field: red border **and** a message; chart series: color **and** label/marker).
- Links in body text carry a non-color cue (underline).

### 6. Structure and landmarks

Screen readers navigate by structure.

- As a house convention, use one `<h1>` per view and a logical heading hierarchy.
  These choices help structure content but are not universal WCAG rules requiring
  exactly one `<h1>` or forbidding every skipped level.
- Landmark elements (`<nav>`, `<main>`, `<header>`, `<footer>`) frame the page.
- Lists use list markup; tables use `<th>` + scope.

### 7. Respect user settings

- `prefers-reduced-motion` honored (see [motion.md](motion.md)).
- Layout survives 200% zoom and user font-size changes (use `rem`, not fixed `px` type).

### 8. Reflow, focus and time

- Check reflow at the WCAG 2.2 SC 1.4.10 dimensions: 320 CSS pixels wide for
  vertically scrolling content, or 256 pixels high for horizontally scrolling
  content, without loss of information or functionality. Parts requiring
  two-dimensional layout have an exception.
- Allow text to grow without clipping when users override spacing. Test the
  line, paragraph, letter and word spacing specified in SC 1.4.12.
- Keep keyboard focus from being entirely obscured by sticky content (SC 2.4.11).
  For stronger focus visibility, use the 2px-area and 3:1 same-pixel
  focused/unfocused contrast target in SC 2.4.13; it is AAA, not AA, and has
  exceptions.
- Avoid time limits where possible. Where content imposes them, provide the
  applicable turn-off, adjustment or extension mechanism in SC 2.2.1, subject
  to its real-time, essential and 20-hour exceptions.
- Support both portrait and landscape unless a specific orientation is
  essential (SC 1.3.4).

### 9. Language and media

- Declare the page language and identify changes in language where required;
  see [inclusion-i18n.md](inclusion-i18n.md) for direction and localization.
- Caption prerecorded audio in synchronized media, except for a clearly
  labeled media alternative for text (SC 1.2.2). Captions include meaningful
  sound and speaker identification, not only dialogue.
- Use consistent identification for components with the same functionality.
  Expose meaningful visual states programmatically as well as visually.

## Assistive technology & standards
- **Baseline: WCAG 2.2 level AA.** Check the applicable success criteria and
  their exceptions; legal requirements depend on the jurisdiction.
- **Design for screen readers.** Elements are read *out of context*, so headings and link/
  action text must be descriptive on their own ("View pricing", not "Read more"). This is a
  copy rule too, see [content-copy.md](content-copy.md).
- **Design for screen magnifiers** (more common than screen readers). The user sees only a
  small slice of the screen at a time, so **keep related actions close together** and
  **left-align** primary actions so they aren't scrolled out of view or missed.
- **Good accessibility = good usability for everyone.** Sufficient contrast, low interaction
  cost, and low cognitive load help sighted, able users too, and everyone hits temporary or
  situational impairment (bright sun, one hand, an injury).
- **When you replace text with a visual/motion cue** (a shake for an invalid field, a
  colour change for a state), provide an accessible equivalent: `aria-invalid`, an
  accessibility hint, or a live-region announcement. Motion is never the only channel
  (see [motion.md](motion.md)).

## Common mistakes

| Tell | Fix |
|------|-----|
| Icon button with no label | Add `aria-label` |
| `outline: none` with no `:focus-visible` style | Restore a visible focus ring |
| `<div onClick>` acting as a button | Use `<button>` |
| Placeholder used as the only label | Add a real `<label>` |
| Error shown only as red border | Add text + icon |
| Touch target < 44px | Grow its hit area or add spacing; desktop pointer controls may be smaller |
| Heading levels skip (h1 → h4) | Fix hierarchy |

## Do / Don't

| Do | Don't |
|----|-------|
| Name every control | Ship unnamed icon buttons |
| Keep a visible `:focus-visible` ring | `outline: none` globally |
| Use native interactive elements | Rebuild buttons from `div`s |
| Pair color with a second cue | Rely on hue alone |
| Use ≥24px for desktop pointer and aim for ≥44px on touch | Apply one minimum to every input method |
| Test reflow, text spacing and unobscured focus | Assume zoom alone proves every WCAG criterion |
| Expose status and control states programmatically | Communicate a state change only visually |

## Audit

- **High**: unnamed control, no visible focus, keyboard-inoperable widget, meaning by color
  alone, a target that fails the applicable 24 CSS px minimum and its exceptions, or an
  unusably small/overlapping touch target
- **Medium**: skipped heading levels, missing landmarks, no reduced-motion handling
- **Low**: minor label wording, non-underlined body links

Verify on the **rendered** page: tab through it with no mouse, and check names in the accessibility tree, not just the source.
Combine automated checks with manual keyboard, screen-reader and magnification
testing; automated results alone do not establish conformance.

## Standards and patterns

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/), including the success criteria
  and exceptions named above.
- [WAI-ARIA Authoring Practices: keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/).
