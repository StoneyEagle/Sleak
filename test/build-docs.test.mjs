import assert from "node:assert/strict";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { buildSite, renderReference } from "../scripts/build-docs.mjs";

function fixtureRoot(context) {
  const root = mkdtempSync(join(tmpdir(), "sleak-docs-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "references"), { recursive: true });
  mkdirSync(join(root, "docs", "demos"), { recursive: true });
  return root;
}

function page(overrides = {}) {
  return {
    route: "components",
    source: "components.md",
    title: "Components",
    description: "A test reference.",
    group: "rules",
    ...overrides,
  };
}

test("demo range controls have associated visible labels", () => {
  const demoDir = new URL("../docs/demos/", import.meta.url);
  const demos = readdirSync(demoDir).filter((name) => name.endsWith(".html"));
  let rangeCount = 0;
  for (const name of demos) {
    const html = readFileSync(new URL(name, demoDir), "utf8");
    const labels = new Set(
      [...html.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g)].map(
        (match) => match[1],
      ),
    );
    for (const [tag] of html.matchAll(/<input\b[^>]*>/g)) {
      if (!/\btype="range"/.test(tag)) continue;
      const id = tag.match(/\bid="([^"]+)"/)?.[1];
      assert.ok(id && labels.has(id), `${name}: range ${id ?? "(no id)"}`);
      rangeCount++;
    }
  }
  assert.ok(rangeCount > 0, "expected to find demo range controls");
});

test("renderReference preserves exact whitespace in the canonical button padding diagram", () => {
  const source = readFileSync(
    new URL("../references/components.md", import.meta.url),
    "utf8",
  );
  const rendered = renderReference(source, { page: page() });
  const expectedDiagram = [
    "leading icon + text",
    "+------------------------+",
    "| p  []  Label        2p |",
    "+------------------------+",
    "",
    "text + trailing icon",
    "+------------------------+",
    "| 2p        Label  []  p |",
    "+------------------------+",
    "",
    "p  = vertical padding:",
    "     the icon's square on top,",
    "     bottom, and outer side",
    "2p = text-side padding:",
    "     twice the icon side",
    "",
  ].join("\n");

  assert.ok(
    rendered.html.includes(`<pre><code>${expectedDiagram}</code></pre>`),
  );
});

