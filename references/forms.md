# Forms and input

Make the next answer clear, preserve the user's work, and make errors easy to
recover from. Use the existing design system and the platform's native controls
before inventing custom input behavior.

## Ask and arrange

- Ask only for information the task needs. Give optional questions a reason to
  exist; disclose rare details without hiding information needed to decide.
- Group related questions and use a clear reading order. Prefer a single column
  for ordinary forms; place a label next to its own control, not the next one.
- Give each input a persistent, programmatically associated label. A placeholder
  is an example, not the label. Explain constraints and formats before entry.
- Follow Sleak's existing default of marking optional fields, and apply the
  product's established required-field convention consistently. If a symbol
  means required, explain it and expose required status to assistive technology.
- Use a single full-name field when the task does not need separate parts.
  Support names with different scripts, punctuation, ordering, and one name;
  do not infer a family name or silently change its case.
- Choose appropriate input types, keyboards, and autocomplete tokens. Use
  widths that suggest an answer without clipping realistic input. Keep controls
  recognizable and their boundaries perceptible.
- Reuse information already provided in the same process, subject to security,
  validity and essential-use exceptions. Keep personal information protected.
  Avoid forcing account creation when a safe guest path serves the task.

## Input and submission

- Support paste, autofill, and password managers. Do not silently discard or
  truncate input. State limits before a user reaches them and explain rejected
  content in a way that permits correction.
- Use semantic forms and predictable keyboard behavior. Enter submits where
  appropriate; Enter in a multiline field inserts a line. If a shortcut such
  as Ctrl/Cmd+Enter submits, make it discoverable and avoid conflicts.
- On submit, keep the button label and layout stable, communicate pending work,
  prevent duplicate submissions and preserve focus. Keep independent actions
  available when safe.
- Do not discard unsaved work on navigation without a warning or a reliable
  draft. For long forms, consider restoring drafts after interruption; account
  for shared devices, consent, data retention and sensitive fields.
- Changing an input should not unexpectedly navigate, submit or move focus.
  When a change of context is necessary, explain it before the user acts.

## Validate and recover

- Retain submit-time validation and validate on the server even when the client
  provides early feedback. Avoid treating an incomplete answer as an error while
  the user is still composing it.
- The product's validation timing should be consistent and tested with its
  users. Sleak's current guidance favors submit-time errors; exceptions such as
  character limits can be useful while typing. The blur-versus-submit default
  remains a decision for the product, not an assumed universal rule.
- When a reported problem is corrected, update its status promptly. Recheck
  dependent values, such as a date range, without leaving a stale mismatch error.
  Reserve success indicators for cases where they add meaningful reassurance.
- Preserve all entered values when a save fails. Give a clear error near the
  affected field, with a matching summary and links when a summary helps.
  Manage focus so keyboard and screen-reader users find the problem. Pair color
  with text; do not make a tooltip the only place an error can be found.
- Explain the problem and a practical correction. If a constraint is uncertain,
  provide a safe alternative or review path rather than trapping the user.
  Treat eligibility, permission and service failures as distinct from fixable
  field errors. Accept equivalent unambiguous formats where possible.
- Prevent predictable mistakes with appropriate constraints, suggestions and
  defaults, without silently changing the user's meaning. Warn about a likely
  mistake before an expensive submission when the signal is reliable, and
  let the user make the final decision.

## Longer journeys

- Split a form into steps when it makes the task easier, not merely to reduce
  visible field count. Keep information used together close, preserve Back
  behavior and avoid forcing repeated work. If a total can change, do not claim
  a fixed number of steps.
- For consequential submissions, consider a review step with clear ways to edit
  an answer and return to review. Where work spans sessions, a task list and
  resumable progress may help.
- A confirmation should state what happened and what comes next. Include a
  reference, expected timing, support contact or a way to retain the result
  when these are relevant and actually available.

## Dates, passwords and uploads

- For a date the user already knows, support direct entry with clear,
  locale-appropriate instructions. Calendar pickers can help when choosing
  nearby dates or weekdays; do not make a pointer gesture the only input path.
  Validate the whole date and explain the most useful correction first.
- Let users paste credentials. Use the appropriate current or new password
  autocomplete purpose and offer a way to reveal a masked password. Do not
  silently truncate it. Support pasting complete one-time codes, even when
  their entry is visually split across fields. Consider passkeys or magic links
  as alternatives, with a secure recovery path. Accessible authentication
  requires careful attention to all steps and the alternatives and exceptions
  in WCAG 2.2 SC 3.3.8; an accessible alternative or assistance mechanism may
  satisfy the criterion when a cognitive function test is used, including in
  an authentication CAPTCHA.
- Ask for files only when needed. State accepted formats, size and count limits
  before selection. Provide a keyboard-accessible file chooser even when drag
  and drop is offered. Allow safe reuse within the journey where appropriate.
  Explain the actual upload failure, such as an unsupported type or size limit,
  and give a recovery action.

## Do / Don't

| Do | Don't |
|----|-------|
| Associate a persistent label and explain constraints before entry | Use placeholder text as the only label |
| Allow paste, autofill and realistic names | Silently truncate or alter a person's input |
| Explain errors and preserve entered values after failure | Clear the form or rely on color alone |
| Choose validation timing based on the task and user research | Interrupt someone for an answer they are still composing |
| Make file limits clear and provide a keyboard-accessible chooser | Make drag and drop the only upload path |

## Audit

Complete the form using keyboard and assistive technology. Try a one-part name,
long and non-Latin input, paste and autofill, a malformed date, and an upload
that violates a stated limit. Submit invalid data, correct it, simulate a server
failure, navigate away with unsaved edits, and return. Confirm that labels,
status, focus, recovery and retained values match what the user actually did.

## Sources

- [GOV.UK: validation](https://design-system.service.gov.uk/patterns/validation/)
  and [date input](https://design-system.service.gov.uk/components/date-input/).
- [GOV.UK: file upload](https://design-system.service.gov.uk/components/file-upload/).
- [W3C: personal names](https://www.w3.org/International/questions/qa-personal-names).
- [Nielsen Norman Group: preventing slips](https://www.nngroup.com/articles/slips/).
- [WCAG 2.2: redundant entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html),
  [accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html),
  and [on input](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html).
