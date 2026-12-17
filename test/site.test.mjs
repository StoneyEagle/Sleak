// Copyright (c) 2026 AAOA. Licensed under the MIT License.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const script = readFileSync(
  new URL("../docs/assets/site.js", import.meta.url),
  "utf8",
);

function site({
  storage = new Map(),
  dark = false,
  reducedMotion = false,
} = {}) {
  const handlers = {};
  const attributes = {};
  const button = {
    addEventListener(name, callback) {
      handlers[`button:${name}`] = callback;
    },
  };
  const destination = {
    scrolls: [],
    scrollIntoView(options) {
      this.scrolls.push(options);
    },
  };
  const history = [];
  const warnings = [];
  const document = {
    documentElement: {
      getAttribute(name) {
        return attributes[name] ?? null;
      },
      setAttribute(name, value) {
        attributes[name] = value;
      },
    },
    addEventListener(name, callback) {
      handlers[name] = callback;
    },
    getElementById(id) {
      return id === "tt" ? button : id === "section" ? destination : null;
    },
  };
  runInNewContext(script, {
    document,
    localStorage:
      storage instanceof Map
        ? {
            getItem: (key) => storage.get(key) ?? null,
            setItem: (key, value) => storage.set(key, value),
          }
        : storage,
    matchMedia: (query) => ({
      matches: query.includes("reduced-motion") ? reducedMotion : dark,
    }),
    history: { pushState: (...args) => history.push(args) },
    console: { warn: (...args) => warnings.push(args) },
  });
  return { handlers, attributes, destination, history, warnings };
}

test("theme choice is restored before paint and survives navigation", () => {
  const storage = new Map([["sleak-theme", "dark"]]);
  const first = site({ storage });
  assert.equal(first.attributes["data-theme"], "dark");

  first.handlers.DOMContentLoaded();
  first.handlers["button:click"]();
  assert.equal(first.attributes["data-theme"], "light");
  assert.equal(storage.get("sleak-theme"), "light");
  assert.equal(site({ storage }).attributes["data-theme"], "light");

  const systemDark = site({ dark: true });
  systemDark.handlers.DOMContentLoaded();
  systemDark.handlers["button:click"]();
  assert.equal(systemDark.attributes["data-theme"], "light");
});

test("theme toggle works and warns when browser storage is blocked", () => {
  const blocked = () => {
    throw Object.assign(new Error("Blocked"), { name: "SecurityError" });
  };
  const page = site({ storage: { getItem: blocked, setItem: blocked } });
  page.handlers.DOMContentLoaded();
  page.handlers["button:click"]();

  assert.equal(page.attributes["data-theme"], "dark");
  assert.equal(page.warnings.length, 2);
});

test("in-page scrolling preserves modified clicks, skip links and reduced motion", () => {
  const page = site();
  function click({ modified = false, skip = false } = {}) {
    let prevented = false;
    const anchor = {
      classList: { contains: () => skip },
      hasAttribute: () => false,
      getAttribute: () => "#section",
      target: "",
    };
    page.handlers.click({
      button: 0,
      ctrlKey: modified,
      target: { closest: () => anchor },
      preventDefault: () => {
        prevented = true;
      },
    });
    return prevented;
  }

  assert.equal(click({ modified: true }), false);
  assert.equal(click({ skip: true }), false);
  assert.equal(click(), true);
  assert.equal(page.destination.scrolls.length, 1);
  assert.equal(page.history[0][2], "#section");
  assert.equal(site({ reducedMotion: true }).handlers.click, undefined);
});
