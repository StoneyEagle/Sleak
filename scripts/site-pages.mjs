const core = [
  {
    route: "concentric-radius",
    source: "concentric-radius.md",
    title: "Concentric radius",
    description:
      "Keep nested corners on one curve axis and align text to the corner.",
    demos: [
      { id: "demo-concentric-radius", heading: "Which variable drives?" },
      {
        id: "demo-concentric-radius-text",
        heading: "Optional optical alignment for text",
      },
    ],
  },
  {
    route: "section-eyebrows",
    source: "section-eyebrows.md",
    title: "Section eyebrows",
    description:
      "Use section kickers sparingly and let headings carry the hierarchy.",
    demos: [
      { id: "demo-section-eyebrows-hero", heading: "4. Hero: almost never" },
      {
        id: "demo-section-eyebrows",
        heading: "5. When an eyebrow is justified",
      },
    ],
  },
  {
    route: "intentional-accent",
    source: "color.md",
    title: "Intentional accent",
    description: "Reserve full accent for the most important task in a view.",
    section: {
      start: "Intentional accent use (core rule)",
      end: "Accent-hue blacks (core rule)",
    },
    demos: [
      {
        id: "demo-intentional-accent",
        heading: "Limit or remove (decoration)",
      },
      { id: "demo-intentional-accent-tints", heading: "Opacity variations" },
    ],
  },
  {
    route: "accent-hue-blacks",
    source: "color.md",
    title: "Accent-hue blacks",
    description: "Align tinted dark neutrals with the interface accent hue.",
    section: { start: "Accent-hue blacks (core rule)" },
    demos: [
      { id: "demo-accent-hue-blacks", heading: "Examples" },
      { id: "demo-accent-hue-blacks-pair", heading: "Examples" },
    ],
  },
  {
    route: "contrast",
    source: "contrast.md",
    title: "Contrast",
    description:
      "Check WCAG conformance and perceptual contrast on rendered output.",
    demos: [
      {
        id: "demo-contrast-render",
        heading: "Check the rendered context, not just tokens (mandatory)",
      },
      {
        id: "demo-contrast-dual",
        heading: "The rule",
        section: "Check the rendered context, not just tokens (mandatory)",
      },
      {
        id: "demo-contrast",
        heading: "Mathematical thresholds (WCAG 2.2, AA)",
      },
    ],
  },
  {
    route: "typography",
    source: "typography.md",
    title: "Typography",
    description:
      "Set readable line lengths, responsive type sizes, and aligned numbers.",
    demos: [
      { id: "demo-typography", heading: "Measure in practice" },
      {
        id: "demo-typography-center",
        heading: "Rules",
        section: "Center-aligned text",
      },
      {
        id: "demo-typography-distance",
        heading: "Viewing distance (rule of thumb)",
      },
      { id: "demo-typography-scale", heading: "Type scale ratios" },
      {
        id: "demo-typography-numbers",
        heading: "Align comparable numbers by place value",
      },
    ],
  },
  {
    route: "layout-spacing",
    source: "layout-spacing.md",
    title: "Layout & spacing",
    description:
      "Use spacing, grouping, and stable rails instead of template dividers.",
    demos: [
      { id: "demo-layout-spacing", heading: "Alternatives" },
      { id: "demo-layout-spacing-scale", heading: "Spacing scale: base-4" },
      { id: "demo-layout-spacing-group", heading: "Grouping related elements" },
      {
        id: "demo-layout-spacing-rails",
        heading: "Keep repeated content on stable rails",
      },
    ],
  },
  {
    route: "components",
    source: "components.md",
    title: "Cards & buttons",
    description:
      "Make components behave predictably and size controls with intent.",
    demos: [
      {
        id: "demo-components-cards",
        heading: "Rule",
        section: "Clickable cards (content behavior)",
      },
      {
        id: "demo-components-weights",
        heading: "Three weights, hierarchy not by colour alone",
      },
      { id: "demo-components-button", heading: "Horizontal padding is uneven" },
    ],
  },
  {
    route: "motion",
    source: "motion.md",
    title: "Motion budget",
    description:
      "Use purposeful, restrained motion and respect user preferences.",
    demos: [
      {
        id: "demo-motion-frequency",
        heading: "Step 1, Should this animate at all?",
      },
      {
        id: "demo-motion",
        heading: "Duration",
        section: "Step 4, Easing and duration",
      },
      { id: "demo-motion-props", heading: "Step 5, Properties and tools" },
    ],
  },
  {
    route: "content-copy",
    source: "content-copy.md",
    title: "Content & copy",
    description:
      "Write specific, action-first product copy without losing meaning.",
    demos: [
      { id: "demo-content-copy", heading: "1. Lead with the action" },
      { id: "demo-content-copy-error", heading: "6. Matter-of-fact errors" },
      { id: "demo-content-copy-specific", heading: "7. Specific beats vague" },
      { id: "demo-content-copy-list", heading: "8. Cap visible lists at five" },
      { id: "demo-content-copy-format", heading: "Mechanics" },
    ],
  },
  {
    route: "accessibility",
    source: "accessibility.md",
    title: "Accessibility",
    description:
      "Make names, focus, keyboard use, targets, and structure work for people.",
    demos: [
      {
        id: "demo-accessibility-keyboard",
        heading: "3. Full keyboard operability",
      },
      {
        id: "demo-accessibility",
        heading: "4. Size targets for the input method",
      },
      {
        id: "demo-accessibility-color",
        heading: "5. Never encode meaning by color alone",
      },
    ],
  },
  {
    route: "ux",
    source: "ux.md",
    title: "UX & states",
    description:
      "Design each state, preserve work, and make interaction recoverable.",
    demos: [
      {
        id: "demo-ux",
        heading: "1. Design every state, not just the full one",
      },
      {
        id: "demo-ux-destructive",
        heading: "2. Confirm destructive and irreversible actions",
      },
      { id: "demo-ux-deadzone", heading: "4. Kill dead zones on controls" },
      { id: "demo-ux-form", heading: "5. Form field mechanics" },
    ],
  },
  {
    route: "design-systems",
    source: "design-systems.md",
    title: "Design system foundations",
    description:
      "Keep tokens, components, accessibility, and elevation consistent.",
    demos: [
      {
        id: "demo-design-systems",
        heading: "Design tokens are the single source of truth",
      },
      {
        id: "demo-design-systems-atomic",
        heading: "Compose by layers (atomic)",
      },
      {
        id: "demo-design-systems-elevation",
        heading: "Elevation is a standardized scale",
      },
    ],
  },
  {
    route: "principles",
    source: "principles.md",
    title: "Principles",
    description:
      "Research, frame, prototype, and test before polishing the interface.",
    demos: [
      { id: "demo-principles-flow", heading: "Diverge before you converge" },
      { id: "demo-principles", heading: "Prototype to learn" },
      {
        id: "demo-principles-share",
        heading: "Show early, build a feedback culture",
      },
    ],
  },
];

