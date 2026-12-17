# Contrast

Text must be readable and UI elements must be visible against whatever sits behind them. Check contrast **two ways**, mathematical and perceptual, because each catches failures the other misses.

## Purpose

Catch color pairs that look fine in a mockup but fail in use: mid-tone gray on white, tinted text on a tinted surface, low-contrast placeholder and disabled states, borders and icons that vanish, and focus rings you can't see. Applies to text **and** non-text UI (borders, icons, controls, focus indicators, chart marks).

This pairs with [color.md](color.md) (retinting hue to the accent should not lower contrast, always re-check) and [typography.md](typography.md) (smaller type needs more contrast).

## Compliance first, perception second

| Method | What it is | Catches |
|--------|-----------|---------|
| **Mathematical (WCAG 2.x)** | Luminance-ratio, `(L1 + 0.05) / (L2 + 0.05)`. The compliance floor. | Objective, legally referenced pass/fail; required for a11y conformance |
| **Perceptual (APCA)** | A candidate contrast method using lightness-contrast (Lc), polarity, and guidance for font size and weight | A supplemental way to investigate readability in dark mode, thin fonts, mid-tones, and light-on-dark |

**Rule:** WCAG AA is the conformance gate. APCA is a supplemental perceptual diagnostic, not a
second compliance standard. They disagree often enough that checking both improves judgment:

- WCAG **passes** pairs that read poorly (many light-on-dark and saturated combinations).
- WCAG **fails** some pairs that are genuinely readable (over-penalizes certain dark-mode text).
- APCA models real perception but is **not** yet the conformance standard.

Use WCAG for the compliance gate and APCA to tune legibility. When they conflict, satisfy WCAG
AA, inspect the rendered context, and treat a weak APCA result as evidence to investigate rather
than an automatic compliance failure.

## Check the rendered context, not just tokens (mandatory)

**Computing contrast from CSS variables or the palette table is not a contrast check.** It tells you what a pair *should* be, not what the browser actually paints. The number that matters is the **rendered foreground on the rendered background**, after the cascade, inheritance, specificity, opacity, gradients, and overlays have all resolved.

A pair verified in the abstract can still fail on screen when:

- **A more specific selector overrides the color.** e.g. `.nav-links a { color: var(--muted) }` (specificity 0,1,1) beats `.btn-primary { color:#fff }` (0,1,0), so a "white on accent" button renders **dark text on the accent fill**, a hard fail, even though the token pair was 6.4:1. This exact bug shipped once because only the token math was checked.
- `color: inherit` / a parent color pulls a different value than the token you measured.
- The element sits on a **different background than assumed** (a `.tint` section, a gradient, an image, a hover surface).
- Opacity on the text or an ancestor lowers the effective contrast.

### The rule

1. **Render the page** (real browser, the actual viewport and theme). Never sign off on contrast from CSS reading alone.
2. **Inspect the resolved colors** in the browser, including effective opacity and the actual
   background behind the content. Use screenshots to find problematic contexts, not to measure
   anti-aliased text edges.
3. **Run WCAG + APCA on the resolved foreground and background colors**, not just the intended
   token definitions. WCAG evaluates text using colors from the user agent or source, not
   anti-aliased pixels; if text is thin, inspect its rendered legibility as an additional check.
4. Do this for every state and theme (hover, focus, disabled, dark mode) and for text over gradients/images at the worst point.

If you claimed a pair passes but never rendered it, you have not checked contrast, you have checked intent. Look at it.

## Mathematical thresholds (WCAG 2.2, AA)

| Content | Min ratio |
|---------|-----------|
| Normal text (below the large-text definition) | **4.5 : 1** |
| Large text (at least 18pt, or 14pt bold, or equivalent) | **3 : 1** |
| Non-text: visual information needed to identify components, states, and meaningful graphics | **3 : 1** against relevant adjacent colors; exceptions apply |
| AAA body / AAA large | 7 : 1 / 4.5 : 1 |

Measured between the foreground and the **actual** background it sits on (including tints, gradients test the worst point, and any overlay).
The text criterion excludes certain incidental text and logotypes; the non-text criterion
also has exceptions, including inactive controls. Check the linked criteria instead of treating
these thresholds as applying to every visible element. Do not round a failing value up to the
threshold.

```js
// WCAG relative luminance + ratio
const lin = c => { c /= 255; return c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4; };
const L = ([r,g,b]) => 0.2126*lin(r) + 0.7152*lin(g) + 0.0722*lin(b);
const ratio = (fg, bg) => {
  const a = L(fg), b = L(bg);
  return (Math.max(a,b) + 0.05) / (Math.min(a,b) + 0.05);
}; // e.g. ratio([255,255,255],[124,58,237]) → approximately 5.70
```

## Perceptual thresholds (APCA, Lc)

APCA returns a signed **Lc** value; use its absolute magnitude. Direction matters, computing dark-on-light vs light-on-dark are not symmetric, so run it in the actual polarity.

These are heuristic starting points, not WCAG conformance thresholds; check the
method's current guidance and the rendered result for the actual text.

| Lc (abs) | Indicative use |
|----------|-------------|
| **90** | Preferred for body text; required for thin (≤ 300) or very small text |
| **75** | Minimum for normal body text (~16px / 400) |
| **60** | Larger or medium-weight content text (~24px/400, ~16px/600) |
| **45** | Large / bold headlines (~36px+, or 24px bold) |
| **30** | Non-text elements, large UI, incidental/placeholder, disabled boundary |
| **15** | Very low contrast; do not rely on it for essential information |

Compute with the reference algorithm (`apca-w3` / `apcach`), not by hand:

```js
import { APCAcontrast, sRGBtoY } from 'apca-w3';
const Lc = APCAcontrast(sRGBtoY([124,58,237]), sRGBtoY([255,255,255]));
// |Lc| ≥ 75 for body; ≥ 45 for large/bold headlines
```

