# Navigation and wayfinding

Make the destination, current location and way back clear. Use the user's words
and preserve context across the journey.

## Find the way

- Keep important navigation discoverable at the available viewport size. Do not
  hide primary destinations merely to make a desktop layout look cleaner.
- Identify the current location visually and programmatically, such as with
  `aria-current="page"` for the current page link. Use a cue beyond color and
  consistent language between navigation and the destination.
- Use breadcrumbs when a meaningful hierarchy helps people move upward.
  Link real parent destinations and identify the current page without implying
  that every shallow page needs a breadcrumb.
- Give each page a descriptive title and heading; provide a way to bypass
  repeated navigation. Links should describe their destinations out of context.
- Test the information architecture with real tasks before polishing screens.
  Card sorting and tree testing can help; organize labels and order by user
  priorities rather than treating a memory heuristic as a fixed navigation law.

## Preserve context

- Make shareable view state, such as filters, sorting and pagination, restorable
  in the URL when practical. Do not put sensitive data into URLs.
- Preserve useful scroll position, selection and entered work when people go
  Back or return from a detail view. Test browser history alongside in-app
  navigation, including overlays that intentionally participate in history.
- Keep help easy to find, and repeated help in a consistent relative location.
  Give people the information they need to complete the current step without
  unnecessary trips elsewhere.
- Offer a clear path to advanced options and use consistent labels if more than
  one route is genuinely useful.
- In multi-account or multi-workspace products, make the active context clear
  where a mistake would matter. For consequential actions, identify the target
  and outcome in the action or confirmation. Do not treat a visible workspace
  name as a substitute for authorization.

## Do / Don't

| Do | Don't |
|----|-------|
| Make the current location and meaningful destinations clear | Hide primary navigation solely to simplify a layout |
| Preserve useful filters, position and Back behavior | Reset the user's view after opening a result |
| Put shareable, non-sensitive view state in the URL when practical | Put private data in URLs |
| Identify the active workspace before consequential actions | Assume a visible workspace label enforces access control |

## Audit

Start from an unfamiliar deep link and find the current location, a parent,
help and the way back. Change a filter, open an item, return, refresh and share
the view. Check titles, focus, keyboard navigation and a narrow viewport.
Repeat a consequential action in two workspaces and verify its target is clear.

## Sources

- [WCAG 2.2: consistent help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html).
- [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines):
  state in URLs, links and navigation context.
