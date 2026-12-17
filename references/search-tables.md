# Search, filters and tables

Help people find the right records, understand the scope of what they see,
and act without losing their place. Apply the relevant
[data states](data-states.md) to loading, empty and failed results.

## Search and filter

- Make important search easy to discover and consistent in placement. Give the
  field enough space for a typical query and a descriptive accessible label.
- Make the search scope clear. When a search is limited to a section, say so
  and offer a way to broaden it when a broader search exists.
- Keep suggestions concise and relevant. Use the platform's established
  autocomplete interaction, including keyboard navigation and a clear way to
  dismiss it; test the actual assistive-technology behavior.
- Name filter categories in the user's terms. Order their values logically and
  verify the available filters against real tasks. Make active filters visible
  and removable, including a way to clear several where appropriate.
- Filter and sort the intended result set, not just the visible page. When a
  changed filter makes the current page invalid, move to a valid page and make
  the new state clear. Preserve useful filter, sort and pagination state in
  navigation and shareable URLs where practical.
- Distinguish no matching results from a system with no records. Show the
  current query or filters and a way to change or clear them.

## Tables

- Use native table semantics for tabular data, including meaningful headers.
  Sortable headings should be keyboard-operable; expose the current column
  and direction with `aria-sort` and a visible non-color cue.
- Align numeric values consistently so place values can be compared; use
  tabular figures when the typeface supports them. State shared units in the
  heading and keep exact values accessible.
- On long or wide tables, consider retaining headers and the identifying column
  while scrolling. Make additional columns discoverable and ensure sticky
  regions do not obscure content or focus. Let users choose columns or density
  when the task benefits; remember their choices where appropriate.
- Keep table-wide actions distinct from row actions. Show frequent actions
  directly when space allows and use an accessible menu for the remainder.
  Do not hide a critical task behind hover or an arbitrary action-count rule.
- Profile large datasets before virtualizing or paging them. A virtualized view
  must still support keyboard navigation, focus, selection and assistive
  technology; do not assume faster rendering makes the interaction accessible.

## Selection and batches

- Show how many records are selected and what the next action will affect.
  State whether selecting all means the current page or every matching record.
  Reflect partial selection in the select-all control's mixed state.
- Keep individual and batch action scope unambiguous. Make destructive batch
  actions proportionate to their risk, and confirm or offer a reliable undo
  when appropriate. Keep failures and partial results discoverable.
- Use a consistent keyboard selection model appropriate to the actual widget.
  Native checkboxes, listboxes and grids have different expected interactions;
  consult the corresponding ARIA pattern instead of applying one shortcut set
  to all of them. Do not put interactive controls inside listbox options.

## Results navigation

- Choose pagination, Load more or infinite scroll for the task. Finding,
  comparing and returning to a specific result generally need stable landmarks;
  exploratory feeds may benefit from continuous loading.
- Expose the current page and useful result counts. Omit a pager that cannot
  navigate anywhere. Preserve the user's position and loaded context on Back
  where practical, and keep later content and the footer reachable.

## Do / Don't

| Do | Don't |
|----|-------|
| Show search scope and active, removable filters | Leave people guessing why a result is missing |
| Sort and filter the intended result set | Sort only the current page without saying so |
| Expose sortable headings and direction to keyboard and assistive technology | Make a visual arrow the only sort indication |
| State whether select-all covers the page or all matching records | Apply a bulk action to an ambiguous selection |
| Preserve results and position when returning from a detail | Force the user to reconstruct the search |

## Audit

Try a query with no results, apply and remove several filters from a later page,
sort by keyboard and check the accessibility tree, and navigate away and back.
On a narrow viewport, find the row and column headings while scrolling. Select
one, several and all matching records; verify the count and action scope.
Test a large realistic dataset with keyboard and assistive technology before
claiming a virtualized table is usable.

## Sources

- [WAI-ARIA sortable table example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)
  and [listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).
- [GOV.UK pagination](https://design-system.service.gov.uk/components/pagination/).
- Nielsen Norman Group on [mobile tables](https://www.nngroup.com/articles/mobile-tables/)
  and [infinite scrolling](https://www.nngroup.com/articles/infinite-scrolling-tips/).
