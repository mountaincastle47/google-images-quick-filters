<div align="center">
  <h1>Google Images Quick Filters</h1>
  <p><b>Lightweight Manifest V3 browser extension that restores quick filter pills (HD, Tall, Square, Wide, Panoramic) on Google Images search results.</b></p>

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

- **Native-Looking Filter Bar:** Injects a clean row of toggleable pill chips right below Google's filter/app bar (with automatic fallback above the results grid).
- **Theme-Matched UI:** Detects Google's rendered light or dark background luminance (with `prefers-color-scheme` fallback) so chips always blend in natively.
- **Non-Destructive `tbs` Updates:** Modifies only `isz` and `iar` query tokens without wiping out your search query (`q`) or other active filters (color, time, usage rights, etc.).
- **Combinable Filters:** Keep **HD** (`isz:l`) active alongside any single aspect ratio chip (e.g., `tbs=isz:l,iar:w`).
- **Accurate Active State & Clear Button:** Highlights active chips directly from the current URL on load; **Clear Filters** removes only `isz` and `iar` values and disables itself when none are active.
- **SPA & Dynamic Page Persistence:** Uses a `MutationObserver`, patched `history.pushState`/`replaceState`, `popstate`, `hashchange`, and the Navigation API so the bar reliably stays present across Google searches.
- **Zero Permissions & Zero Dependencies:** Pure Manifest V3 content script matching only `https://www.google.com/search*` and `https://google.com/search*` when `udm=2` or `tbm=isch` is present.

---

## Quick Filter Chips

| Chip | `tbs` Parameter | Behavior |
|---|---|---|
| **HD** | `isz:l` | Toggles large/HD images independently of aspect ratio |
| **Tall** | `iar:t` | Filters to tall/portrait images |
| **Square** | `iar:s` | Filters to square images |
| **Wide** | `iar:w` | Filters to wide/landscape images |
| **Panoramic** | `iar:xw` | Filters to panoramic/extra-wide images |
| **Clear Filters** | *(removes `isz:*` & `iar:*`)* | Clears size & aspect ratio filters while keeping other `tbs` tokens |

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
├── content.js            # Filter bar injection, tbs state management, SPA/theme observers
├── styles.css            # Google-style light/dark pill styling
├── tests/
│   └── smoke.test.js     # Zero-dependency Node.js manifest & filter-logic tests
├── CHANGELOG.md
└── LICENSE               # GNU GPLv3
```

---

## Verification

Run the built-in smoke test (requires Node.js 18+):

```bash
node --check content.js
node tests/smoke.test.js
```

---

## License

This project is licensed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE) for details.
