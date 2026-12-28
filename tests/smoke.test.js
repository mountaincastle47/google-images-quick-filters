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
assert.equal(manifest.version, "2.0.0");
assert.equal(Array.isArray(manifest.content_scripts), true);
assert.equal(manifest.content_scripts.length, 1);
assert.deepEqual(manifest.content_scripts[0].js, ["content.js"]);
assert.deepEqual(manifest.content_scripts[0].css, ["styles.css"]);

// 2. Comprehensive mocked-DOM harness for content.js
const src = fs.readFileSync(path.join(root, "content.js"), "utf8");

function makeDomEnv(initialUrl, opts = {}) {
  let currentHref = initialUrl;
  let barEl = null;
  let portalEl = null;
  const allById = new Map();
  const docListeners = new Map();
  const winListeners = new Map();
  const styleProps = new Map();

  function makeEl(tag) {
    const classes = new Set();
    const attrs = new Map();
    const children = [];
    const listeners = new Map();
    const el = {
      tagName: tag.toUpperCase(),
      id: "",
      dataset: {},
      className: "",
      placeholder: "",
      type: "",
      value: "",
      disabled: false,
      tabIndex: 0,
      style: {
        setProperty(k, v) { styleProps.set(k, v); },
        getPropertyValue(k) { return styleProps.get(k) || ""; }
      },
      _children: children,
      _listeners: listeners,
      _attrs: attrs,
      get textContent() {
        return el._text || children.map((c) => c.textContent || "").join("");
      },
      set textContent(v) {
        el._text = String(v);
        if (v === "") children.length = 0;
      },
      classList: {
        add(...names) { names.forEach((n) => classes.add(n)); },
        remove(...names) { names.forEach((n) => classes.delete(n)); },
        toggle(cls, force) {
          if (force === undefined) {
            if (classes.has(cls)) classes.delete(cls);
            else classes.add(cls);
          } else if (force) classes.add(cls);
          else classes.delete(cls);
        },
        contains(cls) { return classes.has(cls); }
      },
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.get(k) ?? null; },
      addEventListener(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, []);
        listeners.get(ev).push(fn);
      },
      dispatchEvent(ev, payload = {}) {
        const list = listeners.get(ev) || [];
        const event = { stopPropagation() {}, preventDefault() {}, target: el, ...payload };
        for (const fn of list) fn(event);
      },
      appendChild(child) {
        children.push(child);
        if (child.id) allById.set(child.id, child);
        return child;
      },
      getBoundingClientRect() {
        return { left: 170, top: 136, bottom: 166, right: 240, width: 70, height: 30 };
      },
      scrollIntoView() {},
      focus() {},
      closest(sel) {
        const parts = sel.split(",").map((s) => s.trim());
        for (const p of parts) {
          if (p.startsWith("#") && el.id === p.slice(1)) return el;
        }
        return null;
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = (node) => {
          for (const c of node._children || []) {
            if (matches(c, sel)) out.push(c);
            walk(c);
          }
        };
        walk(el);
        return out;
      },
      querySelector(sel) {
        return el.querySelectorAll(sel)[0] || null;
      },
      remove() {
        if (el.id === "giqf-filter-bar") barEl = null;
        if (el.id) allById.delete(el.id);
      }
    };
    return el;
  }

  function matches(el, sel) {
    if (sel === ".giqf-popover") return el.className === "giqf-popover";
    if (sel === ".giqf-chip-label") return el.className === "giqf-chip-label";
    if (sel === ".giqf-chip-swatch-slot") return el.className === "giqf-chip-swatch-slot";
    if (sel === "button.giqf-chip[data-filter-category]") return el.tagName === "BUTTON" && Boolean(el.dataset.filterCategory);
    if (sel === "button.giqf-chip[data-dropdown-id]") return el.tagName === "BUTTON" && Boolean(el.dataset.dropdownId);
    if (sel === 'button[data-action="clear"]') return el.tagName === "BUTTON" && el.dataset.action === "clear";
    if (sel === "button.giqf-option") return el.tagName === "BUTTON" && el.className.includes("giqf-option");
    if (sel === "input.giqf-popover-search") return el.tagName === "INPUT" && el.className.includes("giqf-popover-search");
    return false;
  }

  // Simulate modern Google Images DOM where nav sits inside narrow grid col inside full-width [data-st-cnt="fb"]
  const tabRectLeft = opts.tabLeft ?? 170.5;
  const firstTab = {
    getBoundingClientRect: () => ({ left: tabRectLeft, top: 88, width: 52, height: 48 })
  };
  const fbCnt = {
    parentElement: { id: "cnt" },
    getBoundingClientRect: () => ({ left: 0, top: 82, width: opts.viewportW ?? 1440, height: 66 }),
    insertAdjacentElement(pos, el) {
      assert.equal(pos, "afterend", "Should insert directly after full-width [data-st-cnt=\"fb\"] wrapper");
      barEl = el;
      allById.set(el.id, el);
    }
  };
  const nav = {
    parentElement: { id: "ynk" },
    getBoundingClientRect: () => ({ left: tabRectLeft, top: 82, width: 861, height: 54 }),
    querySelector: (s) => {
      if (s.includes('[role="list"]')) return firstTab;
      if (s === "#hdtb-tls") return null;
      return null;
    },
    closest: (s) => (s.includes("data-st-cnt") ? fbCnt : null)
  };

  global.window = {
    innerWidth: opts.viewportW ?? 1440,
    innerHeight: 900,
    location: {
      get href() { return currentHref; },
      assign(u) { currentHref = u; }
    },
    getComputedStyle: () => ({ backgroundColor: opts.bg ?? "rgb(34, 36, 42)" }),
    matchMedia: () => ({ matches: opts.prefersDark ?? true, addEventListener() {} }),
    requestAnimationFrame: (fn) => fn(),
    addEventListener(ev, fn) {
      if (!winListeners.has(ev)) winListeners.set(ev, []);
      winListeners.get(ev).push(fn);
    }
  };

  const body = {
    appendChild(el) {
      if (el.id === "giqf-popover-portal") portalEl = el;
      if (el.id) allById.set(el.id, el);
    }
  };

  global.document = {
    readyState: "complete",
    body,
    documentElement: {},
    getElementById: (id) => {
      if (id === "giqf-filter-bar") return barEl;
      if (id === "giqf-popover-portal") return portalEl;
      return allById.get(id) || null;
    },
    querySelector: (s) => {
      if (s === "#rcnt") return null;
      return null;
    },
    querySelectorAll: (s) => (s === 'div[role="navigation"]' ? [nav] : []),
    createElement: makeEl,
    createElementNS: (_ns, tag) => makeEl(tag),
    contains: (el) => el === barEl,
    addEventListener(ev, fn) {
      if (!docListeners.has(ev)) docListeners.set(ev, []);
      docListeners.get(ev).push(fn);
    }
  };

  global.Element = class {};
  global.MutationObserver = class { observe() {} };
  global.ResizeObserver = class { observe() {} unobserve() {} };
  global.history = { pushState() {}, replaceState() {} };

  eval(src);

  return {
    getHref: () => currentHref,
    setHref: (u) => { currentHref = u; },
    getBar: () => barEl,
    getPortal: () => portalEl,
    getAlignLeft: () => styleProps.get("--giqf-align-left"),
    quickBtn: (label) => barEl.querySelectorAll("button.giqf-chip[data-filter-category]").find((b) => b.textContent === label),
    ddBtn: (id) => barEl.querySelectorAll("button.giqf-chip[data-dropdown-id]").find((b) => b.dataset.dropdownId === id),
    clearBtn: () => barEl.querySelector('button[data-action="clear"]'),
    selectDropdownOption(ddId, optionValue) {
      const dd = barEl.querySelectorAll("button.giqf-chip[data-dropdown-id]").find((b) => b.dataset.dropdownId === ddId);
      assert.ok(dd, `Missing dropdown ${ddId}`);
      dd.dispatchEvent("click");
      const pop = portalEl.querySelector(".giqf-popover");
      assert.ok(pop, `Popover did not open for ${ddId}`);
      const opt = pop.querySelectorAll("button.giqf-option").find((b) => b.dataset.optionValue === optionValue);
      assert.ok(opt, `Missing option "${optionValue}" in dropdown "${ddId}"`);
      opt.dispatchEvent("click");
    },
    getDropdownOptions(ddId) {
      const dd = barEl.querySelectorAll("button.giqf-chip[data-dropdown-id]").find((b) => b.dataset.dropdownId === ddId);
      dd.dispatchEvent("click");
      const pop = portalEl.querySelector(".giqf-popover");
      const opts = pop.querySelectorAll("button.giqf-option").map((b) => b.dataset.optionValue);
      const search = pop.querySelector("input.giqf-popover-search");
      // close it
      dd.dispatchEvent("click");
      return { opts, hasSearch: Boolean(search) };
    },
    reload() {
      barEl = null;
      portalEl = null;
      allById.clear();
      eval(src);
    }
  };
}

