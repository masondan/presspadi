# VoteKit NG — Implementation Milestones

Status last verified against the codebase on: 2026-12-24.

---

## Current Status Overview

All core application files ([`index.html`](index.html), [`data.js`](data.js), [`manifest.json`](manifest.json), [`sw.js`](sw.js)) and all 8 interactive drawers are currently implemented and functional.

| Milestone | Status | Description |
|---|---|---|
| **Milestone 1: Foundation & Core Shell** | Completed | App shell, PWA manifest, service worker caching, local fonts, civic theme |
| **Milestone 2: Field Tools (Drawers 1, 2, 5, 6, 7, 8)** | Completed | Pocket Law, EC8A Check, Field Dispatch, Contacts, Prompts, Tools & Links |
| **Milestone 3: Canvas Graphic Engines (Drawers 3 & 4)** | Completed | Snap Chart and QuoteCard Express Canvas generators with export pipelines |
| **Milestone 4: Offline Verification, Accessibility & Deployment** | In Progress | Full offline audit, Tailwind CDN independence, mobile device testing, deploy |

---

## Detailed Milestone Breakdown

### Milestone 1: Foundation & Core Shell (COMPLETED)
- [x] **PWA Manifest ([`manifest.json`](manifest.json)):** Standalone configuration, `#0B3D2E` theme color, `#F8FAFC` background color, responsive and maskable SVG icon links.
- [x] **Service Worker ([`sw.js`](sw.js)):** Cache-first strategy, precaching app shell ([`index.html`](index.html), [`data.js`](data.js), [`manifest.json`](manifest.json)), all 15 local font files in [`fonts/`](fonts/), and all 22 local icons in [`icons/`](icons/).
- [x] **Data Store ([`data.js`](data.js)):** Structured content for Pocket Law scenarios, prompt templates with field configurations, external verified tools, and emergency contact lists.
- [x] **Core App Shell ([`index.html`](index.html)):**
  - `@font-face` definitions for local variable fonts (`Inter`, `Newsreader`, `Playfair Display`, `Syne`, `Oswald`, `Space Grotesk`, `Cormorant Garamond`, `Montserrat`, `Libre Baskerville`).
  - Civic design system (Deep Emerald `#0B3D2E`, Slate `#0F172A`, Off-White `#F8FAFC`).
  - Header with live online/offline indicator badge.
  - 2-column touch-friendly tool grid.
  - Modal drawer controller with background scroll locking (`vk-drawer-open`) and escape-key handling.

### Milestone 2: Field Tools (COMPLETED)
- [x] **Drawer 1: Pocket Law** ([`index.html`](index.html))
  - Single search bar over the full Electoral Act 2026 (all 156 sections, on-device from [`electoral-act.js`](electoral-act.js)); results drop down beneath the bar, number lookups (`60(3)`) supported.
  - "View Electoral Act PDF" link ([`docs/ElectoralAct2026.pdf`](docs/ElectoralAct2026.pdf)), precached for offline.
  - Quick Reference scenario accordions (one open at a time) with `s. 47 ›` pill chips that open an in-app section viewer sheet.
  - Act text regenerated via [`docs/build_act_js.py`](docs/build_act_js.py); pinned statutory verification disclaimer.
- [x] **Drawer 2: EC8A Check** ([`index.html:1099`](index.html:1099))
  - Real-time numeric recalculation for Registered, Accredited, Valid, and Rejected ballots.
  - Collapsible Margin of Lead and Cancelled Votes section.
  - Dynamic status banners: Green (Math Holds), Red (Over-Voting with excess vote counter), Amber (Inconclusive Risk with lead difference).
  - Turnout percentage indicator.
  - 1-tap "Copy Flag Summary to WhatsApp" clipboard formatter.
- [x] **Drawer 5: Field Dispatch** ([`index.html:1213`](index.html:1213))
  - Sticky location and Polling Unit inputs persisted to `localStorage`.
  - Multi-select field status observation chips.
  - Scratchpad with media and editor-call toggles.
  - Formatted WhatsApp export (`wa.me/?text=...`) and direct copy.
  - Timestamped offline log with "Clear Day's Log" management.
- [x] **Drawer 6: Contacts & Safety** ([`index.html:1360`](index.html:1360))
  - Editable newsroom contacts stored in `localStorage` with direct `tel:` and WhatsApp links.
  - Pre-loaded Nigerian emergency contacts (112, 767, NUJ Secretariat).
  - 6-point field safety checklist.
  - 1-tap editor check-in action with location and timestamp payload.
- [x] **Drawer 7: Prompts** ([`index.html:1478`](index.html:1478))
  - Dynamic input form generation from prompt templates in [`data.js`](data.js).
  - Merged prompt copying with toast notification feedback.
  - Local processing privacy reassurance badge.
- [x] **Drawer 8: Tools & Links** ([`index.html:1527`](index.html:1527))
  - Curated links for INEC portals, fact-checking desks, and transcription tools.
  - Practical mobile audio recording to NotebookLM workflow advice card.

### Milestone 3: Canvas Graphic Engines (COMPLETED)
- [x] **Drawer 4: Snap Chart** ([`index.html:1557`](index.html:1557))
  - Pure HTML5 Canvas rendering without external chart libraries.
  - Turnout vs 2023 and Margin of Lead vs Cancelled Votes templates.
  - Real-time redraw on numeric/text modification.
  - High-res PNG export with timestamped filename.
- [x] **Drawer 3: QuoteCard Express** ([`index.html:1751`](index.html:1751))
  - Pure HTML5 Canvas generator matching specification.
  - 6 typographic themes and font pairings using decoded local fonts.
  - 8 color palettes + 2 linear gradients ("Aso Rock Sunset", "Midnight Ballot") + "Mix It Up" generator.
  - Aspect ratio switcher (4:5, 1:1, 9:16).
  - Procedural canvas textures (paper grain, halftone dot grid, linen weave, borders).
  - Scaled quote marks (`Large`, `Medium`, `Small`, `Off`).
  - Saved Looks strip with snapshot thumbnails, recall, deletion, and batch download.
  - Asynchronous PNG clipboard copy and high-res PNG download.
  - `document.fonts.ready` synchronization guard.

---

## What Is Next (Milestone 4: Offline Verification, Hardening & Deployment)

1. **Tailwind Offline Fallback Hardening:**
   - The app currently references `<script src="https://cdn.tailwindcss.com"></script>`. On devices with zero initial cache, the Tailwind CDN JIT compiler will not load. Ensure all critical layout and drawer utility classes are fully mirrored in the local `<style>` block in [`index.html`](index.html) so the app renders cleanly even if the CDN script fails completely.
2. **Offline PWA Installation & Service Worker Lifecycle QA:**
   - Validate service worker installation and precaching behavior across diverse browsers (Chrome Android, Safari iOS, desktop).
   - Test offline startup in airplane mode after initial install.
3. **Cross-Platform Canvas Clipboard Verification:**
   - Test `navigator.clipboard.write([new ClipboardItem({'image/png': blob})])` across iOS Safari and Android Chrome to confirm fallback behavior triggers appropriately when image clipboard access is restricted.
4. **Cloudflare Pages Deployment Configuration:**
   - Confirm root deployment readiness (no build command, output directory `./`).
