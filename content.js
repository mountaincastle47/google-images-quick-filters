(() => {
  "use strict";

  const BAR_ID = "giqf-filter-bar";

  const FILTERS = [
    { id: "hd", label: "HD", key: "isz", value: "l" },
    { id: "tall", label: "Tall", key: "iar", value: "t" },
    { id: "square", label: "Square", key: "iar", value: "s" },
    { id: "wide", label: "Wide", key: "iar", value: "w" },
    { id: "panoramic", label: "Panoramic", key: "iar", value: "xw" }
  ];

  function isGoogleImagesPage(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      if (url.pathname !== "/search") return false;
      const udm = url.searchParams.get("udm");
      const tbm = url.searchParams.get("tbm");
      return udm === "2" || tbm === "isch";
    } catch {
      return false;
    }
  }

  function parseTbsTokens(tbsParam) {
    if (!tbsParam) return [];
    return tbsParam
      .split(",")
      .map((token) => token.trim())
      .filter(Boolean);
  }

  function getActiveFilterState(urlString = window.location.href) {
    const url = new URL(urlString);
    const tokens = parseTbsTokens(url.searchParams.get("tbs"));
    const state = {
      isz: null,
      iar: null,
      hasAnyManagedFilter: false
    };

    for (const token of tokens) {
      const colonIdx = token.indexOf(":");
      if (colonIdx === -1) continue;
      const key = token.slice(0, colonIdx);
      const val = token.slice(colonIdx + 1);
      if (key === "isz") {
        state.isz = val;
        state.hasAnyManagedFilter = true;
      } else if (key === "iar") {
        state.iar = val;
        state.hasAnyManagedFilter = true;
      }
    }

    return state;
  }

  function buildUpdatedUrl(action, filter = null) {
    const url = new URL(window.location.href);
    const tokens = parseTbsTokens(url.searchParams.get("tbs"));
    let nextTokens;

    if (action === "clear") {
      nextTokens = tokens.filter(
        (t) => !t.startsWith("isz:") && !t.startsWith("iar:")
      );
    } else if (action === "toggle" && filter) {
      const targetToken = `${filter.key}:${filter.value}`;
      const isAlreadyActive = tokens.includes(targetToken);

      // Remove any existing token with the same key (keeps isz and iar independent)
      nextTokens = tokens.filter((t) => !t.startsWith(`${filter.key}:`));

      if (!isAlreadyActive) {
        nextTokens.push(targetToken);
      }
    } else {
      return url.toString();
    }

    if (nextTokens.length > 0) {
      url.searchParams.set("tbs", nextTokens.join(","));
    } else {
      url.searchParams.delete("tbs");
    }

    return url.toString();
  }

  function detectTheme() {
    const probe = document.body || document.documentElement;
    if (probe) {
      const bg = window.getComputedStyle(probe).backgroundColor;
      const match = bg && bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (match) {
        const r = Number(match[1]);
        const g = Number(match[2]);
        const b = Number(match[3]);
        // Perceived luminance (Rec. 709)
        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        return luminance < 128 ? "dark" : "light";
      }
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function findInsertionTarget() {
    // Prefer inserting directly below Google's filter/app bar or right above the image results grid
    const afterSelectors = [
      "#extabar",
      "#appbar",
      "#hdtb",
      'div[role="navigation"]'
    ];

    for (const selector of afterSelectors) {
      const el = document.querySelector(selector);
      if (el && el.parentElement && el.offsetHeight > 0) {
        return { mode: "after", anchor: el };
      }
    }

    const beforeSelectors = [
      "#islmp",
      "#rso",
      "#search",
      "#rcnt",
      'div[data-async-context*="query:"]'
    ];

    for (const selector of beforeSelectors) {
      const el = document.querySelector(selector);
      if (el && el.parentElement) {
        return { mode: "before", anchor: el };
      }
    }

    return null;
  }

  function createFilterBar() {
    const bar = document.createElement("div");
    bar.id = BAR_ID;
    bar.className = "giqf-bar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Google Images Quick Filters");

    const chipsWrap = document.createElement("div");
    chipsWrap.className = "giqf-chips";

    for (const filter of FILTERS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "giqf-chip";
      btn.dataset.filterKey = filter.key;
      btn.dataset.filterValue = filter.value;
      btn.textContent = filter.label;
      btn.setAttribute("aria-pressed", "false");

      btn.addEventListener("click", () => {
        const nextUrl = buildUpdatedUrl("toggle", filter);
        if (nextUrl !== window.location.href) {
          window.location.assign(nextUrl);
        }
      });

      chipsWrap.appendChild(btn);
    }

    const divider = document.createElement("span");
    divider.className = "giqf-divider";
    divider.setAttribute("aria-hidden", "true");
    chipsWrap.appendChild(divider);

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "giqf-chip giqf-chip-clear";
    clearBtn.dataset.action = "clear";
    clearBtn.textContent = "Clear Filters";

    clearBtn.addEventListener("click", () => {
      const nextUrl = buildUpdatedUrl("clear");
      if (nextUrl !== window.location.href) {
        window.location.assign(nextUrl);
      }
    });

    chipsWrap.appendChild(clearBtn);
    bar.appendChild(chipsWrap);

    return bar;
  }

  function syncBarState(bar) {
    const state = getActiveFilterState();
    bar.dataset.giqfTheme = detectTheme();

    const buttons = bar.querySelectorAll("button.giqf-chip[data-filter-key]");
    for (const btn of buttons) {
      const key = btn.dataset.filterKey;
      const val = btn.dataset.filterValue;
      const isActive =
        (key === "isz" && state.isz === val) ||
        (key === "iar" && state.iar === val);

      btn.classList.toggle("giqf-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    }

    const clearBtn = bar.querySelector('button[data-action="clear"]');
    if (clearBtn) {
      clearBtn.disabled = !state.hasAnyManagedFilter;
      clearBtn.classList.toggle("giqf-disabled", !state.hasAnyManagedFilter);
    }
  }

  function ensureFilterBar() {
    const existing = document.getElementById(BAR_ID);

    if (!isGoogleImagesPage()) {
      if (existing) existing.remove();
      return;
    }

    if (existing && document.contains(existing)) {
      syncBarState(existing);
      return;
    }

    const target = findInsertionTarget();
    if (!target) return;

    const bar = createFilterBar();
    syncBarState(bar);

    if (target.mode === "after") {
      target.anchor.insertAdjacentElement("afterend", bar);
    } else {
      target.anchor.insertAdjacentElement("beforebegin", bar);
    }
  }

  let scheduled = false;
  function scheduleSync() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      ensureFilterBar();
    });
  }

  let lastUrl = window.location.href;
  function checkUrlChange() {
    if (window.location.href !== lastUrl) {
      lastUrl = window.location.href;
      scheduleSync();
    }
  }

  function patchHistoryMethod(methodName) {
    const original = history[methodName];
    if (typeof original !== "function") return;
    history[methodName] = function patchedHistory(...args) {
      const result = original.apply(this, args);
      checkUrlChange();
      return result;
    };
  }

  function init() {
    ensureFilterBar();

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.target instanceof Element &&
          mutation.target.closest(`#${BAR_ID}`)
        ) {
          continue;
        }
        checkUrlChange();
        scheduleSync();
        break;
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"]
    });

    patchHistoryMethod("pushState");
    patchHistoryMethod("replaceState");

    window.addEventListener("popstate", scheduleSync);
    window.addEventListener("hashchange", scheduleSync);

    if (window.navigation && typeof window.navigation.addEventListener === "function") {
      window.navigation.addEventListener("navigatesuccess", scheduleSync);
    }

    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", scheduleSync);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