// --- Test 1: Alignment, dark mode, non-destructive quick pills (using imgar instead of dead tbs=iar:*) ---
const env = makeDomEnv("https://www.google.com/search?q=cats&udm=2&tbs=qdr:w", {
  bg: "rgb(34, 36, 42)",
  tabLeft: 170.5
});
assert.ok(env.getBar(), "Bar must inject on udm=2 search page");
assert.equal(env.getBar().dataset.giqfTheme, "dark", "Should detect Google dark mode #22242a");
assert.equal(env.getAlignLeft(), "171px", "Should align bar horizontally under category tabs");
assert.equal(env.clearBtn().disabled, true, "Clear button starts disabled when no managed filters active");

// HD toggles isz:l while keeping qdr:w
env.quickBtn("HD").dispatchEvent("click");
assert.equal(new URL(env.getHref()).searchParams.get("tbs"), "qdr:w,isz:l");
assert.equal(new URL(env.getHref()).searchParams.get("q"), "cats");

// Aspect ratio MUST use imgar (NOT dead tbs=iar:*)
for (const [label, expected] of [
  ["Tall", "t|xt"],
  ["Square", "s"],
  ["Wide", "w"],
  ["Panoramic", "xw"]
]) {
  env.quickBtn(label).dispatchEvent("click");
  const u = new URL(env.getHref());
  assert.equal(u.searchParams.get("imgar"), expected, `${label} should set imgar=${expected}`);
  assert.ok(!u.searchParams.get("tbs").includes("iar:"), `${label} must NOT emit dead iar: token`);
  assert.ok(u.searchParams.get("tbs").includes("isz:l"), `${label} must preserve HD (isz:l)`);
  assert.ok(u.searchParams.get("tbs").includes("qdr:w"), `${label} must preserve qdr:w`);
}

