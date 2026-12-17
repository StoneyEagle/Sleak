# Data states

Design the whole data journey, not only the populated view. The shape and timing
of each state depend on the task, the cost of stale information, and what the
user can actually do next.

## Separate the states

Model loading, successful data, a successful empty result, failure, and overflow
as distinct states. Add partial failure and offline or stale data when those are
possible. Never present an unstarted request, a pending request, or a failure as
a successful empty result. A measured zero is data; an absent measurement is
unknown, not zero. Keep that distinction in totals and charts.

Keep the surrounding navigation and known content available while a region loads
or fails. If an independent request fails, retain the successful regions and
identify the affected one. For partial failure, say what is affected and provide
an appropriate recovery on the affected item; do not rely on a disappearing toast.

## Loading and updating

- Give immediate feedback that an action was received, even if a longer loading
  indicator is delayed. Keep a loading button's label visible.
- Avoid indicators that flash briefly. The right delay and minimum visible time
  depend on the product; use an established system setting when one exists.
  Do not conceal a completed result just to enforce an arbitrary animation.
- Scope the indicator to the pending work. A skeleton should resemble the space
  its real content occupies; reserve space to avoid disruptive layout shifts.
  Use real progress only when it can be measured. Otherwise name the current
  step, amount processed, or waiting state without inventing a percentage.
- On refresh, retain the last successful data where safe and show that an update
  is underway. Label stale data with its observation time when it matters.
  Hide or disable an action if acting on stale data would be unsafe.
- Keep independent parts of the page usable. Preserve focus and user input;
  prevent duplicate submissions without unnecessarily disabling the entire view.
- Background tasks should remain discoverable as users navigate. Show their
  outcome until the user can find and act on it.
- Optimistic changes need a credible rollback or recovery path if the server
  rejects them. Do not imply that an irreversible or high-risk action succeeded
  before it has been confirmed.

## Empty, error and offline

- Explain *why* the area is empty. First use, no matching search results, and a
  completed queue need different messages. Offer the action that fits: create
  the first item, change or clear filters, or simply acknowledge completion.
- When search or filters cause an empty result, show enough of the active query
  or filters to explain it and provide a way to change or clear them.
- Say what failed and what the user can do. Offer retry when retry can help;
  otherwise offer the relevant alternative, such as reconnecting or contacting
  support. Do not promise recovery that the interface cannot perform.
- Preserve entered work on failure. Where support can use a diagnostic reference,
  provide a copyable reference without exposing secrets or personal data.
- For offline data, distinguish the last successful snapshot from live data.
  Communicate a sustained connection problem without alarming users for every
  brief interruption; clear the notice when the connection is restored.
- Keep a failure discoverable while it still needs attention, with persistence
  suited to its origin and severity. Make important status changes available to
  assistive technology without stealing focus or announcing every refresh.

## Content that does not fit

- Test missing, short, long, and unbroken user-provided content. Use explicit,
  meaningful fallbacks rather than exposing internal values such as `undefined`
  or `NaN`. Do not replace meaningful zeroes with an empty state.
- Let long identifiers wrap or truncate without displacing other controls.
  In a flex layout, a shrinking child may need `min-width: 0`. If content is
  truncated, provide a keyboard- and touch-accessible way to read the full value;
  a hover-only tooltip or `title` alone is not sufficient.
- Prefer exact numbers when precision matters. A compact value can be useful
  in a constrained summary or chart, but make the exact value available without
  requiring hover and never silently lose precision in editable or exported data.

## Do / Don't

| Do | Don't |
|----|-------|
| Distinguish pending, empty, failed and partial results | Show a failed request as an empty list |
| Keep safe, last-known data visible with its freshness | Present stale data as live |
| Show measured progress or an honest waiting state | Invent a percentage for an unknown duration |
| Preserve input and offer a practical recovery | Clear the user's work when a request fails |
| Make truncated values available without hover | Hide the only full value in a tooltip |

## Audit

Exercise the rendered interface with a delayed response, a successful empty
response, an error, a partial failure, an offline transition, and a refresh.
Include zero versus missing values, one item, many items, and a long unbroken
name. Verify focus, input preservation, recovery, accessible status announcements,
and which actions remain safe while data is stale.

## Sources

- [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines):
  scoped feedback, loading labels, optimistic updates, and resilient content.
- [Nielsen Norman Group: response times](https://www.nngroup.com/articles/response-times-3-important-limits/):
  approximate response-time thresholds and progress feedback.
- [Shopify: empty state](https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/empty-state):
  distinct first-use and filtered-empty states.
- [WCAG 2.2: status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html):
  programmatically available status messages without a change of focus.
