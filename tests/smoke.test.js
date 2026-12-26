const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

// 1. Validate manifest.json
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "manifest.json"), "utf8")
);
assert.equal(manifest.manifest_version, 3, "manifest_version must be 3");
assert.equal(manifest.name, "Google Images Quick Filters");
assert.equal(Array.isArray(manifest.content_scripts), true);
assert.equal(manifest.content_scripts.length, 1);
assert.deepEqual(manifest.content_scripts[0].js, ["content.js"]);
assert.deepEqual(manifest.content_scripts[0].css, ["styles.css"]);

// 2. Smoke-test content.js URL & filter behavior in a mocked DOM
const src = fs.readFileSync(path.join(root, "content.js"), "utf8");

let currentHref = "https://www.google.com/search?q=cats&udm=2&tbs=ic:color,qdr:w";
let buttons = [];
let insertedBar = null;

function makeEl(tag) {
  const classes = new Set();
  const attrs = new Map();
  const el = {
    tagName: tag.toUpperCase(),
    id: "",
    dataset: {},
    className: "",
    textContent: "",
    disabled: false,
    _listeners: {},
    classList: {
      toggle(cls, force) {
        if (force === undefined) {
          if (classes.has(cls)) classes.delete(cls);
          else classes.add(cls);
        } else if (force) {
          classes.add(cls);
        } else {
          classes.delete(cls);
        }
      },
      contains(cls) {
        return classes.has(cls);
      }
    },
    setAttribute(k, v) {
      attrs.set(k, v);
    },
    getAttribute(k) {
      return attrs.get(k);
    },
    addEventListener(ev, fn) {
      this._listeners[ev] = fn;
    },
    appendChild(child) {
      if (child.tagName === "BUTTON") buttons.push(child);
    },
    querySelectorAll() {
      return buttons.filter((b) => b.dataset.filterKey);
    },
    querySelector() {
      return buttons.find((b) => b.dataset.action === "clear");
    },
    remove() {
      insertedBar = null;
    }
  };
  return el;
}

const anchor = {
  parentElement: {},
  offsetHeight: 40,
  insertAdjacentElement(_pos, el) {
    insertedBar = el;
  }
};

global.window = {
  location: {
    get href() {
      return currentHref;
    },
    assign(u) {
      currentHref = u;
    }
  },
  getComputedStyle: () => ({ backgroundColor: "rgb(32, 33, 36)" }),
  matchMedia: () => ({ matches: true, addEventListener() {} }),
  requestAnimationFrame: (fn) => fn(),
  addEventListener() {}
};

global.document = {
  readyState: "complete",
  body: {},
  documentElement: {},
  getElementById: (id) => (insertedBar && insertedBar.id === id ? insertedBar : null),
  querySelector: (s) => (s === "#extabar" ? anchor : null),
  createElement: makeEl,
  contains: (el) => el === insertedBar,
  addEventListener() {}
};

global.Element = class {};
global.MutationObserver = class {
  observe() {}
};
global.history = {
  pushState() {},
  replaceState() {}
};

eval(src);

const click = (label) => {
  const btn = buttons.find((b) => b.textContent === label);
  assert.ok(btn, `Expected button "${label}"`);
  btn._listeners.click();
};

assert.ok(insertedBar, "Filter bar should be injected on udm=2 search page");
assert.equal(insertedBar.dataset.giqfTheme, "dark", "Should detect dark theme");

// HD adds isz:l without clobbering existing tbs or q
click("HD");
assert.equal(new URL(currentHref).searchParams.get("tbs"), "ic:color,qdr:w,isz:l");
assert.equal(new URL(currentHref).searchParams.get("q"), "cats");

// Wide adds iar:w alongside isz:l
click("Wide");
assert.equal(
  new URL(currentHref).searchParams.get("tbs"),
  "ic:color,qdr:w,isz:l,iar:w"
);

// Tall replaces iar:w with iar:t while preserving isz:l
click("Tall");
assert.equal(
  new URL(currentHref).searchParams.get("tbs"),
  "ic:color,qdr:w,isz:l,iar:t"
);

// Square replaces iar:t with iar:s
click("Square");
assert.equal(
  new URL(currentHref).searchParams.get("tbs"),
  "ic:color,qdr:w,isz:l,iar:s"
);

// Panoramic replaces iar:s with iar:xw
click("Panoramic");
assert.equal(
  new URL(currentHref).searchParams.get("tbs"),
  "ic:color,qdr:w,isz:l,iar:xw"
);

// Clicking HD again toggles off isz:l while keeping iar:xw
click("HD");
assert.equal(
  new URL(currentHref).searchParams.get("tbs"),
  "ic:color,qdr:w,iar:xw"
);

// Clear Filters removes only isz and iar
click("Clear Filters");
assert.equal(new URL(currentHref).searchParams.get("tbs"), "ic:color,qdr:w");

// Clear Filters removes tbs completely when no other tokens remain
currentHref = "https://www.google.com/search?q=dogs&tbm=isch&tbs=isz:l,iar:xw";
click("Clear Filters");
assert.equal(new URL(currentHref).searchParams.get("tbs"), null);

// Light mode detection & non-image page removal
buttons = [];
insertedBar = null;
currentHref = "https://www.google.com/search?q=dogs";
window.getComputedStyle = () => ({ backgroundColor: "rgb(255, 255, 255)" });
eval(src);
assert.equal(insertedBar, null, "Should not inject on non-Images search page");

currentHref = "https://www.google.com/search?q=dogs&tbm=isch&tbs=isz:l,iar:w";
eval(src);
assert.ok(insertedBar, "Should inject on tbm=isch search page");
assert.equal(insertedBar.dataset.giqfTheme, "light", "Should detect light theme");
const hdBtn = buttons.find((b) => b.textContent === "HD");
const wideBtn = buttons.find((b) => b.textContent === "Wide");
assert.equal(hdBtn.getAttribute("aria-pressed"), "true");
assert.equal(wideBtn.getAttribute("aria-pressed"), "true");

console.log("ALL_SMOKE_TESTS_PASSED");