// Toggle off HD while preserving imgar=xw
env.quickBtn("HD").dispatchEvent("click");
assert.equal(new URL(env.getHref()).searchParams.get("tbs"), "qdr:w");
assert.equal(new URL(env.getHref()).searchParams.get("imgar"), "xw");

// --- Test 2: Verify ALL 6 dropdown option counts match Google Advanced Image Search ---
assert.equal(env.getDropdownOptions("size").opts.length, 18, "Size must have 18 options (Any + 17)");
assert.equal(env.getDropdownOptions("color").opts.length, 16, "Color must have 16 options (Any + 15)");
assert.equal(env.getDropdownOptions("type").opts.length, 6, "Type must have 6 options (Any + 5)");
assert.equal(env.getDropdownOptions("fileType").opts.length, 9, "File must have 9 options (Any + 8)");
const regInfo = env.getDropdownOptions("region");
assert.equal(regInfo.opts.length, 238, "Region must have 238 options (Any + 237 countries)");
assert.equal(regInfo.hasSearch, true, "Region dropdown must have instant search input");
assert.equal(env.getDropdownOptions("rights").opts.length, 3, "Rights must have 3 options (All + 2)");

// --- Test 3: Apply every single Advanced Image Search filter category together ---
env.selectDropdownOption("size", "4mp");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("isz:lt,islt:4mp"));

env.selectDropdownOption("color", "specific:blue");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("ic:specific,isc:blue"));

env.selectDropdownOption("type", "photo");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("itp:photo"));

env.selectDropdownOption("fileType", "craw");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("ift:craw"));
assert.equal(new URL(env.getHref()).searchParams.get("q"), "cats", "tbs=ift:* must keep q clean");

env.selectDropdownOption("region", "countryKR");
assert.equal(new URL(env.getHref()).searchParams.get("cr"), "countryKR");

env.selectDropdownOption("rights", "cl");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("sur:cl"));

// Reload and verify ALL active labels + count sync accurately from URL
env.reload();
assert.equal(env.ddBtn("size").querySelector(".giqf-chip-label").textContent, "≥ 4 MP");
assert.equal(env.ddBtn("color").querySelector(".giqf-chip-label").textContent, "Blue");
assert.equal(env.ddBtn("type").querySelector(".giqf-chip-label").textContent, "Photo");
assert.equal(env.ddBtn("fileType").querySelector(".giqf-chip-label").textContent, "RAW");
assert.equal(env.ddBtn("region").querySelector(".giqf-chip-label").textContent, "South Korea");
assert.equal(env.ddBtn("rights").querySelector(".giqf-chip-label").textContent, "Creative Commons");
assert.equal(env.clearBtn().textContent, "Clear (7)", "7 active filters (aspect + 6 dropdowns)");
assert.equal(env.clearBtn().disabled, false);