test("renderReference escapes raw HTML, wraps tables, assigns duplicate heading anchors, and rewrites links", () => {
  const source = `# Components

## Primary

<img src=x onerror=alert(1)>

| Name | Meaning |
| ---- | ------- |
| One | First |

[Same page](components.md#primary)
[Another guide](ux.md#1-design-every-state-not-just-the-full-one)
[Canonical source](sources.md)

## Repeat

## Repeat
`;
  const rendered = renderReference(source, { page: page() });

  assert.equal(rendered.titleId, "components");
  assert.match(rendered.html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(rendered.html, /<div class="table-wrap"><table>/);
  assert.match(rendered.html, /<th scope="col">Name<\/th>/);
  assert.match(rendered.html, /href="#primary"/);
  assert.match(
    rendered.html,
    /href="ux\.html#1-design-every-state-not-just-the-full-one"/,
  );
  assert.match(
    rendered.html,
    /href="https:\/\/github\.com\/aaoa-dev\/Sleak\/blob\/main\/references\/sources\.md"/,
  );
  assert.match(rendered.html, /id="repeat"/);
  assert.match(rendered.html, /id="repeat-1"/);
});

test("renderReference falls back only to existing unrendered Markdown sources", async (context) => {
  const root = fixtureRoot(context);
  writeFileSync(join(root, "references", "sources.md"), "# Source library\n");

  const rendered = renderReference(
    "# Guide\n\n[Source library](sources.md)\n",
    {
      page: page(),
      root,
    },
  );

  assert.match(
    rendered.html,
    /href="https:\/\/github\.com\/aaoa-dev\/Sleak\/blob\/main\/references\/sources\.md"/,
  );
  assert.throws(
    () =>
      renderReference("# Guide\n\n[Missing](missing.md)\n", {
        page: page(),
        root,
      }),
    /Missing relative Markdown target "references\/missing\.md"/,
  );
});

test("renderReference inserts the matching demo after its mapped section", () => {
  const source = `# Demo guide

## Demo section

The explanation stays before the demo.

## Following section

Following content.
`;
  const rendered = renderReference(source, {
    page: page({
      demos: [{ id: "demo-sample", heading: "Demo section" }],
    }),
    fragments: {
      "demo-sample":
        '<div class="demo" id="demo-sample"><button type="button">Try it</button></div><svg aria-hidden="true"><filter id="demo-filter"></filter></svg>',
    },
  });

  assert.ok(
    rendered.html.indexOf("The explanation stays before the demo.") <
      rendered.html.indexOf('id="demo-sample"'),
  );
  assert.ok(
    rendered.html.indexOf('id="demo-sample"') <
      rendered.html.indexOf("Following section"),
  );
  assert.match(rendered.html, /<filter id="demo-filter"><\/filter>/);
});

test("renderReference wraps the configured forms decision without losing its guidance", () => {
  const source = `# Forms

## Validate and recover

The product's validation timing should be consistent and tested with its
users. Sleak's current guidance favors submit-time errors.
`;
  const rendered = renderReference(source, {
    page: page({
      source: "forms.md",
      route: "forms",
      group: "topics",
      callouts: [
        {
          heading: "Validate and recover",
          contains:
            "The product's validation timing should be consistent and tested with its users.",
        },
      ],
    }),
  });

  assert.match(rendered.html, /<aside class="decision-note">/);
  assert.match(rendered.html, /Open product decision:/);
  assert.match(
    rendered.html,
    /Sleak's current guidance favors submit-time errors/,
  );
  assert.match(rendered.html, /<\/aside>/);
});

test("renderReference rejects unsafe links and absent demo sections or fragments", () => {
  assert.throws(
    () =>
      renderReference("# Guide\n\n[Escape](../../outside.md)\n", {
        page: page(),
      }),
    /Relative link escapes references\//,
  );
  assert.throws(
    () =>
      renderReference("# Guide\n\n## Available\n", {
        page: page({ demos: [{ id: "demo-missing", heading: "Absent" }] }),
        fragments: {},
      }),
    /Expected one demo section "Absent"/,
  );
  assert.throws(
    () =>
      renderReference("# Guide\n\n## Available\n", {
        page: page({ demos: [{ id: "demo-missing", heading: "Available" }] }),
        fragments: {},
      }),
    /Missing demo fragment "demo-missing"/,
  );
  assert.throws(
    () =>
      renderReference("# Guide\n\n## Available\n", {
        page: page({
          demos: [{ id: "demo-wrong-root", heading: "Available" }],
        }),
        fragments: {
          "demo-wrong-root":
            '<div id="demo-wrong-root">Not an interactive demo</div>',
        },
      }),
    /has no matching \.demo root element/,
  );
});

test("buildSite fails explicitly when a canonical source is missing", async (context) => {
  const root = fixtureRoot(context);
  await assert.rejects(
    buildSite({ root, pagesConfig: [page()] }),
    /Missing canonical source for components/,
  );
});

test("landing and generated guide pages opt out of Dark Reader", async (context) => {
  const root = fixtureRoot(context);
  writeFileSync(join(root, "references", "components.md"), "# Components\n");
  await buildSite({ root, pagesConfig: [page()] });

  const landing = readFileSync(
    new URL("../docs/index.html", import.meta.url),
    "utf8",
  );
  const guide = readFileSync(
    join(root, "docs", "rules", "components.html"),
    "utf8",
  );
  for (const html of [landing, guide]) {
    assert.match(
      html,
      /<head>[\s\S]*<meta name="darkreader-lock"\s*\/?>[\s\S]*<\/head>/,
    );
  }
});

test("landing and generated guides provide a keyboard skip link", async (context) => {
  const root = fixtureRoot(context);
  writeFileSync(join(root, "references", "components.md"), "# Components\n");
  await buildSite({ root, pagesConfig: [page()] });

  const landing = readFileSync(
    new URL("../docs/index.html", import.meta.url),
    "utf8",
  );
  const guide = readFileSync(
    join(root, "docs", "rules", "components.html"),
    "utf8",
  );
  for (const html of [landing, guide]) {
    assert.match(html, /<a class="skip-link" href="#top">Skip to content<\/a>/);
    assert.match(html, /<main id="top" tabindex="-1">/);
  }
});

test("buildSite writes repeatable output and check mode detects drift without writing", async (context) => {
  const root = fixtureRoot(context);
  const sourcePath = join(root, "references", "components.md");
  const outputPath = join(root, "docs", "rules", "components.html");
  writeFileSync(
    sourcePath,
    "# Components\n\n## Primary\n\nCanonical content.\n",
  );

  assert.deepEqual(await buildSite({ root, pagesConfig: [page()] }), {
    checked: 0,
    written: 1,
  });
  const firstOutput = readFileSync(outputPath, "utf8");
  assert.deepEqual(await buildSite({ root, pagesConfig: [page()] }), {
    checked: 0,
    written: 1,
  });
  assert.equal(readFileSync(outputPath, "utf8"), firstOutput);
  assert.deepEqual(
    await buildSite({ root, check: true, pagesConfig: [page()] }),
    { checked: 1, written: 0 },
  );

  writeFileSync(
    sourcePath,
    "# Components\n\n## Primary\n\nUpdated canonical content.\n",
  );
  await assert.rejects(
    buildSite({ root, check: true, pagesConfig: [page()] }),
    /Generated site drift detected:\n- components\.html is stale/,
  );
  assert.equal(readFileSync(outputPath, "utf8"), firstOutput);
  await buildSite({ root, pagesConfig: [page()] });
  assert.match(readFileSync(outputPath, "utf8"), /Updated canonical content/);
});

test("buildSite formats generated pages without changing preformatted code", async (context) => {
  const root = fixtureRoot(context);
  const sourcePath = join(root, "references", "components.md");
  const outputPath = join(root, "docs", "rules", "components.html");
  const codeBlock = ["+-----+", "| one |", "|  two |", "+-----+"].join("\n");
  writeFileSync(
    sourcePath,
    `# Components\n\n## Primary\n\n\`\`\`text\n${codeBlock}\n\`\`\`\n`,
  );

  await buildSite({ root, pagesConfig: [page()] });

  const generated = readFileSync(outputPath, "utf8");
  assert.match(generated, /<header>\n\s+<div class="wrap nav">/);
  assert.ok(generated.includes(codeBlock));
});

test("buildSite check mode accepts CRLF output but still detects content drift", async (context) => {
  const root = fixtureRoot(context);
  const sourcePath = join(root, "references", "components.md");
  const outputPath = join(root, "docs", "rules", "components.html");
  writeFileSync(
    sourcePath,
    "# Components\n\n## Primary\n\nCanonical content.\n",
  );
  await buildSite({ root, pagesConfig: [page()] });

  const lfOutput = readFileSync(outputPath, "utf8");
  const crlfOutput = lfOutput.replace(/\n/g, "\r\n");
  writeFileSync(outputPath, crlfOutput);

  assert.deepEqual(
    await buildSite({ root, check: true, pagesConfig: [page()] }),
    {
      checked: 1,
      written: 0,
    },
  );
  assert.equal(readFileSync(outputPath, "utf8"), crlfOutput);

  const staleCrlfOutput = crlfOutput.replace(
    "Canonical content.",
    "Changed content.",
  );
  writeFileSync(outputPath, staleCrlfOutput);
  await assert.rejects(
    buildSite({ root, check: true, pagesConfig: [page()] }),
    /Generated site drift detected:\n- components\.html is stale/,
  );
  assert.equal(readFileSync(outputPath, "utf8"), staleCrlfOutput);
});
