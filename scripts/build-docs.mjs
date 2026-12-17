import { mkdir, readFile, writeFile } from "node:fs/promises";
import { statSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import anchor from "markdown-it-anchor";
import { format } from "prettier";
import {
  getPageForSource,
  rules,
  sitePages,
  topicPages,
} from "./site-pages.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const docsRoot = resolve(projectRoot, "docs");
const githubReferenceRoot =
  "https://github.com/aaoa-dev/Sleak/blob/main/references/";
const localOrigin = "https://sleak.invalid";

export function slugifyHeading(value) {
  return String(value)
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

const markdown = new MarkdownIt({
  breaks: false,
  html: false,
  linkify: false,
  typographer: false,
  xhtmlOut: true,
}).use(anchor, {
  permalink: false,
  slugify: slugifyHeading,
});

markdown.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n';
markdown.renderer.rules.table_close = () => "</table></div>\n";
markdown.renderer.rules.th_open = (
  tokens,
  index,
  options,
  environment,
  renderer,
) => {
  tokens[index].attrSet("scope", "col");
  return renderer.renderToken(tokens, index, options);
};

function htmlToken(content) {
  return {
    attrs: null,
    block: true,
    children: null,
    content,
    hidden: false,
    info: "",
    level: 0,
    map: null,
    meta: null,
    markup: "",
    nesting: 0,
    tag: "",
    type: "html_block",
  };
}

function headingRecords(tokens) {
  const records = [];
  const stack = [];

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token.type !== "heading_open") continue;

    const level = Number(token.tag.slice(1));
    while (stack.length > 0 && stack.at(-1).level >= level) stack.pop();
    const text = tokens[index + 1]?.content?.trim() ?? "";
    const record = {
      index,
      level,
      path: [...stack.map((item) => item.text), text],
      text,
    };
    records.push(record);
    stack.push({ level, text });
  }

  return records;
}

function selectSection(tokens, section, source) {
  if (!section) return tokens;

  const headings = headingRecords(tokens);
  const starts = headings.filter((item) => item.text === section.start);
  if (starts.length !== 1) {
    throw new Error(
      `Expected one section "${section.start}" in references/${source}; found ${starts.length}.`,
    );
  }

  const start = starts[0];
  let endIndex = tokens.length;
  if (section.end) {
    const end = headings.find(
      (item) =>
        item.index > start.index &&
        item.level === start.level &&
        item.text === section.end,
    );
    if (!end) {
      throw new Error(
        `Missing end section "${section.end}" after "${section.start}" in references/${source}.`,
      );
    }
    endIndex = end.index;
  }

  return tokens.slice(start.index, endIndex);
}

function removeSourceTitle(tokens, page) {
  if (page.omitSourceTitle === false) return page.route;
  const firstHeading = tokens[0];
  if (firstHeading?.type !== "heading_open" || firstHeading.tag !== "h1")
    return page.route;
  const titleId = firstHeading.attrGet("id") || page.route;
  tokens.splice(0, 3);
  return titleId;
}

function sourceGithubLink(path, query, hash) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `${githubReferenceRoot}${encodedPath}${query}${hash}`;
}

function routeForFragment(source, fragment, currentPage) {
  const target = getPageForSource(source, fragment);
  if (!target) return null;
  if (target.route === currentPage.route) return "";
  return `${target.route}.html`;
}

function assertMarkdownTargetExists(root, targetSource, rawHref, page) {
  const referencesRoot = resolve(root, "references");
  const targetPath = resolve(referencesRoot, targetSource);
  const relativeTarget = relative(referencesRoot, targetPath);
  if (
    relativeTarget === ".." ||
    relativeTarget.startsWith(`..${sep}`) ||
    isAbsolute(relativeTarget)
  ) {
    throw new Error(
      `Relative link escapes references/: "${rawHref}" in references/${page.source}.`,
    );
  }

  try {
    if (!statSync(targetPath).isFile()) {
      throw new Error(
        `Relative Markdown target "references/${targetSource}" is not a file, linked from references/${page.source}.`,
      );
    }
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") {
      throw new Error(
        `Missing relative Markdown target "references/${targetSource}" linked from references/${page.source}.`,
      );
    }
    throw error;
  }
}

