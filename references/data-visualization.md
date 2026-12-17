# Data visualization

Choose the view that helps a person answer the question, not the most
decorative chart. Identify the intended decision, audience and necessary
precision before choosing marks.

## Structure and encoding

- Lead with the most important status for the audience and group related
  metrics. Test whether the key message is apparent at a glance. Widget counts,
  position and dashboard density depend on the task and reading direction.
- For precise comparisons, prefer position or length over angle or area.
  Sort categories when it helps comparison; preserve meaningful chronological,
  ordinal or conventional order. Avoid decorative 3D that distorts values.
- Start bar charts at zero so lengths are not misleading. Choose and label
  other axes honestly; make truncation clear when it affects interpretation.
- Use sequential or diverging palettes for ordered data where appropriate.
  Do not rely on hue alone to distinguish series or convey status. Check
  informative chart marks and adjacent colors against applicable non-text
  contrast requirements and their exceptions.
- Label data directly when it stays legible; a legend can be clearer for a
  dense chart. Tooltips supplement, not replace, accessible labels and values.
- Provide context for deltas: sign or direction, unit and comparison period.
  A sparkline can show a relevant trend when its time window and meaning are
  clear. Do not add one to every metric by default.
- Abbreviate only when space requires it, and make the full value available
  accessibly, including without hover. Select a refresh cadence based on the
  decision; see [feedback-live.md](feedback-live.md) for live-update controls.

## Text alternatives

For complex charts, provide a short identification and an accessible
description of the essential values, relationships and trends. An accessible
data table can help people inspect exact values, but a table alone may not
explain the chart's message. Make interactive charts usable by keyboard.

## Do / Don't

| Do | Don't |
|----|-------|
| Choose encodings that support the intended comparison | Choose a decorative chart before identifying the question |
| Start bar lengths at zero and label axes and units | Truncate a bar baseline and exaggerate differences |
| Explain the comparison period and direction of a delta | Show an unlabeled percentage without context |
| Offer a meaningful text alternative and accessible values | Make a hover tooltip the only way to read a chart |
| Distinguish series without relying on hue alone | Use color as the sole series identifier |

## Audit

Ask a representative user to interpret the main finding and one exact value.
Check axes, units, comparison periods, grayscale, keyboard access and the
text alternative. Compare the rendered chart with its underlying data.

## Sources

- [W3C: complex images](https://www.w3.org/WAI/tutorials/images/complex/).
- [WCAG 2.2: use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
  and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
