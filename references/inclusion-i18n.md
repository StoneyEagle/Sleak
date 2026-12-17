# Inclusion and internationalization

Design for people whose language, abilities, device or circumstances differ
from the designer's. Test with people, not only automated tools.

## Include more people

- Ask who cannot complete the task and why. Include people using a keyboard,
  screen reader, magnification or voice input, and people with different levels
  of experience and language fluency in research where possible.
- Design for permanent, temporary and situational limitations. Provide a clear
  path for a first-time user and appropriate shortcuts for experienced users.
  Respect assistive technologies and user preferences; offer additional
  adjustments when they address a real need.

## Language and direction

- Let text reflow. Test translated and pseudo-localized content, including short
  labels that expand substantially, long words and scripts with taller glyphs.
  Fix layout constraints before abbreviating meaningful labels.
- Set document language and base direction in markup. Use logical start/end
  properties for layout and handle mixed-direction user content with the
  appropriate HTML direction and isolation mechanisms.
- Mirror directional interface symbols when their meaning depends on reading
  direction. Do not blindly mirror logos, media controls or other symbols
  whose meaning is not directional.
- Translate whole messages with placeholders rather than concatenating fragments.
  Use the locale's plural rules; categories differ across languages and a
  single English-style singular/plural switch is not sufficient.
- Format dates, times, numbers, currency and units for the user's locale.
  Avoid ambiguous numeric dates. Show the relevant time zone or offset when a
  precise scheduled or logged time could otherwise be misunderstood.
- Relative time can make recent activity easier to scan; offer the exact time
  in an accessible way, not only on hover. Use consistent time thresholds
  appropriate to the product. Express quotas and durations in units people
  can compare with their limits.

## Do / Don't

| Do | Don't |
|----|-------|
| Test long translations, zoom and different input methods | Assume every language fits an English layout |
| Use logical layout directions and isolate mixed-direction text | Hardcode left and right for every locale |
| Translate complete messages with locale-aware plural rules | Assemble translated sentences from English fragments |
| Make precise times and time zones available when relevant | Rely on ambiguous numeric dates or hover-only timestamps |

## Audit

Test a long translated label, a tall script, a right-to-left page containing
left-to-right names and numbers, and plural categories in multiple languages.
Compare date, currency and time-zone output across locales. Verify that zoom,
keyboard and assistive-technology users can still complete the core task.

## Sources

- [W3C: text size in translation](https://www.w3.org/International/articles/article-text-size)
  and [HTML direction](https://www.w3.org/International/questions/qa-html-dir).
- [Unicode CLDR plural rules](https://cldr.unicode.org/index/cldr-spec/plural-rules).
