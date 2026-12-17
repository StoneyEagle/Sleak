# Feedback, notifications and live data

Tell people what happened, where it matters, without interrupting them for
everything. For the mechanics of loading, failure and stale snapshots, see
[data-states.md](data-states.md).

## Feedback and recovery

- Acknowledge actions promptly, near the affected control or object. Use
  proportional feedback: a visible state change for a small action and useful
  progress for a longer task. Describe consequential changes initiated elsewhere.
- Distinguish field validation, local status and system notifications. Choose
  inline messages, banners or dialogs by impact, persistence and whether an
  immediate decision is needed. Avoid multiple competing interruptions.
- Make relevant status messages available to assistive technology without
  unnecessarily moving focus. Reserve assertive alerts for urgent information;
  routine saves and frequent data updates should not repeatedly interrupt.
- Use transient messages for information users can safely miss. Do not put
  the only way to recover or undo behind a disappearing toast. If a timed
  message has an action, consider focus, pointer, assistive technology and
  the applicable timing requirements.
- Offer a reliable undo when appropriate, or a specific confirmation for a
  consequential action. Name the item, target and outcome; use action-named
  buttons. For legal, financial and user-data submissions, check the exact
  scope and alternatives in WCAG 2.2 SC 3.3.4.
- Show save status without a toast for every autosave. Make the distinction
  between a saved draft and a published change clear. Give longer flows a clear
  completion state and a way to leave safely.

## Live and collaborative data

- Make freshness, connection and paused state clear when they affect decisions.
  Pace updates for the task; where applicable, let users pause, stop, hide or
  control the frequency of automatically updating content.
- Do not move an item while someone is reading, focusing or about to activate
  it. Queue or signal incoming changes and give users control over when to
  incorporate them.
- Explain important alerts and identify whether action is needed; do not rely
  on color. Group lower-priority changes so meaningful ones remain noticeable.
- For concurrent edits, prevent silent lost updates with an appropriate
  version or conflict mechanism. On conflict, preserve the user's work,
  explain what changed and offer a deliberate recovery path.
- Show collaborator presence only when useful and permitted. Presence does not
  replace conflict detection, access control or privacy safeguards.

## Notification restraint

Send notifications for events people need, at a truthful level of urgency.
Let users control relevant types, channels and frequency. Batch low-priority
events where appropriate, and require an appropriate opt-in for promotional
messages. Do not disguise promotion as urgent system feedback.

## Do / Don't

| Do | Don't |
|----|-------|
| Acknowledge actions near the affected object | Interrupt every routine change with a modal |
| Keep recovery and undo available long enough to use | Put the only undo action in a disappearing toast |
| Show connection or freshness when it affects decisions | Present a disconnected feed as live |
| Preserve edits and explain concurrent conflicts | Silently overwrite another person's work |
| Let people control notification types and frequency | Disguise promotional messages as urgent alerts |

## Audit

Trigger a slow action, a save failure, a partial failure and an important external
change. Check visual feedback and screen-reader announcements. Test undo or
confirmation, timed messages, a disconnected live feed and paused updates.
Edit the same record in two sessions and verify that neither person's work is
silently lost.

## Sources

- [WCAG 2.2: status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html),
  [pause, stop, hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
  and [error prevention](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html).
- [Nielsen Norman Group: confirmation dialogs](https://www.nngroup.com/articles/confirmation-dialog/).
- [RFC 9110: If-Match](https://www.rfc-editor.org/rfc/rfc9110.html#name-if-match)
  describes one HTTP mechanism for conditional updates.