function resolveLink(rawHref, page, root) {
  const href = rawHref.trim();
  if (!href || href.includes("\\")) {
    throw new Error(`Unsafe link "${rawHref}" in references/${page.source}.`);
  }
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  if (href.startsWith("//") || /^[a-z][a-z\d+.-]*:/i.test(href)) {
    throw new Error(
      `Unsupported link scheme in "${rawHref}" in references/${page.source}.`,
    );
  }

  let url;
  try {
    url = new URL(href, `${localOrigin}/references/${page.source}`);
  } catch {
    throw new Error(`Invalid link "${rawHref}" in references/${page.source}.`);
  }
  if (url.origin !== localOrigin || !url.pathname.startsWith("/references/")) {
    throw new Error(
      `Relative link escapes references/: "${rawHref}" in references/${page.source}.`,
    );
  }

  const targetSource = decodeURIComponent(
    url.pathname.slice("/references/".length),
  );
  const fragment = decodeURIComponent(url.hash.slice(1));
  if (/\.md$/i.test(targetSource)) {
    assertMarkdownTargetExists(root, targetSource, rawHref, page);
    const route = routeForFragment(targetSource, fragment, page);
    if (route !== null) return `${route}${url.search}${url.hash}`;
    return sourceGithubLink(targetSource, url.search, url.hash);
  }

  if (!targetSource.includes("/") && targetSource) {
    return sourceGithubLink(targetSource, url.search, url.hash);
  }
  throw new Error(
    `Unsupported relative link target "${rawHref}" in references/${page.source}.`,
  );
}

function rewriteLinks(tokens, page, root) {
  for (const token of tokens) {
    if (token.type === "link_open") {
      const href = token.attrGet("href");
      if (href !== null) token.attrSet("href", resolveLink(href, page, root));
    } else if (token.type === "image") {
      const source = token.attrGet("src");
      if (source !== null)
        token.attrSet("src", resolveLink(source, page, root));
    }
    if (token.children) rewriteLinks(token.children, page, root);
  }
}

function addCallouts(tokens, page) {
  for (const callout of page.callouts ?? []) {
    const headings = headingRecords(tokens);
    const matches = [];
    for (let index = 0; index < tokens.length; index += 1) {
      const token = tokens[index];
      if (
        token.type !== "inline" ||
        !token.content.replace(/\s+/g, " ").includes(callout.contains)
      )
        continue;
      const heading = headings.findLast((item) => item.index < index);
      if (heading?.path.includes(callout.heading)) matches.push(index);
    }

    if (matches.length !== 1) {
      throw new Error(
        `Expected one decision callout "${callout.contains}" in references/${page.source}; found ${matches.length}.`,
      );
    }

    const inlineIndex = matches[0];
    if (
      tokens[inlineIndex - 1]?.type !== "paragraph_open" ||
      tokens[inlineIndex + 1]?.type !== "paragraph_close"
    ) {
      throw new Error(
        `Decision callout in references/${page.source} is not a standalone paragraph.`,
      );
    }

    tokens.splice(inlineIndex + 2, 0, htmlToken("</aside>\n"));
    tokens.splice(
      inlineIndex - 1,
      0,
      htmlToken(
        '<aside class="decision-note"><strong>Open product decision:</strong>\n',
      ),
    );
  }
}

function fragmentMarkup(fragment, page, demoId) {
  if (typeof fragment !== "string" || !fragment.trim()) {
    throw new Error(
      `Missing demo fragment "${demoId}" for docs/rules/${page.route}.html.`,
    );
  }
  const markup = fragment.replace(/^<!--[\s\S]*?-->\s*/, "").trim();
  const escapedId = demoId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const demoRoot = new RegExp(
    `<div\\b(?=[^>]*\\bclass="[^"]*\\bdemo\\b[^"]*")(?=[^>]*\\bid="${escapedId}")`,
    "i",
  );
  if (!demoRoot.test(markup)) {
    throw new Error(
      `Demo fragment "${demoId}" has no matching .demo root element.`,
    );
  }
  return markup;
}

