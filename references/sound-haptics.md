# Sound and haptics

Sound and touch can reinforce feedback, but must not be its only usable
channel. Respect platform and user preferences.

## Sound

- Prefer audio started intentionally by the user. For web audio that starts
  automatically and plays for more than three seconds, WCAG 2.2 SC 1.4.2
  requires a mechanism to pause or stop it, or to control its volume
  independently of system volume.
- Make meaningful events perceivable without sound. Give people appropriate
  control over optional sounds and volume, and use sound consistently so that
  its cause is understandable.

## Haptics

- Use documented platform patterns for their intended meanings. Keep the
  relationship between an event and its haptic consistent; coordinate
  intensity with the accompanying feedback.
- Use haptics sparingly, especially for frequent interactions. Let people turn
  them off and keep the task usable on devices that lack them.

## Do / Don't

| Do | Don't |
|----|-------|
| Make meaningful events perceivable without sound | Use an audio cue as the only feedback |
| Give people control over optional sound and haptics | Assume everyone wants or can perceive them |
| Use consistent platform haptic meanings sparingly | Vibrate on every frequent interaction |
| Apply WCAG's audio-control condition and exceptions accurately | Describe every autoplaying sound as a WCAG failure |

## Audit

Try the core flow with sound muted and haptics disabled. For autoplaying web
audio, check the exact WCAG condition and that the control can be found and
used without relying on hearing. Test repeated interactions for intrusive
feedback.

## Sources

- [WCAG 2.2: audio control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html).
- [Apple: playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics).
