# ND Suites by Sagar — Asset Register (Phase 1)

This register tracks every required visual, video, and brand asset, its canonical path under `public/`, and its verified status in Phase 1.

## 1. Brand Assets

| Asset | Expected Path | Dimensions / Format | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Primary Logo | `public/images/brand/nd-suites-logo.png` | PNG (converted from supplied JPEG) | **Supplied & Ready** | Sourced from client WhatsApp logo image; black background blends seamlessly with `#080808` header/footer. Transparent PNG vector/master recommended before Phase 2 print/light surfaces. |
| Site Favicon / App Icon | `src/app/icon.png` (or `public/favicon.ico`) | PNG icon | **Derived from Logo** | Derived from supplied ND monogram crest for browser tab & metadata. |

## 2. Hero Videos & Poster Fallbacks

| Asset | Expected Path | Specification | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Desktop Hero Video | `public/videos/nd-suites-hero-desktop.mp4` | `1920x1080` (16:9), H.264, 24fps, 10.0s, ~8.14 MB | **Supplied & Ready** | Loaded only on viewports `>= 768px` (and when reduced motion is not active). |
| Mobile Hero Video | `public/videos/nd-suites-hero-mobile.mp4` | `1080x1920` (9:16), H.264, 24fps, 10.0s, ~8.11 MB | **Supplied & Ready** | Loaded only on viewports `< 768px` (and when reduced motion is not active). |
| Desktop Hero Poster | `public/images/posters/hero-desktop-poster.webp` | `1920x1080` WebP (~130 KB) | **Generated from Desktop Video** | Extracted representative exterior frame for instant paint, autoplay fallback, and reduced-motion fallback. |
| Mobile Hero Poster | `public/images/posters/hero-mobile-poster.webp` | `1080x1920` WebP (~155 KB) | **Generated from Mobile Video** | Extracted representative portrait entrance frame for instant paint, autoplay fallback, and reduced-motion fallback. |

## 3. Hotel Photography (Phase 2+ Asset Folders Prepared)

All hotel photography folders are scaffolded under `public/images/hotel/` and intentionally contain **no invented or placeholder stock photos**.

| Category | Directory Path | Status | Phase Required |
| :--- | :--- | :--- | :--- |
| Exterior | `public/images/hotel/exterior/` | **Staged (`exterior-01.webp` from supplied tour video) — Add Full Photo Set** | Phase 2 / 3 |
| Reception | `public/images/hotel/reception/` | **Staged (`reception-01.webp` tour frame + `reception-02.webp` preview) — Replace/Expand with Client Photos** | Phase 2 / 3 |
| Lobby | `public/images/hotel/lobby/` | **Staged (`lobby-01.webp` from supplied tour video) — Add Full Photo Set** | Phase 2 / 3 |
| Suite Rooms (4 Rooms) | `public/images/hotel/rooms/suites/` | **Temporary AI Preview Placeholders (`suite-01.webp`, `suite-02.webp`, `suite-03.webp`, `suite-04.webp`) — Replace with Client Photos** | Phase 2 / Pre-launch |
| Business Twin Rooms (3 Rooms) | `public/images/hotel/rooms/business-twin/` | **Temporary AI Preview Placeholders (`business-twin-01.webp`, `business-twin-02.webp`, `business-twin-03.webp`) — Replace with Client Photos** | Phase 2 / Pre-launch |
| Oak Rooms (10 Rooms) | `public/images/hotel/rooms/oak/` | **Temporary AI Preview Placeholders (`oak-01.webp`, `oak-02.webp`, `oak-03.webp`, `oak-04.webp`) — Replace with Client Photos** | Phase 2 / Pre-launch |
| Maple Rooms (13 Rooms) | `public/images/hotel/rooms/maple/` | **Temporary AI Preview Placeholders (`maple-01.webp`, `maple-02.webp`, `maple-03.webp`) — Replace with Client Photos** | Phase 2 / Pre-launch |
| Fine Dining Restaurant | `public/images/hotel/restaurant/` | **Staged (`restaurant-01.webp` preview + `restaurant-02.webp` tour frame) — Replace/Expand with Client Photos** | Phase 3 |
| Conference Hall (50 Persons) | `public/images/hotel/conference/` | **Temporary AI Preview Placeholders (`conference-01.webp`, `conference-02.webp`) — Replace with Client Photos** | Phase 3 / Pre-launch |
| General Gallery | `public/images/hotel/gallery/` | **Missing — Awaiting Client Photos** | Phase 2 |
