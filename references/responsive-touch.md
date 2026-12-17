# Responsive, touch and platform

Adapt to the space and input methods available rather than assuming a device
category. Keep the essential task usable at every supported size.

## Layout and input

- Use the design system's breakpoints and test the smallest, largest and
  in-between supported sizes. Reusable components should respond to their
  available container when that is more appropriate than viewport width.
- Prioritize important content on small screens without hiding necessary
  capabilities. Account for safe-area insets, browser chrome, zoom and sticky
  controls that could obscure content or focus.
- Hover is an enhancement, not the only way to reveal an action. Test touch,
  keyboard and hybrid devices. Keep zoom available and choose appropriate
  mobile input types and keyboards.
- Size targets and spacing for the input method. Consult
  [accessibility.md](accessibility.md) for WCAG target-size scope and
  exceptions rather than treating one number as the rule for every control.

## Gestures and interruptions

- Give drag and path gestures a simple pointer alternative as well as keyboard
  operation; a keyboard alternative alone does not satisfy WCAG 2.2 SC 2.5.7.
  Identify draggable items and destinations and communicate the outcome.
  Make the current item and destination visible during a move. A "Move to..."
  menu can provide a pointer alternative; when implementing keyboard
  reordering, expose the commands and announce movement and completion.
- When device or user motion triggers an action, provide an interface alternative
  and a way to disable motion activation, subject to the standard's exceptions.
- Preserve work across interruptions when appropriate, with privacy and security
  protections. Use platform pickers or sensors when they help, and do not make
  them the only route when an accessible alternative is needed.
- Make accidental actions recoverable in proportion to their impact. Follow
  the platform's established navigation and control conventions.
- For receipts, reports and other records that users need to keep, check print
  and PDF output: readable content, no clipping and no unnecessary app chrome.

## Do / Don't

| Do | Don't |
|----|-------|
| Test narrow, wide and intermediate spaces with zoom | Assume device categories capture every viewport |
| Keep essential actions available to touch and keyboard | Reveal critical controls only on hover |
| Offer a simple pointer alternative to dragging | Assume keyboard access alone satisfies the dragging criterion |
| Account for safe areas and sticky elements | Let browser chrome or a fixed bar obscure focused content |
| Preserve work across interruptions when appropriate | Store sensitive drafts indiscriminately |

## Audit

Check supported viewport extremes, zoom, touch and keyboard. Complete every
drag-based task without dragging and test motion-triggered actions using a
control instead. Interrupt a long task, return, and check what was preserved.
Print-preview a representative record.

## Sources

- [WCAG 2.2: dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
  and [motion actuation](https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html).
- [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines):
  zoom, gestures, safe areas and mobile inputs.
