## External craft skills

Loadable skill repos that Sleak's rules build on. Load them for
implementation depth: Sleak owns *when not to* and *avoiding repetition*; they own *how to build*.

- **Emil Kowalski, motion skills** ([emilkowalski/skills](https://github.com/emilkowalski/skills))
 `animate`, `review-animations`, `emil-design-eng`: build sequence, strict animation review,
  easing tables. Feeds [`motion.md`](motion.md).
- **Jakub Krehel, interface skills** ([jakubkrehel/skills](https://github.com/jakubkrehel/skills),
  [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)),
  `better-ui`, `better-accessibility`: motion restraint, press-scale, enter/exit recipes, combined
  polish review. Feeds [`motion.md`](motion.md).
- **i-have-adhd** ([ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)) and **caveman**
  ([JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)), action-first with no buried
  answers; drop filler, keep substance. Feed the anti-fluff logic in
  [`content-copy.md`](content-copy.md).
- **unslop** (`cursor/plugins`, `pstack/skills/unslop`), catalogue of AI-tell prose patterns
  (puffery, fancy synonyms for "is," forced triads, chatbot tics) and how to add voice back.
  Adapted for docs/landing/marketing prose in [`content-copy.md`](content-copy.md#cut-ai-tell-prose-docs-landing-pages-marketing).
- **technical-writing** (`cursor/plugins`, `pstack/skills/technical-writing`), a layered writing
  standard (Diátaxis document modes, Google developer style, STE instruction rules, Global
  English sentence clarity). Adapted for maintaining Sleak's own docs in
  [`writing-docs.md`](writing-docs.md).
- **grilling** (`mattpocock/skills`, `skills/productivity/grilling`), round-based interview
  mechanic that maps a decision into a tree and works its frontier one round at a time. Adapted
  as the brief step in [`principles.md`](principles.md#grill-the-brief-before-you-design).

## Research sources and standards

The focused references identify the primary sources used for their guidance. Consult the source
and its scope before treating a design preference as a standard:

- **W3C WCAG 2.2 and ARIA Authoring Practices**: [accessibility](accessibility.md),
  [contrast](contrast.md), [controls](controls.md), [forms](forms.md), and
  [responsive interaction](responsive-touch.md).
- **GOV.UK Design System**: [forms](forms.md) and [search and tables](search-tables.md).
- **Nielsen Norman Group**: [data states](data-states.md), [feedback](feedback-live.md),
  [search and tables](search-tables.md), and [trust](trust.md).
- **Microsoft Research**: [AI-assisted features](ai-features.md).
- **EBU R 95**: [16:9 television safe areas](stream-overlays.md); do not assume the
  same margins apply to every online player.
- **web.dev**: [performance](performance.md).
