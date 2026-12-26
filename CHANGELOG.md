# Changelog

## v1.0.0 — Initial Release
- Added Manifest V3 extension (`manifest.json`, `content.js`, `styles.css`) targeting Google Images search result pages (`udm=2` and `tbm=isch`).
- Added toggleable **HD** (`isz:l`), **Tall** (`iar:t`), **Square** (`iar:s`), **Wide** (`iar:w`), **Panoramic** (`iar:xw`), and **Clear Filters** chips.
- Preserved `q` and unrelated `tbs` parameters (e.g., color, time) when updating filters; allowed **HD** to stay active alongside one aspect ratio filter.
- Added active-chip state syncing from the URL, automatic light/dark theme detection, and `MutationObserver` + navigation listeners for SPA persistence.
- Added zero-dependency Node.js smoke tests and GitHub Actions CI + release artifact packaging.