const topics = [
  [
    "ai-features",
    "ai-features.md",
    "AI-assisted features",
    "Make capability, uncertainty, control, and recovery clear.",
  ],
  [
    "cognition",
    "cognition.md",
    "Cognition and interaction",
    "Use cognitive principles as research lenses, not numeric laws.",
  ],
  [
    "controls",
    "controls.md",
    "Control behavior",
    "Use semantic actions, reliable states, dialogs, and clipboard feedback.",
  ],
  [
    "data-states",
    "data-states.md",
    "Data states",
    "Handle loading, empty, failed, stale, and overflowing data honestly.",
  ],
  [
    "data-visualization",
    "data-visualization.md",
    "Data visualization",
    "Choose charts for the question, precision, and audience.",
  ],
  [
    "feedback-live",
    "feedback-live.md",
    "Feedback and live data",
    "Give useful feedback without interrupting or losing work.",
  ],
  [
    "forms",
    "forms.md",
    "Forms and input",
    "Label, validate, and recover while protecting entered work.",
  ],
  [
    "inclusion-i18n",
    "inclusion-i18n.md",
    "Inclusion and internationalization",
    "Support different abilities, languages, scripts, and locales.",
  ],
  [
    "navigation",
    "navigation.md",
    "Navigation and wayfinding",
    "Make location, destinations, and return paths clear.",
  ],
  [
    "onboarding-settings",
    "onboarding-settings.md",
    "Onboarding and settings",
    "Help new users start and experienced users stay efficient.",
  ],
  [
    "performance",
    "performance.md",
    "Performance as UX",
    "Measure real responsiveness, stability, and recovery.",
  ],
  [
    "responsive-touch",
    "responsive-touch.md",
    "Responsive, touch, and platform",
    "Adapt to available space and input methods.",
  ],
  [
    "search-tables",
    "search-tables.md",
    "Search, filters, and tables",
    "Keep result scope, selection, and navigation understandable.",
  ],
  [
    "sound-haptics",
    "sound-haptics.md",
    "Sound and haptics",
    "Keep sensory feedback optional and never the only channel.",
  ],
  [
    "stream-overlays",
    "stream-overlays.md",
    "Live stream overlays",
    "Keep alerts legible, safe, and balanced with the stream.",
  ],
  [
    "trust",
    "trust.md",
    "Trust and user control",
    "Make costs, consent, privacy, and leaving understandable.",
  ],
].map(([route, source, title, description]) => ({
  route,
  source,
  title,
  description,
  group: "topics",
  demos: [],
}));

export const pages = [
  ...core.map((page) => ({ group: "rules", ...page })),
  ...topics.map((page) =>
    page.route === "forms"
      ? {
          ...page,
          callouts: [
            {
              heading: "Validate and recover",
              contains:
                "The product's validation timing should be consistent and tested with its users.",
            },
          ],
        }
      : page,
  ),
];

export const sitePages = pages;
export const rules = sitePages.filter((page) => page.group === "rules");
export const topicPages = sitePages.filter((page) => page.group === "topics");

export function getPageForSource(source, fragment = "") {
  const matching = sitePages.filter((page) => page.source === source);
  if (matching.length <= 1) return matching[0];
  if (source === "color.md") {
    if (fragment.startsWith("intentional-accent")) {
      return matching.find((page) => page.route === "intentional-accent");
    }
    return matching.find((page) => page.route === "accent-hue-blacks");
  }
  return matching[0];
}
