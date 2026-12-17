# Sleak

Design decision guide for interfaces that feel intentional, concentric radius, accent restraint, motion budget, and the other details that separate craft from template UI.

**[View the site →](https://aaoa-dev.github.io/Sleak/)**

[![Install Sleak with skills.sh](https://skills.sh/b/aaoa-dev/Sleak)](https://skills.sh/aaoa-dev/Sleak)

For **designers** who want a checklist while reviewing. For **engineers** implementing screens. For **agents** assisting either, load as an agent skill (Claude Code, Cursor, or any `AGENTS.md`-aware tool, see [Install](#install-agents)), or read the reference files directly.

## Structure

```
Sleak/
├── SKILL.md                 # Entry point, core principles + workflow
├── AGENTS.md                # Pointer for AGENTS.md-aware agents (Codex, Kimi, …)
├── checklist.md             # Pre-ship audit
├── references/
│   ├── accessibility.md      # names, focus, targets, non-colour cues
│   ├── color.md              # accent tiers, neutrals, dark mode
│   ├── components.md         # buttons, icons, clickable cards
│   ├── concentric-radius.md # parent − padding = child (core)
│   ├── content-copy.md      # action-first UI copy
│   ├── contrast.md          # WCAG (mathematical) + APCA (perceptual)
│   ├── design-systems.md    # tokens, lean sets, elevation
│   ├── data-states.md       # loading, empty, partial, offline, overflow
│   ├── forms.md             # validation, recovery, input, uploads
│   ├── search-tables.md     # search, filters, tables, selection
│   ├── navigation.md        # wayfinding, history, help, workspaces
│   ├── feedback-live.md     # notifications, live data, collaboration
│   ├── inclusion-i18n.md    # inclusive and localized interfaces
│   ├── responsive-touch.md  # devices, gestures, platform conventions
│   ├── trust.md             # honest choices, privacy, user control
│   ├── ai-features.md       # AI suggestions, uncertainty, control
│   ├── sound-haptics.md     # audio and tactile feedback
│   ├── stream-overlays.md    # live overlays and alerts
│   ├── performance.md        # responsiveness, stability, loading
│   ├── data-visualization.md # charts, dashboards, alternatives
│   ├── onboarding-settings.md # first use, settings, shortcuts
│   ├── cognition.md          # mental models and interaction choices
│   ├── controls.md           # controls, dialogs, clipboard behavior
│   ├── layout-spacing.md
│   ├── motion.md
│   ├── principles.md        # decide what to build, iterate
│   ├── section-eyebrows.md  # limit kickers / overlines (core)
│   ├── sources.md           # reference library & credits
│   ├── typography.md
│   ├── ux.md                # loading/empty/error states, forms
│   └── writing-docs.md      # how Sleak's own docs get written (not a product rule)
├── examples/
│   ├── before-after.md
│   ├── landing-before.html   # natural default build (no skill applied)
│   └── landing-after.html    # same content + layout, Sleak applied
├── docs/                     # Static site output (GitHub Pages)
│   ├── index.html            # Hand-authored landing page
│   ├── assets/               # Shared CSS/JS + interactive rule demos
│   ├── demos/                # Independent demo fragments
│   └── rules/                # Generated pages from references/*.md
├── scripts/
│   ├── build-docs.mjs        # Deterministic Markdown-to-site build
│   └── site-pages.mjs        # Stable routes and demo placement metadata
```

Browse the rules with a live, interactive demo on each: open `docs/index.html` in a browser (or the published GitHub Pages site). `references/*.md` are the canonical content source; `docs/rules/*.html` is generated static output and must not be edited by hand. `scripts/site-pages.mjs` maps canonical sources to stable public routes and places the independent fragments in `docs/demos/` at their related sections. The landing page remains hand-authored because its product framing and catalog copy are distinct from the reference prose.

Run `npm run build` after changing a reference or demo fragment. `npm run check:docs` verifies that the committed GitHub Pages output is current without writing files; CI runs it alongside the tests and skill validator. GitHub Pages serves the generated files in `docs/` from the default branch, so publish the output produced by the build command.

## Install (agents)

The `skills` CLI detects your coding agent and installs Sleak in the right location:

```sh
npx skills add aaoa-dev/Sleak
```

For a global Codex install without prompts:

```sh
npx skills add aaoa-dev/Sleak --skill sleak --agent codex --global --yes
```

Use `--agent claude-code`, `--agent cursor`, or another supported agent when you want to choose the target explicitly. Omit `--global` for a project-local install.

### npm convenience CLI

The repository also ships a scoped npm CLI. Run it directly with `npx`:

```sh
npx @aaoa/sleak install
npx @aaoa/sleak install --global --agent codex
```

The package still installs a `sleak` executable, and delegates to the maintained `skills` CLI, so agent detection, global/project scope, updates, and supported-agent paths stay consistent with skills.sh.

Maintainers: configure npm trusted publishing for `@aaoa/sleak`, repository `aaoa-dev/Sleak`, and `.github/workflows/publish.yml`; GitHub releases can then publish through short-lived OIDC credentials with provenance.

### Manual installation

Use one of the manual methods below when Node.js or `npx` is unavailable.

### Agents with a skills folder (Claude Code, Cursor, Copilot)

Symlink (or copy) this repo into the skills directory. **The installed folder must be named `sleak`** (lowercase, matching `name:` in `SKILL.md`) because these agents match skills by folder name.

```sh
# Run these from the Sleak clone for a personal install.
mkdir -p ~/.claude/skills ~/.cursor/skills ~/.copilot/skills
ln -s "$(pwd)" ~/.claude/skills/sleak
ln -s "$(pwd)" ~/.cursor/skills/sleak
ln -s "$(pwd)" ~/.copilot/skills/sleak

# For a project-local install, run this from the target project and use the
# absolute path to your Sleak clone.
mkdir -p .claude/skills .cursor/skills .github/skills
ln -s /absolute/path/to/Sleak .claude/skills/sleak
ln -s /absolute/path/to/Sleak .cursor/skills/sleak
ln -s /absolute/path/to/Sleak .github/skills/sleak
```

Use `cp -r "$(pwd)" <dest>/sleak` instead of `ln -s` if you prefer a copy over a symlink.
VS Code's Copilot harness supports `.github/skills/` for project skills and
`~/.copilot/skills/` for personal skills; see the
[agent skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference).

### Agents that use an instructions file

As an alternative where an agent supports instructions files, clone this repo somewhere stable,
then add a pointer line to that file so the agent reads the guide when it does UI work:

```md
For any UI / frontend / design work, read and follow the Sleak design guide
at <path-to>/sleak/SKILL.md and its references/.
```

Where the instructions file lives per agent:

| Agent            | Project file                     | Global file                          |
| ---------------- | -------------------------------- | ------------------------------------ |
| OpenAI Codex     | `AGENTS.md` (repo root)          | `~/.codex/AGENTS.md`                 |
| Kimi Code        | `AGENTS.md` (repo root)          | `~/.agents/AGENTS.md`, `~/.kimi-code/AGENTS.md` |
| Gemini CLI       | `GEMINI.md` (repo root)          | `~/.gemini/GEMINI.md`                |
| GitHub Copilot   | `.github/copilot-instructions.md`| —                                    |
| Any AGENTS.md-aware tool | `AGENTS.md` (repo root)   | `~/.agents/AGENTS.md`                |

`AGENTS.md` is a shared cross-tool standard, so a single repo-root `AGENTS.md` pointer covers Codex, Kimi, and most other agents that adopt it. Keep the pointer short, the agent reads `SKILL.md` on demand rather than inlining the whole guide.

Human readers can use the repo as-is, start at `SKILL.md` or jump to any `references/` file.

## Status

- **Concentric corner radius**, drafted (core; includes nested-container radius + text-baseline-concentric-to-corner)
- **Section eyebrows**, drafted (core)
- **Intentional accent use**, drafted (core, [color.md](references/color.md))
- **Accent-hue blacks**, drafted ([color.md](references/color.md))
- **Layout & spacing**, drafted; avoid full-bleed section dividers and keep repeated content on stable rails ([layout-spacing.md](references/layout-spacing.md))
- **Content & copy**, drafted ([i-have-adhd](https://github.com/ayghri/i-have-adhd) + [caveman](https://github.com/JuliusBrussee/caveman) patterns)
- **Motion**, drafted ([motion.md](references/motion.md); informed by [emilkowalski/skills](https://github.com/emilkowalski/skills), [jakubkrehel/skills](https://github.com/jakubkrehel/skills))
- **Clickable cards**, drafted ([components.md](references/components.md))
- **Buttons** (icon-in-a-square padding, uneven horizontal), drafted ([components.md](references/components.md))
- **Typography**, drafted; includes tabular figures and aligned numeric columns ([typography.md](references/typography.md))
- **Contrast**, drafted, dual-method WCAG + APCA ([contrast.md](references/contrast.md))
- **Accessibility**, drafted, names/focus/keyboard/targets/non-colour cues ([accessibility.md](references/accessibility.md))
- **UX & states**, drafted, loading/empty/error states, forms, control mechanics ([ux.md](references/ux.md))
- **Data states**, loading, empty, partial, offline and overflow ([data-states.md](references/data-states.md))
- **Forms**, input, validation and recovery ([forms.md](references/forms.md))
- **Search & tables**, filters, selection and results navigation ([search-tables.md](references/search-tables.md))
- **Navigation**, wayfinding, history and workspaces ([navigation.md](references/navigation.md))
- **Feedback & live data**, notifications and conflict recovery ([feedback-live.md](references/feedback-live.md))
- **Inclusion & localization**, language, direction and accessibility ([inclusion-i18n.md](references/inclusion-i18n.md))
- **Responsive & touch**, layouts, gestures and platform conventions ([responsive-touch.md](references/responsive-touch.md))
- **Trust**, honest choices and privacy ([trust.md](references/trust.md))
- **AI features**, suggestions, uncertainty and control ([ai-features.md](references/ai-features.md))
- **Sound & haptics**, accessible audio and tactile feedback ([sound-haptics.md](references/sound-haptics.md))
- **Stream overlays**, legibility and alerts ([stream-overlays.md](references/stream-overlays.md))
- **Performance**, responsiveness, stability and loading ([performance.md](references/performance.md))
- **Data visualization**, charts, dashboards and alternatives ([data-visualization.md](references/data-visualization.md))
- **Onboarding & settings**, first use, help and shortcuts ([onboarding-settings.md](references/onboarding-settings.md))
- **Cognition**, mental models and interaction choices ([cognition.md](references/cognition.md))
- **Control behavior**, buttons, dialogs, tabs and clipboard ([controls.md](references/controls.md))
- **Design system foundations**, drafted, tokens/lean sets/atomic composition/elevation ([design-systems.md](references/design-systems.md))
- **Principles** (process layer), how to decide what to build, research/framing/iteration/feedback ([principles.md](references/principles.md))
- **Writing Sleak's own docs** (meta, not a product rule), Diátaxis mode and sentence clarity for this repo's own material ([writing-docs.md](references/writing-docs.md))
- **Reference library & credits**, reference skills ([sources.md](references/sources.md))
- **Landing demo** (open in a browser), [landing-before.html](examples/landing-before.html) + [landing-after.html](examples/landing-after.html)
