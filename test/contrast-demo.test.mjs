import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const demoScript = readFileSync(
  new URL("../docs/assets/demos.js", import.meta.url),
  "utf8",
);

function element(value = "") {
  return {
    value,
    style: {},
    dataset: {},
    attributes: {},
    listeners: {},
    textContent: "",
    innerHTML: "",
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    addEventListener(name, listener) {
      this.listeners[name] = listener;
    },
    dispatch(name) {
      this.listeners[name]();
    },
  };
}

function runDemo(id, elements, buttons, browser = {}) {
  const root = {
    querySelector(selector) {
      return elements[selector];
    },
    querySelectorAll() {
      return buttons;
    },
  };
  const document = {
    getElementById(key) {
      return key === id ? root : null;
    },
    ...browser.document,
  };
  runInNewContext(demoScript, {
    document,
    matchMedia: () => ({ matches: false }),
    ...browser.globals,
  });
}

test("contrast demo compares the unrounded APCA result with its diagnostic target", () => {
  const hue = element("300");
  const lightness = element("43");
  const live = element();
  const note = element();
  const light = element();
  light.dataset.pol = "light";
  const dark = element();
  dark.dataset.pol = "dark";
  runDemo(
    "demo-contrast-dual",
    {
      "#ctd-card": element(),
      "#ctd-t": element(),
      "#ctd-hue": hue,
      "#ctd-l": lightness,
      "#ctd-ho": element(),
      "#ctd-lo": element(),
      ".live": live,
      "#ctd-note": note,
    },
    [light, dark],
  );

  assert.match(live.textContent, /WCAG ≈4\.53:1 · APCA Lc ≈74\.57 · disagree/);
  assert.match(note.innerHTML, /WCAG <b>passes<\/b>.*APCA is <b>below<\/b>/);
  dark.dispatch("click");
  assert.equal(dark.attributes["aria-pressed"], "true");
  assert.equal(light.attributes["aria-pressed"], "false");
});

test("rendered contrast demo converts CSS colors and reports the measured result", () => {
  const sample = element();
  let overridden = false;
  sample.classList = {
    add() {
      overridden = true;
    },
    remove() {
      overridden = false;
    },
  };
  const meter = element();
  const note = element();
  const token = element();
  token.dataset.src = "token";
  const rendered = element();
  rendered.dataset.src = "render";
  let fillStyle;
  const colors = {
    "oklch(0.5 0.2 20)": [255, 0, 0, 255],
    "rgb(255, 255, 255)": [255, 255, 255, 255],
    "rgb(0, 0, 0)": [0, 0, 0, 255],
  };
  runDemo(
    "demo-contrast-render",
    {
      "#ctr-btn": sample,
      "#ctr-meter": meter,
      ".live": element(),
      "#ctr-note": note,
    },
    [token, rendered],
    {
      document: {
        createElement() {
          return {
            getContext() {
              return {
                set fillStyle(value) {
                  fillStyle = value;
                },
                fillRect() {},
                getImageData() {
                  assert.ok(
                    colors[fillStyle],
                    `Unexpected color: ${fillStyle}`,
                  );
                  return { data: colors[fillStyle] };
                },
              };
            },
          };
        },
      },
      globals: {
        getComputedStyle() {
          return {
            backgroundColor: "oklch(0.5 0.2 20)",
            color: overridden ? "rgb(0, 0, 0)" : "rgb(255, 255, 255)",
          };
        },
      },
    },
  );

  assert.match(meter.innerHTML, /4\.00:1.*fails AA/);
  assert.match(note.innerHTML, /fails the WCAG AA minimum/);
  rendered.dispatch("click");
  assert.match(meter.innerHTML, /5\.25:1.*✓/);
  assert.match(note.innerHTML, /clears the WCAG AA minimum/);
  assert.equal(rendered.attributes["aria-pressed"], "true");
  token.dispatch("click");
  assert.match(meter.innerHTML, /4\.00:1.*fails AA/);
});
