# Control behavior

Use the platform's semantics and interaction patterns. For visual card,
button and icon geometry, see [components.md](components.md).

## Actions and state

- Use links for navigation and buttons for actions. Make each action's purpose
  and state clear, and follow the platform's established action order.
- An ellipsis on a command can signal that more input is needed before the
  action completes; follow the platform's convention consistently.
- For an `aria-pressed` toggle button, keep its label stable as the pressed
  state changes. A button whose label changes to name the next action is a
  different pattern and does not need `aria-pressed`. Label a switch by the
  setting it controls; use the control and save model that match the platform.
- Prefer standard activation events that complete on pointer release. WCAG
  2.2 SC 2.5.2 also defines other cancellation mechanisms and an essential
  exception; do not treat every pointer-down handler as a failure.
- Prevent accidental duplicate submissions. Client feedback is not a substitute
  for server-side idempotency or other appropriate duplicate protection.
- When a control is unavailable, explain what the user can do. Native
  `disabled` and `aria-disabled` have different focus and behavior implications;
  when using `aria-disabled`, also prevent the action in code. Enforce
  authorization on the server regardless of visibility.

## Dialogs and supplementary content

- Reserve modals for tasks worth interrupting. For work that needs the
  surrounding context, consider a nonmodal panel instead.
- A modal needs an accessible name, focus moved inside, an inert background,
  contained tab navigation, Escape handling and logical focus restoration.
  Choose initial focus based on content and risk; for irreversible actions,
  consider the least destructive action. Native `<dialog>` with `showModal()`
  can provide important platform behavior, but still requires an appropriate
  accessible name, focus and tested interaction.
- Avoid stacking dialogs where possible. If they do stack, handle Escape on
  the topmost dialog without unexpectedly closing the underlying task.
- Keep essential information available without a tooltip. For content shown
  on hover or focus, meet WCAG 2.2 SC 1.4.13's applicable dismissible,
  hoverable and persistent requirements and exceptions.
- Use tabs to switch related views rather than disguise actions. For inline
  editing, preserve drafts and make save and cancel discoverable; do not
  silently discard or commit multiline text on accidental blur.

## Clipboard

Name what a copy action copies. Report success only after the clipboard write
succeeds; expose the result to assistive technology. On failure, explain what
happened and provide a selectable value or another practical recovery path.

## Do / Don't

| Do | Don't |
|----|-------|
| Use links for destinations and buttons for actions | Recreate native controls with generic clickable elements |
| Keep an `aria-pressed` toggle's label stable | Change its label while also exposing a pressed state |
| Give dialogs a name, contained focus and an escape route | Let a backdrop click silently discard a draft |
| Report clipboard success after the write succeeds | Announce a copy that failed |
| Explain unavailable actions and enforce permissions on the server | Treat a hidden or disabled control as authorization |

## Audit

Use each control by keyboard and pointer, cancel an in-progress action, and
check names, states and focus. Open and close a modal and force a clipboard
failure. Retry a submission and verify the resulting server state.

## Sources

- [WAI-ARIA button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
  and [modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- [WCAG 2.2: pointer cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)
  and [content on hover or focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).
