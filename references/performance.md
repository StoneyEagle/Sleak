# Performance as user experience

Measure the user's experience on representative devices and networks, not
only a fast development machine. Give immediate feedback separately from the
time needed to finish an operation.

## Responsiveness and stability

- Keep direct manipulation responsive. Profile interactions and animation
  frames; reduce expensive work, break up long main-thread tasks and yield
  where supported. Prioritize visible feedback over noncritical work.
- Reserve space for late-loading media and embeds. Avoid unexpected layout
  shifts, especially when they can move a control under the pointer. Account
  for web-font fallback and swapping; verify under a throttled connection.
- For web pages, assess Core Web Vitals with field data at the 75th percentile,
  segmented by mobile and desktop. Google's current good thresholds are LCP
  at most 2.5 seconds, INP at most 200 milliseconds and CLS at most 0.1.
  These are performance targets, not accessibility conformance requirements.
- Measure write latency as well as read latency. For slow operations, provide
  honest progress, prevent accidental duplicate submissions and preserve
  recovery. Do not claim a save succeeded before it has succeeded.

## Loading and navigation

- Identify the actual likely LCP element. Avoid lazy-loading an LCP image;
  prioritize critical resources only when measurements support it.
- Test browser back and forward navigation, including cache eligibility where
  applicable. Preserve user context and avoid unnecessary repeat loads.
- Test important tasks on weaker networks and devices. For offline support,
  choose storage and cache strategies that fit the data, security, quota and
  freshness requirements; do not cache sensitive data indiscriminately.
- Prefetch or prerender only when likely benefit outweighs bandwidth, privacy,
  server load and freshness costs. Never trigger a mutation merely by prefetching.

## Do / Don't

| Do | Don't |
|----|-------|
| Measure real interactions on representative devices and networks | Judge performance only on a development machine |
| Reserve space for late media and font changes | Let late content shift a control under the pointer |
| Confirm writes after the server confirms them | Claim an irreversible save succeeded optimistically |
| Prioritize likely critical resources based on measurements | Lazy-load the likely LCP image by default |
| Weigh privacy, bandwidth and freshness before prefetching | Trigger a mutation by prefetching |

## Audit

Trace a representative interaction, a slow write, a throttled page load and
back navigation. Inspect field metrics where available; use lab traces to
diagnose rather than substitute for real-user experience.

## Sources

- [web.dev: Web Vitals](https://web.dev/articles/vitals).
- [web.dev: optimize long tasks](https://web.dev/articles/optimize-long-tasks).
- [web.dev: optimize LCP](https://web.dev/articles/optimize-lcp).
