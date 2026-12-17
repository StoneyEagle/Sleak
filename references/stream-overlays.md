# Live stream overlays

An overlay competes with moving video and may be seen briefly on a small
screen. Keep it legible without obscuring the stream.

- Place essential text and graphics inside a safe area appropriate to the
  target platform and delivery format. Test for cropping on actual players;
  do not assume one percentage applies to every distribution path.
- For 16:9 television production, EBU R 95 version 1.1 specifies margins of
  5% for graphics and 3.5% for action on each edge. Its format-specific pixel
  and line definitions are more definitive than the percentages. Treat these
  as television guidance, not a universal rule for online players.
- Use few words and sufficient size. Test a representative scene at the small
  playback sizes viewers use, including a downscaled, compressed version.
- Check text against bright, dark and changing backgrounds. Use a backing
  plate, scrim or outline when needed; verify the rendered result rather than
  a single favorable frame.
- Avoid flashing in alerts. When assessing WCAG 2.2 SC 2.3.1, apply its
  one-second measurement and general and red-flash thresholds accurately; the
  standard has an alternative to the three-flashes limit.
- Give streamers control of alert and text-to-speech volume, including a way
  to mute. Test alerts alongside the streamer's voice and other audio.

## Do / Don't

| Do | Don't |
|----|-------|
| Test safe areas on the target players and delivery formats | Apply television margins to every online player as a universal rule |
| Check short, readable text against changing footage | Verify contrast against one favorable frame only |
| Avoid flashing effects and check the actual WCAG threshold | Equate a stricter no-flash preference with the full standard |
| Let streamers adjust or mute alerts and text-to-speech | Let alerts overwhelm the streamer's voice |

## Audit

Preview scenes with contrasting and moving backgrounds on target players and
small screens. Check cropped edges, alert legibility, flash safety and audio
mixing. Verify platform-specific safe-area requirements before release.

## Sources

- [EBU R 95 v1.1: safe areas for 16:9 television production](https://tech.ebu.ch/docs/r/r095.pdf), pages 3-4.
- [WCAG 2.2: contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- [WCAG 2.2: three flashes or below threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html).