// Special color icons (Full color, B&W, Transparent)
env.selectDropdownOption("color", "color");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("ic:color"));
env.selectDropdownOption("color", "gray");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("ic:gray"));
env.selectDropdownOption("color", "trans");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("ic:trans"));

// --- Test 4: Legacy URL parsing + filetype: stripping from q + Clear preserves qdr:w ---
env.setHref("https://www.google.com/search?q=wallpapers+filetype%3Apng&udm=2&imgsz=20mp&imgar=t&tbs=qdr:w,ctr:countryJP,sur:ol");
env.reload();
assert.equal(env.ddBtn("size").querySelector(".giqf-chip-label").textContent, "≥ 20 MP");
assert.equal(env.quickBtn("Tall").getAttribute("aria-pressed"), "true");
assert.equal(env.ddBtn("fileType").querySelector(".giqf-chip-label").textContent, "PNG");
assert.equal(env.ddBtn("region").querySelector(".giqf-chip-label").textContent, "Japan");
assert.equal(env.ddBtn("rights").querySelector(".giqf-chip-label").textContent, "Commercial");

// Switch PNG -> SVG removes filetype:png from q
env.selectDropdownOption("fileType", "svg");
assert.equal(new URL(env.getHref()).searchParams.get("q"), "wallpapers");
assert.ok(new URL(env.getHref()).searchParams.get("tbs").includes("ift:svg"));

// Clear removes ALL managed filters (including imgar, imgsz, ctr, sur, ift) while keeping qdr:w & q
env.clearBtn().dispatchEvent("click");
const cleared = new URL(env.getHref());
assert.equal(cleared.searchParams.get("q"), "wallpapers");
assert.equal(cleared.searchParams.get("tbs"), "qdr:w");
assert.equal(cleared.searchParams.get("imgsz"), null);
assert.equal(cleared.searchParams.get("imgar"), null);
assert.equal(cleared.searchParams.get("cr"), null);
assert.equal(cleared.searchParams.get("as_filetype"), null);

// Clear removes tbs entirely when no unrelated tokens remain
env.setHref("https://www.google.com/search?q=dogs&tbm=isch&tbs=isz:l,itp:face&imgar=w");
env.reload();
env.clearBtn().dispatchEvent("click");
assert.equal(new URL(env.getHref()).searchParams.get("tbs"), null);
assert.equal(new URL(env.getHref()).searchParams.get("imgar"), null);

// --- Test 5: Region search filtering ---
env.setHref("https://www.google.com/search?q=ramen&udm=2");
env.reload();
env.ddBtn("region").dispatchEvent("click");
const searchInput = env.getPortal().querySelector("input.giqf-popover-search");
searchInput.value = "JP";
searchInput.dispatchEvent("input");
const filteredOpts = env.getPortal().querySelector(".giqf-popover").querySelectorAll("button.giqf-option");
assert.ok(filteredOpts.some((b) => b.dataset.optionValue === "countryJP"), "Searching 'JP' must match Japan");
assert.ok(filteredOpts.length < 10, "Search should narrow 238 options down sharply");

// --- Test 6: Light mode & non-Images search gating ---
const lightEnv = makeDomEnv("https://www.google.com/search?q=dogs", {
  bg: "rgb(255, 255, 255)"
});
assert.equal(lightEnv.getBar(), null, "Must NOT inject on non-Images search page");

lightEnv.setHref("https://www.google.com/search?q=dogs&tbm=isch&tbs=isz:l&imgar=w");
lightEnv.reload();
assert.ok(lightEnv.getBar(), "Must inject on tbm=isch search page");
assert.equal(lightEnv.getBar().dataset.giqfTheme, "light", "Should detect light theme");
assert.equal(lightEnv.quickBtn("HD").getAttribute("aria-pressed"), "true");
assert.equal(lightEnv.quickBtn("Wide").getAttribute("aria-pressed"), "true");
assert.equal(lightEnv.ddBtn("size").querySelector(".giqf-chip-label").textContent, "Large", "HD and Size dropdown must stay synced");

// --- Test 7: Narrow viewport alignment clamping ---
const narrowEnv = makeDomEnv("https://www.google.com/search?q=cats&udm=2", {
  viewportW: 480,
  tabLeft: 200
});
assert.equal(narrowEnv.getAlignLeft(), "134px", "Alignment should clamp safely on narrow viewports");

console.log("ALL_V2_SMOKE_TESTS_PASSED");