function addDemos(tokens, page, fragments) {
  const insertions = new Map();

  for (const demo of page.demos ?? []) {
    const headings = headingRecords(tokens);
    const matches = headings.filter(
      (item) =>
        item.text === demo.heading &&
        (!demo.section || item.path.includes(demo.section)),
    );
    if (matches.length !== 1) {
      throw new Error(
        `Expected one demo section "${demo.heading}"${demo.section ? ` in "${demo.section}"` : ""} for ${demo.id} in references/${page.source}; found ${matches.length}.`,
      );
    }

    const heading = matches[0];
    const nextHeading = headings.find(
      (item) => item.index > heading.index && item.level <= heading.level,
    );
    const insertionIndex = nextHeading?.index ?? tokens.length;
    const content = fragmentMarkup(fragments[demo.id], page, demo.id);
    const existing = insertions.get(insertionIndex) ?? [];
    existing.push(content);
    insertions.set(insertionIndex, existing);
  }

  for (const [index, fragmentsAtIndex] of [...insertions.entries()].sort(
    (a, b) => b[0] - a[0],
  )) {
    tokens.splice(index, 0, htmlToken(`${fragmentsAtIndex.join("\n")}\n`));
  }
}

export function renderReference(
  sourceText,
  { page, fragments = {}, root = projectRoot },
) {
  if (!page?.route || !page?.source) {
    throw new Error(
      "A page route and canonical source are required to render a reference.",
    );
  }

  const env = {};
  const parsed = markdown.parse(sourceText, env);
  const tokens = selectSection(parsed, page.section, page.source);
  const titleId = removeSourceTitle(tokens, page);
  rewriteLinks(tokens, page, root);
  addCallouts(tokens, page);
  addDemos(tokens, page, fragments);

  return {
    html: markdown.renderer.render(tokens, markdown.options, env),
    titleId,
  };
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function navigationLink(page, direction) {
  const pages = page.group === "rules" ? rules : topicPages;
  const index = pages.findIndex((item) => item.route === page.route);
  const target = direction === "prev" ? pages[index - 1] : pages[index + 1];
  if (target) {
    const label = direction === "prev" ? "Previous" : "Next";
    return `<a class="${direction}" href="${target.route}.html"><span class="dir">${label} ${page.group === "rules" ? "rule" : "topic"}</span><span class="ttl">${escapeHtml(target.title)}</span></a>`;
  }

  const anchor = page.group === "rules" ? "rules" : "references";
  const label = page.group === "rules" ? "All rules" : "All topics";
  return `<a class="${direction}" href="../index.html#${anchor}"><span class="dir">${label}</span><span class="ttl">Return to ${page.group === "rules" ? "rules" : "topic guides"}</span></a>`;
}

function renderPage(page, titleId, body) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const groupAnchor = page.group === "rules" ? "rules" : "references";
  const crumb = page.group === "rules" ? "All rules" : "All topic guides";
  return `<!-- <auto-generated /> -->
<!--
  Copyright (c) 2026 AAOA.
  Licensed under the MIT License. See the repository LICENSE.
-->
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="darkreader-lock" />
<title>${title} · Sleak</title>
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="description" content="${description}" />
<link rel="icon" href="../favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="../assets/site.css" />
<link rel="stylesheet" href="../assets/accessibility.css" />
<script src="../assets/site.js"></script>
</head>
<body>
<a class="skip-link" href="#top">Skip to content</a>
<header><div class="wrap nav"><a class="brand" href="../index.html#top"><span class="dot" aria-hidden="true"></span>sleak</a><nav class="nav-links" aria-label="Primary navigation"><a href="../index.html#rules">Core rules</a><a href="../index.html#references">Topics</a><a href="../index.html#how">How it works</a><a class="btn btn-primary" href="../index.html#get">Get the skill <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></a><a class="repo" href="https://github.com/aaoa-dev/Sleak" target="_blank" rel="noopener" aria-label="View source on GitHub"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z"/></svg></a><button class="theme-toggle" id="tt" type="button" title="Toggle theme" aria-label="Toggle light/dark theme"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5 3.6 3.6M20.4 20.4 19 19M19 5l1.4-1.4M3.6 20.4 5 19"/></svg></button></nav></div></header>
<main id="top" tabindex="-1">
  <section class="rule-hero"><div class="wrap"><a class="crumb" href="../index.html#${groupAnchor}">${crumb}</a><div class="rule-hero-content"><h1 id="${escapeHtml(titleId)}">${title}</h1></div></div></section>
  <section class="article"><div class="wrap"><article class="doc">
${body.trim()}
  </article><nav class="pager" aria-label="Topic guide navigation">${navigationLink(page, "prev")}${navigationLink(page, "next")}</nav></div></section>
</main>
<footer><div class="wrap foot"><a class="brand" href="../index.html#top"><span class="dot" aria-hidden="true"></span>sleak</a><span>A design-decision skill for intentional product UI.</span><span class="tag">craft over defaults</span></div></footer>
<script src="../assets/demos.js"></script>
</body>
</html>
`;
}