## Non-text elements

Readability isn't only text. Apply **≥ 3:1 WCAG** to visual information required to identify
the following, against relevant adjacent colors and subject to the criterion's exceptions.
An APCA target is a separate diagnostic, not an equivalent conversion:

- Icons and glyphs that carry meaning (not purely decorative)
- Input borders, card outlines, and dividers that must be seen to parse layout
- **Focus indicators**, Sleak's stricter house default is 3:1 against both the component and the
  page. WCAG 1.4.11 instead applies 3:1 to the relevant adjacent colors, depending on where the
  indicator is drawn; WCAG 2.4.13 (AAA) compares the same pixels focused and unfocused.
- Toggle/checkbox/radio boundaries in every state
- Chart/graph series, bars, lines, and gridlines when needed to understand the
  graphic (see [data visualization](data-visualization.md))
- Selected / active states that rely on color alone

Purely decorative shapes with no informational role are exempt, but confirm they're truly decorative.

## States people forget

| State | Requirement |
|-------|-------------|
| **Placeholder text** | Often too light; apply the normal text-contrast requirements and their exceptions even when a separate label exists. Don't use placeholder as the label. |
| **Disabled** | WCAG exempts disabled controls, but keep them **perceivable** (Lc 15–30) so users see they exist |
| **Hover / active** | Re-check, hover often lightens the surface and drops text contrast |
| **On gradients / images** | Test the **lightest and darkest** point under the text; add a scrim if either fails |
| **Accent text on tint** | Accent-colored text on an `--accent-soft` tint frequently fails; use full-strength text color instead |
| **Dark mode** | Recompute from the actual dark-theme colors; swapping the same two colors leaves the WCAG ratio unchanged |

## Workflow

1. **Render and inspect first.** Open the built page in a real browser; obtain the resolved
   foreground and background colors (see "Check the rendered context" above). Token math alone
   is not a check.
2. **List real pairs.** For each text and meaningful non-text element, note foreground + the exact background behind it (resolve tints, overlays, gradients to concrete colors).
3. **Run WCAG ratio.** Fail AA → **High**, fix before ship.
4. **Run APCA.** Below the role's Lc target → inspect readability even if WCAG passed; adjust
   lightness, size, or weight when the rendered result confirms a problem.
5. **Fix by lightness, not hue.** Adjust `L` (lightness) to gain contrast; keep hue aligned to accent (see [color.md](color.md)). Don't desaturate to a clashing gray.
6. **Re-check every state and both themes.** Hover, disabled, focus, dark mode.
7. **Consider size and weight when a brand color can't move.** WCAG's 3:1 text
   threshold applies only when text meets its large-text definition; APCA's
   diagnostic guidance also considers size and weight.

## Audit

| Signal | Severity |
|--------|----------|
| Contrast signed off from CSS tokens without rendering the page | **High**, not a check; render and re-verify |
| Rendered text color ≠ the token you measured (cascade/specificity override) | **High** |
| Body text below WCAG 4.5:1 | **High** |
| Meaningful icon / border / focus ring below 3:1 | **High** |
| Passes WCAG but APCA under target (reads poorly, common in dark mode / mid-tones) | **Medium**, fix readability |
| Placeholder used as the only label, low contrast | **Medium** |
| Disabled state invisible (Lc < 15) | **Low/Medium** |
| Text on gradient/image with no scrim, fails at one end | **High** |

## Common mistakes

| Tell | Fix |
|------|-----|
| `#999` gray on white body text | Darken to clear 4.5:1 / Lc 75 |
| Accent-color label on accent tint background | Use `--text`; reserve accent for the action |
| Light-on-dark "passes" WCAG but looks muddy | Check APCA; raise foreground lightness |
| Focus ring same hue/lightness as border | Distinct ring ≥ 3:1 vs page and component |
| Placeholder as the label | Real `<label>`; placeholder is a hint only |
| Only checked light mode | Recompute the inverted pair for dark mode |
| Text over hero image, no overlay | Scrim/gradient so the worst pixel still passes |

## Do / Don't

| Do | Don't |
|----|-------|
| Gate compliance on WCAG AA; use APCA as a perceptual diagnostic | Present APCA as a conformance standard |
| Test against the real resolved background | Assume the base surface color |
| Gain contrast via lightness, keep accent hue | Desaturate into a clashing neutral |
| Give focus rings and borders their own 3:1 | Rely on a faint 1px line no one can see |
| Re-check hover, disabled, focus, dark mode | Check the default state only |
| Bump size/weight when a brand color is fixed | Force an unreadable brand color at 12px |
| Calculate WCAG contrast from resolved colors in context | Sample anti-aliased text edges as the conformance color |
| Distinguish Sleak's stricter focus default from WCAG's criteria | Present a house preference as a universal AA requirement |

## Notes

- **Tooling:** WCAG ratio, any contrast checker or the snippet above. APCA, `apca-w3` / `apcach`, or the online APCA calculator. Automate in CI where possible.
- **WCAG 2 vs 3:** WCAG 2.x (ratio) is the current conformance standard.
  The WCAG 3 working draft has not selected its contrast algorithm. APCA is a
  candidate method, not a finalized WCAG 3 requirement.
- **Color-blindness:** contrast ≠ color independence. Don't encode meaning by hue alone; pair with text, icon, or shape.
- **Theme and forced colors:** check supported themes, increased-contrast
  settings and forced-colors mode. Ensure focus, selection and boundaries
  remain distinguishable without relying on background fills or shadows.
- **Sources:** [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html),
  [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
  and [focus appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html);
  [WCAG 3 working draft](https://www.w3.org/TR/wcag-3.0/).
