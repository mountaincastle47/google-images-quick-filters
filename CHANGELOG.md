# Changelog

## v2.0.0 — Alignment Fix, Working Aspect Ratios & Full Advanced Image Search
### Fixed
- **Horizontal Alignment & Single-Row Layout:** Inserted the filter bar below Google's full-width category row (`[data-st-cnt="fb"]`) instead of inside its CSS Grid left gutter (`div[role="navigation"]`), eliminating flush-left 3-row wrapping. The bar now stays on one crisp horizontal row aligned dynamically to the first visible category tab (with smooth horizontal scroll on narrow viewports).
- **Broken Aspect Ratio Filters on `udm=2`:** Replaced dead `tbs=iar:*` tokens (which modern Google Images ignores) with live-verified `imgar` query parameters (`imgar=t|xt`, `imgar=s`, `imgar=w`, `imgar=xw`). Legacy `iar:*` and `imgar=t` are still parsed when reading active state.
- **File Format Filtering & RAW Bug:** Switched file type updates to `tbs=ift:*`, keeping the search query (`q`) clean (no `filetype:` injection) and making **RAW** (`ift:craw`) return results instead of 0. Automatically strips `filetype:` from `q` when changing or clearing file type.
- **Dark Mode Accuracy:** Improved background luminance probe to skip transparent elements so Google's `#22242a` dark theme and light theme are always matched accurately for both pills and dropdown menus.

### Added
- **All Google Advanced Image Search Filters** (`google.com/advanced_search?udm=2`):
  - **Size** dropdown (18 options: Any size, Large/HD, Medium, Icon, 400×300–1024×768, 2 MP–70 MP), synced with the **HD** quick pill.
  - **Color** dropdown (16 options: Any color, Full color, Black & white, Transparent SVG icons, and 12 exact color swatches with inline chip preview).
  - **Type** dropdown (6 options: Any type, Face, Photo, Clip art, Line drawing, Animated/GIF).
  - **File** dropdown (9 options: Any format, JPG, GIF, PNG, BMP, SVG, WEBP, ICO, RAW).
  - **Region** dropdown (all 237 countries/regions extracted from Google Advanced Image Search) with built-in instant search by name or ISO code.
  - **Rights** dropdown (3 options: All usage rights, Creative Commons licenses, Commercial & other licenses).
- **Portal Dropdowns & Keyboard Navigation:** Fixed-position `#giqf-popover-portal` menus prevent clipping, auto-clamp to viewport edges, flip upward near the bottom, and support `ArrowUp`/`ArrowDown`/`Enter`/`Escape`.
- **Active Filter Count:** **Clear** button displays the count of active managed filters (e.g., `Clear (3)`) and disables itself when none are active.
- **Expanded Smoke Tests:** Full coverage of all 7 categories, legacy param parsing, `filetype:` cleanup, region search, theme detection, and viewport alignment clamping.

## v1.0.0 — Initial Release
- Added Manifest V3 extension (`manifest.json`, `content.js`, `styles.css`) targeting Google Images search result pages (`udm=2` and `tbm=isch`).
- Added toggleable **HD** (`isz:l`), **Tall** (`iar:t`), **Square** (`iar:s`), **Wide** (`iar:w`), **Panoramic** (`iar:xw`), and **Clear Filters** chips.
- Preserved `q` and unrelated `tbs` parameters (e.g., color, time) when updating filters; allowed **HD** to stay active alongside one aspect ratio filter.
- Added active-chip state syncing from the URL, automatic light/dark theme detection, and `MutationObserver` + navigation listeners for SPA persistence.
- Added zero-dependency Node.js smoke tests and GitHub Actions CI + release artifact packaging.