async function loadPageFragments(root, page) {
  const fragments = {};
  for (const demo of page.demos ?? []) {
    const fragmentPath = resolve(root, "docs", "demos", `${demo.id}.html`);
    try {
      fragments[demo.id] = await readFile(fragmentPath, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") {
        throw new Error(
          `Missing demo fragment required by ${page.route}: ${fragmentPath}`,
        );
      }
      throw error;
    }
  }
  return fragments;
}

async function loadSource(root, page) {
  const sourcePath = resolve(root, "references", page.source);
  try {
    return await readFile(sourcePath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        `Missing canonical source for ${page.route}: ${sourcePath}`,
      );
    }
    throw error;
  }
}

function normalizeLineEndings(content) {
  return content.replace(/\r\n/g, "\n");
}

export async function buildSite({
  root = projectRoot,
  check = false,
  pagesConfig = sitePages,
} = {}) {
  const generated = [];
  for (const page of pagesConfig) {
    const [source, fragments] = await Promise.all([
      loadSource(root, page),
      loadPageFragments(root, page),
    ]);
    const rendered = renderReference(source, { page, fragments, root });
    const outputPath = resolve(root, "docs", "rules", `${page.route}.html`);
    const content = await format(
      renderPage(page, rendered.titleId, rendered.html),
      { parser: "html" },
    );
    generated.push({
      outputPath,
      page,
      content,
    });
  }

  if (check) {
    const drift = [];
    for (const output of generated) {
      let existing;
      try {
        existing = await readFile(output.outputPath, "utf8");
      } catch (error) {
        if (error.code === "ENOENT") {
          drift.push(`${output.page.route}.html is missing`);
          continue;
        }
        throw error;
      }
      if (
        normalizeLineEndings(existing) !== normalizeLineEndings(output.content)
      ) {
        drift.push(`${output.page.route}.html is stale`);
      }
    }
    if (drift.length > 0) {
      throw new Error(
        `Generated site drift detected:\n${drift.map((file) => `- ${file}`).join("\n")}`,
      );
    }
    return { checked: generated.length, written: 0 };
  }

  await mkdir(rulesRootFor(root), { recursive: true });
  for (const output of generated) {
    await mkdir(dirname(output.outputPath), { recursive: true });
    await writeFile(output.outputPath, output.content, "utf8");
  }
  return { checked: 0, written: generated.length };
}

function rulesRootFor(root) {
  return resolve(root, "docs", "rules");
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const check = process.argv.includes("--check");
  const unexpected = process.argv
    .slice(2)
    .filter((argument) => argument !== "--check");
  if (unexpected.length > 0) {
    console.error(`Unknown argument: ${unexpected[0]}`);
    process.exitCode = 2;
  } else {
    buildSite({ check })
      .then((result) => {
        const mode = check ? "Checked" : "Generated";
        console.log(
          `${mode} ${check ? result.checked : result.written} reference pages.`,
        );
      })
      .catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
      });
  }
}
