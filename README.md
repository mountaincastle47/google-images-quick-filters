<div align="center">
  <h1>Google Images Quick Filters</h1>
  <p><b>Lightweight Manifest V3 browser extension that restores quick filter pills (HD, Tall, Square, Wide, Panoramic) and adds all Google Advanced Image Search filters in a single aligned bar.</b></p>

  <p>
    <a href="https://github.com/mountaincastle47/google-images-quick-filters/releases/latest">
      <img src="https://img.shields.io/github/v/release/mountaincastle47/google-images-quick-filters?label=Download%20Extension&style=for-the-badge&color=44cc11" alt="Download Latest Release" />
    </a>
    <img src="https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Manifest V3" />
    <img src="https://img.shields.io/badge/Browser-Chrome%20%7C%20Edge%20%7C%20Brave-0078d4?style=for-the-badge" alt="Chromium Browsers" />
    <img src="https://img.shields.io/badge/License-GPL--3.0-blue?style=for-the-badge" alt="GPL-3.0 License" />
  </p>

  <p>
    <a href="https://buymeacoffee.com/fdjs3tizpw">
      <img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee" />
    </a>
  </p>
</div>

---

## Features

- **Single-Row Horizontal Alignment:** Sits directly below Google's category bar (`All | Images | Videos | ...`) in a full-width, non-wrapping row aligned to the left edge of the first visible tab (with smooth horizontal scroll on narrow windows).
- **Quick 1-Click Pills:** Instant toggles for **HD**, **Tall**, **Square**, **Wide**, and **Panoramic**.
- **All Google Advanced Image Search Filters:** Compact dropdown chips for **Size** (18 options), **Color** (16 options with swatches & icons), **Type** (6 options), **File** (9 options), **Region** (all 237 countries with instant search), and **Rights** (3 options).
- **Live-Verified Google Images Parameters:** Uses the parameters modern Google Images (`udm=2`) actually honors — e.g. `imgar` for aspect ratios (where legacy `tbs=iar:*` is ignored) and `tbs=ift:*` for file formats (keeping `q` clean and fixing RAW results via `ift:craw`).
- **Non-Destructive Updates & Active Sync:** Preserves your search query (`q`) and unrelated `tbs` filters (like time range `qdr:*`), syncs active states from both modern and legacy query params (`tbs`, `imgsz`, `imgar`, `as_filetype`, `filetype:`, `cr`), and shows an active filter count on **Clear**.
- **Theme-Matched UI & Portal Popovers:** Matches Google's rendered light and dark palettes; dropdown menus render in a fixed portal so they are never clipped by scrolling.
- **Accessible & Keyboard-Friendly:** Supports `Escape`, arrow keys, `Enter`, `aria-pressed`, `aria-expanded`, `role="toolbar"`, and `role="listbox"`.
- **Zero Permissions & Zero Dependencies:** Pure Manifest V3 content script matching only `https://www.google.com/search*` and `https://google.com/search*` when `udm=2` or `tbm=isch` is present.

---

## Filters

### Quick Pills

| Chip | Parameter | Behavior |
|---|---|---|
| **HD** | `tbs=isz:l` | Toggles Large / HD images independently (synced with **Size**) |
| **Tall** | `imgar=t\|xt` | Filters to tall / portrait images |
| **Square** | `imgar=s` | Filters to square images |
| **Wide** | `imgar=w` | Filters to wide / landscape images |
| **Panoramic** | `imgar=xw` | Filters to panoramic / extra-wide images |

### Advanced Image Search Dropdowns

| Dropdown | Parameter | Options |
|---|---|---|
| **Size** | `tbs=isz:l/m/i` or `isz:lt,islt:*` | Any size, Large (HD), Medium, Icon, ≥ 400×300, ≥ 640×480, ≥ 800×600, ≥ 1024×768, ≥ 2 MP … ≥ 70 MP |
| **Color** | `tbs=ic:*` / `ic:specific,isc:*` | Any color, Full color, Black & white, Transparent, Red, Orange, Yellow, Green, Teal, Blue, Purple, Pink, White, Grey, Black, Brown |
| **Type** | `tbs=itp:*` | Any type, Face, Photo, Clip art, Line drawing, Animated (GIF) |
| **File** | `tbs=ift:*` | Any format, JPG, GIF, PNG, BMP, SVG, WEBP, ICO, RAW (`craw`) |
| **Region** | `cr=countryXX` | Any region + all 237 countries/regions (searchable by name or ISO code) |
| **Rights** | `tbs=sur:*` | All usage rights, Creative Commons licenses, Commercial & other licenses |
| **Clear** | *(clears managed params)* | Removes all quick & advanced filters while preserving `q` and unrelated `tbs` tokens (e.g., `qdr:*`) |

---

## Install (Load Unpacked)

### From Release ZIP (recommended)
1. Download **`google-images-quick-filters-v<version>.zip`** from the **[Latest Release](https://github.com/mountaincastle47/google-images-quick-filters/releases/latest)**.
2. Extract the archive to a permanent folder.
3. Open your browser's extensions page:
   - **Chrome:** `chrome://extensions/`
   - **Edge:** `edge://extensions/`
   - **Brave:** `brave://extensions/`
4. Enable **Developer mode**.
5. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
6. Open Google Images (e.g., `https://www.google.com/search?q=wallpapers&udm=2`).

> **Updating from v1.0.0?** Replace the extracted files (or pull latest from git) and click the **Reload** button on the extension card in `edge://extensions/` or `chrome://extensions/`.

### From Source
```bash
git clone https://github.com/mountaincastle47/google-images-quick-filters.git
```
Load the cloned directory via **Load unpacked** as shown above.

---

## Project Structure

```text
google-images-quick-filters/
├── manifest.json         # Manifest V3 definition (zero extra permissions)
├── content.js            # Filter bar injection, portal dropdowns, URL state & observers
├── styles.css            # Google-native light/dark single-row pill & popover styling
├── tests/
│   └── smoke.test.js     # Zero-dependency Node.js manifest & full filter-logic tests
├── CHANGELOG.md
└── LICENSE               # GNU GPLv3
```

---

## Verification

Run the built-in smoke tests (requires Node.js 18+):

```bash
node --check content.js
node tests/smoke.test.js
```

---

## License

This project is licensed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE) for details.
