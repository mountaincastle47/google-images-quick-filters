(() => {
  "use strict";

  const BAR_ID = "giqf-filter-bar";
  const PORTAL_ID = "giqf-popover-portal";
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Quick 1-click pills (aligned horizontally under Google's category bar)
  const QUICK_PILLS = [
    { id: "hd", label: "HD", title: "Large / HD images (isz:l)", category: "size", value: "l" },
    { id: "tall", label: "Tall", title: "Tall / portrait images (imgar=t|xt)", category: "aspect", value: "t|xt" },
    { id: "square", label: "Square", title: "Square images (imgar=s)", category: "aspect", value: "s" },
    { id: "wide", label: "Wide", title: "Wide / landscape images (imgar=w)", category: "aspect", value: "w" },
    { id: "panoramic", label: "Panoramic", title: "Panoramic images (imgar=xw)", category: "aspect", value: "xw" }
  ];

  // Google Advanced Image Search filter definitions (verified live against google.com/advanced_search?udm=2)
  const SIZE_OPTIONS = [
    { value: "", label: "Any size", shortLabel: "Size" },
    { value: "l", label: "Large (HD)", shortLabel: "Large" },
    { value: "m", label: "Medium", shortLabel: "Medium" },
    { value: "i", label: "Icon", shortLabel: "Icon" },
    { value: "qsvga", label: "Larger than 400×300", shortLabel: "≥ 400×300" },
    { value: "vga", label: "Larger than 640×480", shortLabel: "≥ 640×480" },
    { value: "svga", label: "Larger than 800×600", shortLabel: "≥ 800×600" },
    { value: "xga", label: "Larger than 1024×768", shortLabel: "≥ 1024×768" },
    { value: "2mp", label: "Larger than 2 MP", shortLabel: "≥ 2 MP" },
    { value: "4mp", label: "Larger than 4 MP", shortLabel: "≥ 4 MP" },
    { value: "6mp", label: "Larger than 6 MP", shortLabel: "≥ 6 MP" },
    { value: "8mp", label: "Larger than 8 MP", shortLabel: "≥ 8 MP" },
    { value: "10mp", label: "Larger than 10 MP", shortLabel: "≥ 10 MP" },
    { value: "12mp", label: "Larger than 12 MP", shortLabel: "≥ 12 MP" },
    { value: "15mp", label: "Larger than 15 MP", shortLabel: "≥ 15 MP" },
    { value: "20mp", label: "Larger than 20 MP", shortLabel: "≥ 20 MP" },
    { value: "40mp", label: "Larger than 40 MP", shortLabel: "≥ 40 MP" },
    { value: "70mp", label: "Larger than 70 MP", shortLabel: "≥ 70 MP" }
  ];

  const COLOR_OPTIONS = [
    { value: "", label: "Any color", shortLabel: "Color" },
    { value: "color", label: "Full color", shortLabel: "Full color", icon: "full" },
    { value: "gray", label: "Black & white", shortLabel: "B&W", icon: "bw" },
    { value: "trans", label: "Transparent", shortLabel: "Transparent", icon: "trans" },
    { value: "specific:red", label: "Red", shortLabel: "Red", hex: "#cc0000" },
    { value: "specific:orange", label: "Orange", shortLabel: "Orange", hex: "#fb940b" },
    { value: "specific:yellow", label: "Yellow", shortLabel: "Yellow", hex: "#ffff00" },
    { value: "specific:green", label: "Green", shortLabel: "Green", hex: "#00cc00" },
    { value: "specific:teal", label: "Teal", shortLabel: "Teal", hex: "#03c0c6" },
    { value: "specific:blue", label: "Blue", shortLabel: "Blue", hex: "#0000ff" },
    { value: "specific:purple", label: "Purple", shortLabel: "Purple", hex: "#762ca7" },
    { value: "specific:pink", label: "Pink", shortLabel: "Pink", hex: "#ff98bf" },
    { value: "specific:white", label: "White", shortLabel: "White", hex: "#ffffff" },
    { value: "specific:gray", label: "Grey", shortLabel: "Grey", hex: "#999999" },
    { value: "specific:black", label: "Black", shortLabel: "Black", hex: "#000000" },
    { value: "specific:brown", label: "Brown", shortLabel: "Brown", hex: "#885418" }
  ];

  const TYPE_OPTIONS = [
    { value: "", label: "Any type", shortLabel: "Type" },
    { value: "face", label: "Face", shortLabel: "Face" },
    { value: "photo", label: "Photo", shortLabel: "Photo" },
    { value: "clipart", label: "Clip art", shortLabel: "Clip art" },
    { value: "lineart", label: "Line drawing", shortLabel: "Line art" },
    { value: "animated", label: "Animated (GIF)", shortLabel: "Animated" }
  ];

  const FILE_OPTIONS = [
    { value: "", label: "Any format", shortLabel: "File" },
    { value: "jpg", label: "JPG files", shortLabel: "JPG" },
    { value: "gif", label: "GIF files", shortLabel: "GIF" },
    { value: "png", label: "PNG files", shortLabel: "PNG" },
    { value: "bmp", label: "BMP files", shortLabel: "BMP" },
    { value: "svg", label: "SVG files", shortLabel: "SVG" },
    { value: "webp", label: "WEBP files", shortLabel: "WEBP" },
    { value: "ico", label: "ICO files", shortLabel: "ICO" },
    { value: "craw", label: "RAW files", shortLabel: "RAW" }
  ];

  const RIGHTS_OPTIONS = [
    { value: "", label: "All usage rights", shortLabel: "Rights" },
    { value: "cl", label: "Creative Commons licenses", shortLabel: "Creative Commons" },
    { value: "ol", label: "Commercial & other licenses", shortLabel: "Commercial" }
  ];

  // Complete 237-region list from google.com/advanced_search?udm=2
  const REGIONS = [["AF","Afghanistan"],["AL","Albania"],["DZ","Algeria"],["AS","American Samoa"],["AD","Andorra"],["AO","Angola"],["AI","Anguilla"],["AQ","Antarctica"],["AG","Antigua & Barbuda"],["AR","Argentina"],["AM","Armenia"],["AW","Aruba"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaijan"],["BS","Bahamas"],["BH","Bahrain"],["BD","Bangladesh"],["BB","Barbados"],["BY","Belarus"],["BE","Belgium"],["BZ","Belize"],["BJ","Benin"],["BM","Bermuda"],["BT","Bhutan"],["BO","Bolivia"],["BA","Bosnia & Herzegovina"],["BW","Botswana"],["BV","Bouvet Island"],["BR","Brazil"],["IO","British Indian Ocean Territory"],["VG","British Virgin Islands"],["BN","Brunei"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["KH","Cambodia"],["CM","Cameroon"],["CA","Canada"],["CV","Cape Verde"],["KY","Cayman Islands"],["CF","Central African Republic"],["TD","Chad"],["CL","Chile"],["CN","China"],["CX","Christmas Island"],["CC","Cocos (Keeling) Islands"],["CO","Colombia"],["KM","Comoros"],["CG","Congo - Brazzaville"],["CD","Congo - Kinshasa"],["CK","Cook Islands"],["CR","Costa Rica"],["CI","Côte d’Ivoire"],["HR","Croatia"],["CU","Cuba"],["CY","Cyprus"],["CZ","Czechia"],["DK","Denmark"],["DJ","Djibouti"],["DM","Dominica"],["DO","Dominican Republic"],["EC","Ecuador"],["EG","Egypt"],["SV","El Salvador"],["GQ","Equatorial Guinea"],["ER","Eritrea"],["EE","Estonia"],["SZ","Eswatini"],["ET","Ethiopia"],["FK","Falkland Islands (Islas Malvinas)"],["FO","Faroe Islands"],["FJ","Fiji"],["FI","Finland"],["FR","France"],["GF","French Guiana"],["PF","French Polynesia"],["TF","French Southern and Antarctic Lands"],["GA","Gabon"],["GM","Gambia"],["GE","Georgia"],["DE","Germany"],["GH","Ghana"],["GI","Gibraltar"],["GR","Greece"],["GL","Greenland"],["GD","Grenada"],["GP","Guadeloupe"],["GU","Guam"],["GT","Guatemala"],["GN","Guinea"],["GW","Guinea-Bissau"],["GY","Guyana"],["HT","Haiti"],["HM","Heard Island & McDonald Islands"],["HN","Honduras"],["HK","Hong Kong"],["HU","Hungary"],["IS","Iceland"],["IN","India"],["ID","Indonesia"],["IR","Iran"],["IQ","Iraq"],["IE","Ireland"],["IL","Israel"],["IT","Italy"],["JM","Jamaica"],["JP","Japan"],["JO","Jordan"],["KZ","Kazakhstan"],["KE","Kenya"],["KI","Kiribati"],["KW","Kuwait"],["KG","Kyrgyzstan"],["LA","Laos"],["LV","Latvia"],["LB","Lebanon"],["LS","Lesotho"],["LR","Liberia"],["LY","Libya"],["LI","Liechtenstein"],["LT","Lithuania"],["LU","Luxembourg"],["MO","Macao"],["MG","Madagascar"],["MW","Malawi"],["MY","Malaysia"],["MV","Maldives"],["ML","Mali"],["MT","Malta"],["MH","Marshall Islands"],["MQ","Martinique"],["MR","Mauritania"],["MU","Mauritius"],["YT","Mayotte"],["MX","Mexico"],["FM","Micronesia"],["MD","Moldova"],["MC","Monaco"],["MN","Mongolia"],["MS","Montserrat"],["MA","Morocco"],["MZ","Mozambique"],["MM","Myanmar (Burma)"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Netherlands"],["NC","New Caledonia"],["NZ","New Zealand"],["NI","Nicaragua"],["NE","Niger"],["NG","Nigeria"],["NU","Niue"],["NF","Norfolk Island"],["KP","North Korea"],["MK","North Macedonia"],["MP","Northern Mariana Islands"],["NO","Norway"],["OM","Oman"],["PK","Pakistan"],["PW","Palau"],["PS","Palestine"],["PA","Panama"],["PG","Papua New Guinea"],["PY","Paraguay"],["PE","Peru"],["PH","Philippines"],["PN","Pitcairn Islands"],["PL","Poland"],["PT","Portugal"],["PR","Puerto Rico"],["QA","Qatar"],["RE","Réunion"],["RO","Romania"],["RU","Russia"],["RW","Rwanda"],["WS","Samoa"],["SM","San Marino"],["ST","São Tomé & Príncipe"],["SA","Saudi Arabia"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leone"],["SG","Singapore"],["SK","Slovakia"],["SI","Slovenia"],["SB","Solomon Islands"],["SO","Somalia"],["ZA","South Africa"],["GS","South Georgia & South Sandwich Islands"],["KR","South Korea"],["ES","Spain"],["LK","Sri Lanka"],["SH","St. Helena, Ascension & Tristan da Cunha"],["KN","St. Kitts & Nevis"],["LC","St. Lucia"],["PM","St. Pierre & Miquelon"],["VC","St. Vincent & Grenadines"],["SD","Sudan"],["SR","Suriname"],["SJ","Svalbard & Jan Mayen"],["SE","Sweden"],["CH","Switzerland"],["SY","Syria"],["TW","Taiwan"],["TJ","Tajikistan"],["TZ","Tanzania"],["TH","Thailand"],["TG","Togo"],["TK","Tokelau"],["TO","Tonga"],["TT","Trinidad & Tobago"],["TN","Tunisia"],["TR","Türkiye"],["TM","Turkmenistan"],["TC","Turks & Caicos Islands"],["TV","Tuvalu"],["UM","U.S. Outlying Islands"],["VI","U.S. Virgin Islands"],["UG","Uganda"],["UA","Ukraine"],["AE","United Arab Emirates"],["GB","United Kingdom"],["US","United States"],["UY","Uruguay"],["UZ","Uzbekistan"],["VU","Vanuatu"],["VA","Vatican City"],["VE","Venezuela"],["VN","Vietnam"],["WF","Wallis & Futuna"],["EH","Western Sahara"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabwe"]];

  const REGION_OPTIONS = [
    { value: "", label: "Any region", shortLabel: "Region", searchText: "any region all countries" },
    ...REGIONS.map(([code, name]) => ({
      value: `country${code}`,
      label: name,
      shortLabel: name,
      searchText: `${name} ${code}`.toLowerCase()
    }))
  ];

  const DROPDOWNS = [
    { id: "size", label: "Size", title: "Image size (Advanced Image Search)", options: SIZE_OPTIONS, searchable: false },
    { id: "color", label: "Color", title: "Colors in the image", options: COLOR_OPTIONS, searchable: false },
    { id: "type", label: "Type", title: "Type of image", options: TYPE_OPTIONS, searchable: false },
    { id: "fileType", label: "File", title: "File format", options: FILE_OPTIONS, searchable: false },
    { id: "region", label: "Region", title: "Country / region", options: REGION_OPTIONS, searchable: true },
    { id: "rights", label: "Rights", title: "Usage rights", options: RIGHTS_OPTIONS, searchable: false }
  ];

  const KNOWN_FILE_EXTS = new Set(["jpg", "jpeg", "gif", "png", "bmp", "svg", "webp", "ico", "raw", "craw"]);
  const BASIC_SIZES = new Set(["l", "m", "i"]);

  let openDropdownId = null;
  let openTriggerEl = null;
  let focusedOptionIndex = -1;
  let lastAlignLeft = -1;
  let lastUrl = window.location.href;
  let resizeObserver = null;
  let observedNavEl = null;
  let scheduled = false;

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

  function normalizeAspectValue(val) {
    if (!val) return null;
    if (val === "t" || val === "xt" || val === "t|xt") return "t|xt";
    if (val === "s" || val === "w" || val === "xw") return val;
    return null;
  }

  function normalizeFileType(val) {
    if (!val) return null;
    const lower = val.toLowerCase();
    if (lower === "jpeg") return "jpg";
    if (lower === "raw") return "craw";
    return KNOWN_FILE_EXTS.has(lower) ? lower : null;
  }

  function extractFiletypeFromQuery(q) {
    if (!q) return null;
    const match = q.match(/(?:^|\s)filetype:([a-z0-9]+)/i);
    return match ? normalizeFileType(match[1]) : null;
  }

  function stripFiletypeFromQuery(q) {
    if (!q) return q;
    return q
      .replace(/(?:^|\s)filetype:[a-z0-9]+(?=\s|$)/gi, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function getActiveFilterState(urlString = window.location.href) {
    const url = new URL(urlString);
    const tokens = parseTbsTokens(url.searchParams.get("tbs"));

    const state = {
      size: null,
      aspect: null,
      color: null,
      type: null,
      fileType: null,
      region: null,
      rights: null,
      activeCount: 0,
      hasAnyManagedFilter: false
    };

    let icVal = null;
    let iscVal = null;
    let iszVal = null;
    let isltVal = null;
    let iarVal = null;
    let ctrVal = null;

    for (const token of tokens) {
      const colonIdx = token.indexOf(":");
      if (colonIdx === -1) continue;
      const key = token.slice(0, colonIdx);
      const val = token.slice(colonIdx + 1);

      if (key === "isz") iszVal = val;
      else if (key === "islt") isltVal = val;
      else if (key === "iar") iarVal = val;
      else if (key === "ic") icVal = val;
      else if (key === "isc") iscVal = val;
      else if (key === "itp") state.type = val;
      else if (key === "ift") state.fileType = normalizeFileType(val);
      else if (key === "ctr") ctrVal = val;
      else if (key === "sur") state.rights = val;
    }

    // Size: tbs isz/islt takes precedence, fall back to standalone imgsz param
    if (iszVal === "lt" && isltVal) {
      state.size = isltVal;
    } else if (iszVal && BASIC_SIZES.has(iszVal)) {
      state.size = iszVal;
    } else {
      const imgsz = url.searchParams.get("imgsz");
      if (imgsz) state.size = imgsz;
    }

    // Aspect ratio: standalone imgar (working on udm=2) takes precedence, fall back to legacy iar
    const imgar = url.searchParams.get("imgar");
    if (imgar) {
      state.aspect = normalizeAspectValue(imgar);
    } else if (iarVal) {
      state.aspect = normalizeAspectValue(iarVal);
    }

    // Color
    if (icVal === "specific" && iscVal) {
      state.color = `specific:${iscVal}`;
    } else if (icVal === "color" || icVal === "gray" || icVal === "trans") {
      state.color = icVal;
    }

    // File type: tbs ift takes precedence, then as_filetype, then filetype: inside q
    if (!state.fileType) {
      const asFt = url.searchParams.get("as_filetype");
      if (asFt) {
        state.fileType = normalizeFileType(asFt);
      } else {
        state.fileType = extractFiletypeFromQuery(url.searchParams.get("q"));
      }
    }

    // Region: standalone cr takes precedence, fall back to tbs ctr
    const cr = url.searchParams.get("cr");
    if (cr) {
      state.region = cr;
    } else if (ctrVal) {
      state.region = ctrVal;
    }

    const keys = ["size", "aspect", "color", "type", "fileType", "region", "rights"];
    for (const k of keys) {
      if (state[k]) state.activeCount += 1;
    }
    state.hasAnyManagedFilter = state.activeCount > 0;
    return state;
  }

  function removeTbsKeys(tokens, keysToRemove) {
    const keySet = new Set(keysToRemove);
    return tokens.filter((t) => {
      const colonIdx = t.indexOf(":");
      if (colonIdx === -1) return true;
      return !keySet.has(t.slice(0, colonIdx));
    });
  }

  function buildUpdatedUrl(action, category = null, value = null) {
    const url = new URL(window.location.href);
    const currentState = getActiveFilterState(url.toString());
    let tokens = parseTbsTokens(url.searchParams.get("tbs"));

    if (action === "clear") {
      tokens = removeTbsKeys(tokens, ["isz", "islt", "iar", "ic", "isc", "itp", "ift", "ctr", "sur"]);
      url.searchParams.delete("imgsz");
      url.searchParams.delete("imgar");
      url.searchParams.delete("as_filetype");
      url.searchParams.delete("cr");

      const q = url.searchParams.get("q");
      if (q && extractFiletypeFromQuery(q)) {
        const cleaned = stripFiletypeFromQuery(q);
        if (cleaned) url.searchParams.set("q", cleaned);
      }
    } else if ((action === "toggle" || action === "set") && category) {
      const nextValue =
        action === "toggle" && currentState[category] === value ? "" : value || "";

      switch (category) {
        case "size":
          tokens = removeTbsKeys(tokens, ["isz", "islt"]);
          url.searchParams.delete("imgsz");
          if (nextValue) {
            if (BASIC_SIZES.has(nextValue)) {
              tokens.push(`isz:${nextValue}`);
            } else {
              tokens.push("isz:lt", `islt:${nextValue}`);
            }
          }
          break;

        case "aspect":
          tokens = removeTbsKeys(tokens, ["iar"]);
          url.searchParams.delete("imgar");
          if (nextValue) {
            // Live-verified: tbs=iar:* is ignored on modern Google Images (udm=2), imgar works reliably
            url.searchParams.set("imgar", nextValue);
          }
          break;

        case "color":
          tokens = removeTbsKeys(tokens, ["ic", "isc"]);
          if (nextValue) {
            if (nextValue.startsWith("specific:")) {
              tokens.push("ic:specific", `isc:${nextValue.slice(9)}`);
            } else {
              tokens.push(`ic:${nextValue}`);
            }
          }
          break;

        case "type":
          tokens = removeTbsKeys(tokens, ["itp"]);
          if (nextValue) {
            tokens.push(`itp:${nextValue}`);
          }
          break;

        case "fileType": {
          tokens = removeTbsKeys(tokens, ["ift"]);
          url.searchParams.delete("as_filetype");
          const q = url.searchParams.get("q");
          if (q && extractFiletypeFromQuery(q)) {
            const cleaned = stripFiletypeFromQuery(q);
            if (cleaned) url.searchParams.set("q", cleaned);
          }
          if (nextValue) {
            // Live-verified: tbs=ift:* keeps q clean AND makes RAW (ift:craw) actually return results
            tokens.push(`ift:${nextValue}`);
          }
          break;
        }

        case "region":
          tokens = removeTbsKeys(tokens, ["ctr"]);
          url.searchParams.delete("cr");
          if (nextValue) {
            url.searchParams.set("cr", nextValue);
          }
          break;

        case "rights":
          tokens = removeTbsKeys(tokens, ["sur"]);
          if (nextValue) {
            tokens.push(`sur:${nextValue}`);
          }
          break;

        default:
          return url.toString();
      }
    } else {
      return url.toString();
    }

    if (tokens.length > 0) {
      url.searchParams.set("tbs", tokens.join(","));
    } else {
      url.searchParams.delete("tbs");
    }

    return url.toString();
  }

  function navigateToUrl(nextUrl) {
    closePopover(false);
    if (nextUrl && nextUrl !== window.location.href) {
      window.location.assign(nextUrl);
    }
  }

  function parseRgb(bg) {
    if (!bg) return null;
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!match) return null;
    const alpha = match[4] !== undefined ? Number(match[4]) : 1;
    if (alpha === 0) return null;
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }

  function detectTheme() {
    const probes = [document.body, document.documentElement];
    for (const el of probes) {
      if (!el) continue;
      const rgb = parseRgb(window.getComputedStyle(el).backgroundColor);
      if (rgb) {
        const luminance = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
        return luminance < 128 ? "dark" : "light";
      }
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function isElementVisible(el) {
    if (!el || !el.parentElement) return false;
    if (typeof el.getBoundingClientRect === "function") {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    }
    return (el.offsetHeight || 0) > 0;
  }

  function findCategoryNav() {
    const candidates = document.querySelectorAll
      ? Array.from(document.querySelectorAll('div[role="navigation"]'))
      : [];
    for (const nav of candidates) {
      if (!isElementVisible(nav)) continue;
      if (
        nav.querySelector &&
        (nav.querySelector('[role="list"]') ||
          nav.querySelector('[role="listitem"]') ||
          nav.querySelector("#hdtb-tls"))
      ) {
        return nav;
      }
    }
    return candidates.find(isElementVisible) || null;
  }

  function findInsertionTarget() {
    const nav = findCategoryNav();
    const viewportW = window.innerWidth || 1280;

    // 1. Modern Google Images: insert directly below the FULL-WIDTH category row wrapper
    //    (Never insert after div[role="navigation"] itself — that drops the bar into Google's narrow CSS Grid left gutter!)
    if (nav) {
      const fbCnt = nav.closest && nav.closest('[data-st-cnt="fb"], [data-st-tgt="fb"]');
      if (fbCnt && fbCnt.parentElement && isElementVisible(fbCnt)) {
        return { mode: "after", anchor: fbCnt, nav };
      }

      let curr = nav;
      while (curr && curr !== document.body && curr !== document.documentElement) {
        const rect = curr.getBoundingClientRect ? curr.getBoundingClientRect() : null;
        if (rect && rect.width >= viewportW * 0.85 && curr.parentElement && curr.id !== "cnt" && curr.id !== "main") {
          return { mode: "after", anchor: curr, nav };
        }
        if (curr.parentElement && (curr.parentElement.id === "cnt" || curr.parentElement.id === "main")) {
          return { mode: "after", anchor: curr, nav };
        }
        curr = curr.parentElement;
      }
    }

    // 2. Clean full-width fallback right before main results wrapper
    const rcnt = document.querySelector("#rcnt");
    if (rcnt && rcnt.parentElement) {
      return { mode: "before", anchor: rcnt, nav };
    }

    // 3. Legacy Google Images containers (only if visible AND full-width)
    const afterSelectors = ["#extabar", "#appbar", "#hdtb"];
    for (const selector of afterSelectors) {
      const el = document.querySelector(selector);
      if (!isElementVisible(el)) continue;
      if (el.getBoundingClientRect) {
        const rect = el.getBoundingClientRect();
        if (rect.width < viewportW * 0.7) continue;
      }
      return { mode: "after", anchor: el, nav };
    }

    const beforeSelectors = ["#islmp", "#rso", "#search"];
    for (const selector of beforeSelectors) {
      const el = document.querySelector(selector);
      if (el && el.parentElement) {
        return { mode: "before", anchor: el, nav };
      }
    }

    return null;
  }

  function computeAlignLeft(nav) {
    const targetNav = nav || findCategoryNav();
    if (!targetNav || typeof targetNav.getBoundingClientRect !== "function") {
      return 20;
    }

    const viewportW = window.innerWidth || 1280;
    const navRect = targetNav.getBoundingClientRect();
    let left = navRect.left;

    // Prefer exact left edge of the first visible tab link inside nav (aligned directly under tab text)
    if (targetNav.querySelector) {
      const firstTab = targetNav.querySelector('[role="list"] [role="listitem"] a, [role="list"] [role="listitem"]');
      if (firstTab && typeof firstTab.getBoundingClientRect === "function") {
        const tabRect = firstTab.getBoundingClientRect();
        if (tabRect.width > 0 && tabRect.left >= 0 && tabRect.left < viewportW * 0.4) {
          left = tabRect.left;
        }
      }
    }

    if (!Number.isFinite(left) || left < 16) return 16;
    const maxIndent = Math.max(16, Math.min(360, Math.floor(viewportW * 0.28)));
    return Math.round(Math.min(left, maxIndent));
  }

  function syncAlignment(bar, nav) {
    const nextLeft = computeAlignLeft(nav);
    if (nextLeft !== lastAlignLeft && bar.style && typeof bar.style.setProperty === "function") {
      lastAlignLeft = nextLeft;
      bar.style.setProperty("--giqf-align-left", `${nextLeft}px`);
    }
    if (typeof ResizeObserver === "function" && nav && nav !== observedNavEl) {
      if (!resizeObserver) {
        resizeObserver = new ResizeObserver(() => {
          const existing = document.getElementById(BAR_ID);
          if (existing) syncAlignment(existing, observedNavEl);
          if (openDropdownId) positionOpenPopover();
        });
      }
      if (observedNavEl) {
        try { resizeObserver.unobserve(observedNavEl); } catch {}
      }
      observedNavEl = nav;
      try { resizeObserver.observe(nav); } catch {}
    }
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function createColorSwatch(option, large = false) {
    if (!option || (!option.hex && !option.icon)) return null;
    const wrap = document.createElement("span");
    wrap.className = large ? "giqf-swatch giqf-swatch-lg" : "giqf-swatch";
    wrap.setAttribute("aria-hidden", "true");

    if (option.hex) {
      if (wrap.style) wrap.style.backgroundColor = option.hex;
      return wrap;
    }

    if (typeof document.createElementNS !== "function") {
      if (wrap.style) {
        wrap.style.backgroundColor = option.icon === "bw" ? "#808080" : option.icon === "full" ? "#4285f4" : "#d2d2d2";
      }
      return wrap;
    }

    const svg = createSvgEl("svg", { viewBox: "0 0 16 16", class: "giqf-swatch-svg" });
    if (option.icon === "full") {
      svg.appendChild(createSvgEl("rect", { x: 0, y: 0, width: 8, height: 8, fill: "#ea4335" }));
      svg.appendChild(createSvgEl("rect", { x: 8, y: 0, width: 8, height: 8, fill: "#4285f4" }));
      svg.appendChild(createSvgEl("rect", { x: 0, y: 8, width: 8, height: 8, fill: "#fbbc04" }));
      svg.appendChild(createSvgEl("rect", { x: 8, y: 8, width: 8, height: 8, fill: "#34a853" }));
    } else if (option.icon === "bw") {
      svg.appendChild(createSvgEl("rect", { x: 0, y: 0, width: 8, height: 8, fill: "#000000" }));
      svg.appendChild(createSvgEl("rect", { x: 8, y: 0, width: 8, height: 8, fill: "#888888" }));
      svg.appendChild(createSvgEl("rect", { x: 0, y: 8, width: 8, height: 8, fill: "#cccccc" }));
      svg.appendChild(createSvgEl("rect", { x: 8, y: 8, width: 8, height: 8, fill: "#ffffff" }));
    } else if (option.icon === "trans") {
      svg.appendChild(createSvgEl("rect", { x: 0, y: 0, width: 16, height: 16, fill: "#ffffff" }));
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 4; c += 1) {
          if ((r + c) % 2 === 0) {
            svg.appendChild(createSvgEl("rect", { x: c * 4, y: r * 4, width: 4, height: 4, fill: "#bdbdbd" }));
          }
        }
      }
    }
    wrap.appendChild(svg);
    return wrap;
  }

  function ensurePortal() {
    let portal = document.getElementById(PORTAL_ID);
    if (!portal && document.body) {
      portal = document.createElement("div");
      portal.id = PORTAL_ID;
      document.body.appendChild(portal);
    }
    return portal;
  }

  function positionOpenPopover() {
    const portal = document.getElementById(PORTAL_ID);
    if (!portal || !openTriggerEl) return;
    const popover = portal.querySelector ? portal.querySelector(".giqf-popover") : null;
    if (!popover || typeof openTriggerEl.getBoundingClientRect !== "function") return;

    const triggerRect = openTriggerEl.getBoundingClientRect();
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;

    if (triggerRect.bottom < 0 || triggerRect.top > vh) {
      closePopover(false);
      return;
    }

    const popRect = popover.getBoundingClientRect ? popover.getBoundingClientRect() : { width: 220, height: 240 };
    const popW = popRect.width || 220;
    const popH = Math.min(popRect.height || 240, 360);

    let left = triggerRect.left;
    if (left + popW > vw - 8) {
      left = Math.max(8, vw - popW - 8);
    }
    if (left < 8) left = 8;

    let top = triggerRect.bottom + 6;
    if (top + popH > vh - 8 && triggerRect.top - popH - 6 > 8) {
      top = triggerRect.top - popH - 6;
    }

    if (popover.style) {
      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.round(top)}px`;
    }
  }

  function closePopover(restoreFocus = false) {
    const portal = document.getElementById(PORTAL_ID);
    if (portal) {
      portal.textContent = "";
    }
    const prevTrigger = openTriggerEl;
    if (prevTrigger) {
      prevTrigger.setAttribute("aria-expanded", "false");
    }
    openDropdownId = null;
    openTriggerEl = null;
    focusedOptionIndex = -1;

    if (restoreFocus && prevTrigger && typeof prevTrigger.focus === "function") {
      prevTrigger.focus();
    }
  }

  function renderOptionList(listEl, def, activeVal, queryText) {
    listEl.textContent = "";
    const needle = (queryText || "").trim().toLowerCase();
    const filtered = needle
      ? def.options.filter((opt) =>
          (opt.searchText || opt.label.toLowerCase()).includes(needle)
        )
      : def.options;

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "giqf-empty";
      empty.textContent = "No matching regions";
      listEl.appendChild(empty);
      return [];
    }

    const rendered = [];
    for (let i = 0; i < filtered.length; i += 1) {
      const opt = filtered[i];
      const isSelected = (activeVal || "") === opt.value;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "giqf-option";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(isSelected));
      btn.dataset.optionValue = opt.value;

      if (isSelected) btn.classList.add("giqf-selected");

      const main = document.createElement("span");
      main.className = "giqf-option-main";

      if (def.id === "color") {
        const swatch = createColorSwatch(opt, true);
        if (swatch) main.appendChild(swatch);
      }

      const txt = document.createElement("span");
      txt.className = "giqf-option-text";
      txt.textContent = opt.label;
      main.appendChild(txt);
      btn.appendChild(main);

      if (isSelected) {
        const check = document.createElement("span");
        check.className = "giqf-check";
        check.setAttribute("aria-hidden", "true");
        check.textContent = "✓";
        btn.appendChild(check);
      }

      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const nextUrl = buildUpdatedUrl("set", def.id, opt.value);
        navigateToUrl(nextUrl);
      });

      btn.addEventListener("mouseenter", () => {
        setFocusedOption(rendered, i);
      });

      listEl.appendChild(btn);
      rendered.push({ btn, opt });
    }

    return rendered;
  }

  function setFocusedOption(rendered, idx) {
    if (!rendered || rendered.length === 0) return;
    const clamped = Math.max(0, Math.min(idx, rendered.length - 1));
    if (focusedOptionIndex >= 0 && rendered[focusedOptionIndex]) {
      rendered[focusedOptionIndex].btn.classList.remove("giqf-focused");
    }
    focusedOptionIndex = clamped;
    const target = rendered[clamped].btn;
    target.classList.add("giqf-focused");
    if (typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ block: "nearest" });
    }
  }

  function openDropdown(def, triggerBtn) {
    if (openDropdownId === def.id) {
      closePopover(false);
      return;
    }

    closePopover(false);
    const portal = ensurePortal();
    if (!portal) return;

    openDropdownId = def.id;
    openTriggerEl = triggerBtn;
    triggerBtn.setAttribute("aria-expanded", "true");

    const state = getActiveFilterState();
    const activeVal = state[def.id] || "";

    const popover = document.createElement("div");
    popover.className = "giqf-popover";
    popover.setAttribute("role", "listbox");
    popover.setAttribute("aria-label", def.title);
    popover.dataset.giqfTheme = detectTheme();

    let rendered = [];
    const listEl = document.createElement("div");
    listEl.className = "giqf-popover-list";

    let searchInput = null;
    if (def.searchable) {
      const searchWrap = document.createElement("div");
      searchWrap.className = "giqf-popover-search-wrap";

      searchInput = document.createElement("input");
      searchInput.type = "search";
      searchInput.className = "giqf-popover-search";
      searchInput.placeholder = "Search country or code…";
      searchInput.setAttribute("aria-label", "Search regions");
      searchInput.setAttribute("autocomplete", "off");
      searchInput.setAttribute("spellcheck", "false");

      searchInput.addEventListener("input", () => {
        focusedOptionIndex = -1;
        rendered = renderOptionList(listEl, def, activeVal, searchInput.value);
      });

      searchInput.addEventListener("keydown", (ev) => {
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          setFocusedOption(rendered, focusedOptionIndex + 1);
        } else if (ev.key === "ArrowUp") {
          ev.preventDefault();
          setFocusedOption(rendered, focusedOptionIndex <= 0 ? 0 : focusedOptionIndex - 1);
        } else if (ev.key === "Enter") {
          ev.preventDefault();
          const pick = rendered[focusedOptionIndex >= 0 ? focusedOptionIndex : 0];
          if (pick) {
            navigateToUrl(buildUpdatedUrl("set", def.id, pick.opt.value));
          }
        } else if (ev.key === "Escape") {
          ev.preventDefault();
          closePopover(true);
        }
      });

      searchWrap.appendChild(searchInput);
      popover.appendChild(searchWrap);
    }

    rendered = renderOptionList(listEl, def, activeVal, "");
    popover.appendChild(listEl);

    popover.addEventListener("keydown", (ev) => {
      if (ev.target === searchInput) return;
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        setFocusedOption(rendered, focusedOptionIndex + 1);
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        setFocusedOption(rendered, focusedOptionIndex <= 0 ? 0 : focusedOptionIndex - 1);
      } else if (ev.key === "Enter" || ev.key === " ") {
        if (focusedOptionIndex >= 0 && rendered[focusedOptionIndex]) {
          ev.preventDefault();
          navigateToUrl(buildUpdatedUrl("set", def.id, rendered[focusedOptionIndex].opt.value));
        }
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        closePopover(true);
      }
    });

    portal.appendChild(popover);
    positionOpenPopover();

    const activeIdx = rendered.findIndex((r) => r.opt.value === activeVal);
    if (activeIdx >= 0 && typeof rendered[activeIdx].btn.scrollIntoView === "function") {
      rendered[activeIdx].btn.scrollIntoView({ block: "nearest" });
    }

    if (searchInput && typeof searchInput.focus === "function") {
      searchInput.focus({ preventScroll: true });
    } else if (typeof popover.focus === "function") {
      popover.tabIndex = -1;
      popover.focus({ preventScroll: true });
    }
  }

  function createDivider() {
    const divider = document.createElement("span");
    divider.className = "giqf-divider";
    divider.setAttribute("aria-hidden", "true");
    return divider;
  }

  function createFilterBar() {
    const bar = document.createElement("div");
    bar.id = BAR_ID;
    bar.className = "giqf-bar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Google Images Quick Filters");

    const chipsWrap = document.createElement("div");
    chipsWrap.className = "giqf-chips";

    // 1. Quick 1-click pills
    for (const pill of QUICK_PILLS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "giqf-chip";
      btn.dataset.filterCategory = pill.category;
      btn.dataset.filterValue = pill.value;
      btn.title = pill.title;
      btn.textContent = pill.label;
      btn.setAttribute("aria-pressed", "false");

      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const nextUrl = buildUpdatedUrl("toggle", pill.category, pill.value);
        navigateToUrl(nextUrl);
      });

      chipsWrap.appendChild(btn);
    }

    chipsWrap.appendChild(createDivider());

    // 2. Advanced Image Search dropdown chips
    for (const def of DROPDOWNS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "giqf-chip giqf-chip-dropdown";
      btn.dataset.dropdownId = def.id;
      btn.title = def.title;
      btn.setAttribute("aria-haspopup", "listbox");
      btn.setAttribute("aria-expanded", "false");

      const swatchSlot = document.createElement("span");
      swatchSlot.className = "giqf-chip-swatch-slot";
      btn.appendChild(swatchSlot);

      const labelEl = document.createElement("span");
      labelEl.className = "giqf-chip-label";
      labelEl.textContent = def.label;
      btn.appendChild(labelEl);

      const caret = document.createElement("span");
      caret.className = "giqf-caret";
      caret.setAttribute("aria-hidden", "true");
      btn.appendChild(caret);

      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openDropdown(def, btn);
      });

      chipsWrap.appendChild(btn);
    }

    chipsWrap.appendChild(createDivider());

    // 3. Clear Filters button
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "giqf-chip giqf-chip-clear";
    clearBtn.dataset.action = "clear";
    clearBtn.title = "Clear all quick & advanced image filters (keeps search query and time filter)";
    clearBtn.textContent = "Clear";

    clearBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (clearBtn.disabled) return;
      const nextUrl = buildUpdatedUrl("clear");
      navigateToUrl(nextUrl);
    });

    chipsWrap.appendChild(clearBtn);
    bar.appendChild(chipsWrap);

    return bar;
  }

  function syncBarState(bar, nav) {
    const state = getActiveFilterState();
    const theme = detectTheme();
    if (bar.dataset.giqfTheme !== theme) {
      bar.dataset.giqfTheme = theme;
    }

    const portal = document.getElementById(PORTAL_ID);
    const openPop = portal && portal.querySelector ? portal.querySelector(".giqf-popover") : null;
    if (openPop && openPop.dataset.giqfTheme !== theme) {
      openPop.dataset.giqfTheme = theme;
    }

    // Sync quick pills
    const quickButtons = bar.querySelectorAll("button.giqf-chip[data-filter-category]");
    for (const btn of quickButtons) {
      const cat = btn.dataset.filterCategory;
      const val = btn.dataset.filterValue;
      const isActive = state[cat] === val;
      btn.classList.toggle("giqf-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    }

    // Sync dropdown chips
    const ddButtons = bar.querySelectorAll("button.giqf-chip[data-dropdown-id]");
    for (const btn of ddButtons) {
      const id = btn.dataset.dropdownId;
      const def = DROPDOWNS.find((d) => d.id === id);
      if (!def) continue;

      const activeVal = state[id] || "";
      const matchedOpt = activeVal ? def.options.find((o) => o.value === activeVal) : null;
      const isActive = Boolean(activeVal);

      btn.classList.toggle("giqf-active", isActive);
      const labelEl = btn.querySelector ? btn.querySelector(".giqf-chip-label") : null;
      if (labelEl) {
        if (matchedOpt) {
          labelEl.textContent = matchedOpt.shortLabel;
        } else if (activeVal) {
          labelEl.textContent = activeVal.replace(/^country/, "");
        } else {
          labelEl.textContent = def.label;
        }
      }

      if (id === "color") {
        const slot = btn.querySelector ? btn.querySelector(".giqf-chip-swatch-slot") : null;
        if (slot) {
          slot.textContent = "";
          const swatch = matchedOpt ? createColorSwatch(matchedOpt, false) : null;
          if (swatch) {
            slot.appendChild(swatch);
            if (slot.style) slot.style.display = "inline-flex";
          } else if (slot.style) {
            slot.style.display = "none";
          }
        }
      }
    }

    const clearBtn = bar.querySelector('button[data-action="clear"]');
    if (clearBtn) {
      clearBtn.disabled = !state.hasAnyManagedFilter;
      clearBtn.classList.toggle("giqf-disabled", !state.hasAnyManagedFilter);
      clearBtn.textContent = state.activeCount > 0 ? `Clear (${state.activeCount})` : "Clear";
    }

    syncAlignment(bar, nav);
  }

  function ensureFilterBar() {
    const existing = document.getElementById(BAR_ID);

    if (!isGoogleImagesPage()) {
      closePopover(false);
      if (existing) existing.remove();
      lastAlignLeft = -1;
      return;
    }

    const nav = findCategoryNav();
    if (existing && document.contains(existing)) {
      syncBarState(existing, nav);
      return;
    }

    const target = findInsertionTarget();
    if (!target) return;

    const bar = createFilterBar();
    if (target.mode === "after") {
      target.anchor.insertAdjacentElement("afterend", bar);
    } else {
      target.anchor.insertAdjacentElement("beforebegin", bar);
    }

    syncBarState(bar, target.nav || nav);
  }

  function scheduleSync() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      ensureFilterBar();
    });
  }

  function checkUrlChange() {
    if (window.location.href !== lastUrl) {
      lastUrl = window.location.href;
      closePopover(false);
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

  function isOwnElement(node) {
    if (!(node instanceof Element)) return false;
    return Boolean(node.closest(`#${BAR_ID}, #${PORTAL_ID}`));
  }

  function init() {
    ensureFilterBar();

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (isOwnElement(mutation.target)) continue;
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

    window.addEventListener("popstate", () => {
      closePopover(false);
      scheduleSync();
    });
    window.addEventListener("hashchange", () => {
      closePopover(false);
      scheduleSync();
    });

    window.addEventListener("resize", () => {
      const existing = document.getElementById(BAR_ID);
      if (existing) syncAlignment(existing, findCategoryNav());
      if (openDropdownId) positionOpenPopover();
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (openDropdownId) positionOpenPopover();
    }, { passive: true, capture: true });

    document.addEventListener("click", (ev) => {
      if (!openDropdownId) return;
      if (ev.target instanceof Element && ev.target.closest(`#${PORTAL_ID}, #${BAR_ID}`)) {
        return;
      }
      closePopover(false);
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && openDropdownId) {
        closePopover(true);
      }
    });

    if (window.navigation && typeof window.navigation.addEventListener === "function") {
      window.navigation.addEventListener("navigatesuccess", () => {
        closePopover(false);
        scheduleSync();
      });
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
