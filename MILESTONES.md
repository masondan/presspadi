# PressPadi — Implementation Milestones

Status last verified against the codebase on: 2026-12-26.

---

## Current Status Overview

All core application files ([`index.html`](index.html), [`data.js`](data.js), [`manifest.json`](manifest.json), [`sw.js`](sw.js)) and all 8 interactive drawers are currently implemented and functional.

| Milestone | Status | Description |
|---|---|---|
| **Milestone 1: Foundation & Core Shell** | Completed | App shell, PWA manifest, service worker caching, local fonts, civic theme |
| **Milestone 2: Field Tools (Drawers 1, 2, 5, 6, 7, 8)** | Completed | Pocket Law, Voting Check, Field Dispatch, Contacts, Verify, Links |
| **Milestone 3: Canvas Graphic Engines (Drawer 3)** | Completed | Unified Graphic Studio (Quote, Race, Stat, Waffle) Canvas generator with export pipeline |
| **Milestone 4: Offline Verification, Accessibility & Deployment** | In Progress | Full offline audit, Tailwind offline fallback (done), mobile device testing, deploy |
| **Milestone 5: PWA Brand Assets** | Completed | Icons, favicons, OG card, iOS splash, manifest and meta wiring |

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
  - Home redesign: 2-column x 3-row square white-bordered tile grid (Graphic Studio, Notepad, Pocket Law, Verify, Voting Check, Contacts) plus a full-width Links bar; cache `presspadi-v77`.
  - Modal drawer controller with background scroll locking (`vk-drawer-open`) and escape-key handling.

### Milestone 2: Field Tools (COMPLETED)
- [x] **Drawer 1: Pocket Law** ([`index.html`](index.html))
  - Single search bar over the full Electoral Act 2026 (156 sections + schedules/forms/preliminary = 227 entries, on-device from [`electoral-act.js`](electoral-act.js)); matching in [`act-search.js`](act-search.js) (tests: `node act-search.test.js`) handles line breaks, everyday-word "Related" results, and lookups like `60(3)`, `para 12`, `TF 003`, `EC.1`.
  - "View Electoral Act PDF" link ([`docs/ElectoralAct2026.pdf`](docs/ElectoralAct2026.pdf)), precached for offline.
  - Quick Reference scenario accordions (one open at a time) with `s. 47 ›` pill chips that open an in-app section viewer sheet.
  - Act text regenerated via [`docs/build_act_js.py`](docs/build_act_js.py); pinned statutory verification disclaimer.
- [x] **Drawer 2: Voting Check** ([`index.html:1099`](index.html:1099))
  - Redesigned into two independent cards (Polling Unit Check + collapsible Inconclusive/Rerun Check), each with its own status banner and `Clear` button.
  - Card 1: Registered/Accredited/Valid/Rejected inputs, inline turnout strip, banners for Math Holds / Impossible Accreditation / Over-Voting.
  - Card 2: candidate name + vote inputs, auto Margin of Lead, cancelled votes, banners for Tie / Margin Calculated / Clear Lead / Inconclusive Risk.
  - Optional Location / PU Code field (pre-filled from Field Dispatch) and 1-tap "Copy Flag Summary to WhatsApp" formatter.
- [x] **Drawer 5: Notepad** (formerly Field Dispatch) ([`index.html:1169`](index.html:1169))
  - Minimalist auto-growing notepad with draft auto-save to `localStorage`.
  - Collapsible "Location (Optional)" dropdown (State / LGA / Ward, Polling Unit Code), sticky across sessions.
  - Four-button action row: Copy, Share, Export (.txt with preserved line breaks, download icon), New (primary emerald).
  - "New Note" commits the note to History and clears the pad; edits to a reopened note update in place.
  - Collapsible History with reopen (tap or edit icon) and delete (trash icon) with Cancel/Delete confirm bar.
  - Status chips, media and editor-call toggles removed.
- [x] **Drawer 6: Contacts & Safety** ([`index.html:1360`](index.html:1360))
  - Editable newsroom contacts stored in `localStorage` with direct `tel:` and WhatsApp links.
  - Pre-loaded Nigerian emergency contacts (112, 767) and INEC numbers (4632, +234 908 444 4333) with X, Facebook, Instagram and YouTube buttons.
  - 8-point field safety checklist.
- [x] **Drawer 7: Verify** ([`index.html:1477`](index.html:1477))
  - Dynamic input form generation from prompt templates in [`data.js`](data.js).
  - Merged prompt copying with toast notification feedback.
  - Local processing privacy reassurance badge.
  - 3 prompts (Verification Check, Fact-Check Story, Social Topic Search for Meta AI) formatted into three individual collapsible dropdowns with chevron indicators. Cache bumped to `presspadi-v23`. Ready for user check on device.
- [x] **Drawer 8: Links** ([`index.html:1527`](index.html:1527))
  - Curated links for INEC portals, fact-checking desks, and transcription tools.
  - Practical mobile audio recording to NotebookLM workflow advice card.

### Milestone 3: Canvas Graphic Engines (COMPLETED)
- [x] **Drawer 3: Graphic Studio** (merged Quote Card + Snap Chart; replaces the old Quote Card and Snap Chart drawers, which are removed)
  - One drawer, four modes (Quote · Race · Stat · Waffle) on pure HTML5 Canvas; sticky live preview with expand button and double-tap expand; 3 themes (Impact, Classic, Modern); 3 aspect ratios (4:5, 1:1, 9:16).
  - Shared controls in one order for every mode: Status Flag (None / Update / Breaking / Custom), Auto timestamp, Footer Text, Aspect Ratio, Theme, Palette (Urgent, Night, Mono, Cool, Eco, Ruby; Solid/Gradient; tap the active palette again to swap its colours, shown with `icons/icon-cycle.svg`). No PRESSPADI watermark.
  - Race: 1-4 contenders, 22 registered parties, blocks/solid bar, target line, portraits. Stat: big number with 4 number styles and Map/People/Ballot backdrops. Waffle: 10x10 share grid.
  - Backdrop and avatar glyphs load from `icons/icon-ng-map.svg`, `icon-ballot.svg`, `icon-person.svg` before drawing; no inline Path2D glyphs.
  - Parties and palettes live in `VK_DATA.graphicStudio` ([`data.js`](data.js)); icons cached in [`sw.js`](sw.js) (`presspadi-v56`).
  - Gallery: JSON recipes in `localStorage` (`vk_graphic_studio_gallery`, max 12), thumbnails re-rendered, restore, delete (with confirm), Download All. Old `vk_quote_saved_cards` data is deleted, not migrated.
  - Gallery editing: Save as New / Update when opened from a saved item; 12-item limit message; race portraits persisted as 256px JPEG in recipes.
  - Copy Image (ClipboardItem with download fallback), Share (Web Share files with download fallback), Download PNG. All drawing gated behind `document.fonts` load + icon load.

---

## What Is Next (Milestone 4: Offline Verification, Hardening & Deployment)

1. **Tailwind Offline Fallback Hardening (DONE, v93):**
   - Tailwind CDN kept as primary source (per [`AGENTS.md`](AGENTS.md)). A local utility mirror now sits in the `<style>` block of [`index.html`](index.html) so layout renders offline when the CDN is unavailable.
   - Rule for future work: any new Tailwind utility class must also be added to the local fallback block.
   - Still to verify on device: drawers and Graphic Studio layout with the CDN blocked.
2. **Offline PWA Installation & Service Worker Lifecycle QA:**
   - Validate service worker installation and precaching behavior across diverse browsers (Chrome Android, Safari iOS, desktop).
   - Test offline startup in airplane mode after initial install.
3. **Cross-Platform Canvas Clipboard Verification:**
   - Test `navigator.clipboard.write([new ClipboardItem({'image/png': blob})])` across iOS Safari and Android Chrome to confirm fallback behavior triggers appropriately when image clipboard access is restricted.
4. **Cloudflare Pages Deployment Configuration (IN PROGRESS):**
   - Root deployment, no build command, output directory `./`.
   - Connect GitHub repo to Cloudflare Pages; then update the `presspadi.pages.dev` share URLs in [`index.html`](index.html) to the real domain.
   - Cache versioning: git pre-commit hook in [`.githooks/pre-commit`](.githooks/pre-commit) auto-bumps `CACHE_VERSION` in [`sw.js`](sw.js) when cached files are committed. Enable per clone with `git config core.hooksPath .githooks`.

### Milestone 5: PWA Brand Assets (COMPLETED)
- [x] Manifest icons (192, 512, maskable 512), favicons (16, 32, ICO), Apple touch icon (180), Open Graph / Twitter card (1200x630) and optional iOS splash screens all live in [`logos/`](logos/).
- [x] [`manifest.json`](manifest.json), [`index.html`](index.html) meta/link tags and [`sw.js`](sw.js) precache list point to `logos/`.
- [x] Description aligned to: "A helping hand for journalists covering the 2027 Nigeria election".

### Milestone 6: Quick Start Video Guide (COMPLETED)
- [x] **Quick Start drawer** (`drawer-quickstart`) opened from a footer link beside About PressPadi.
  - Stacked video cards grouped under Graphic Studio, Verify and More tools; 58px 9:16 WebP thumbnails precached in [`sw.js`](sw.js) (`THUMB_FILES`).
  - Switched from YouTube Shorts embeds to native HTML5 `<video>` playback of Cloudflare-hosted MP4s in `videos/` (`vid-*.mp4`, not precached). Player is a full-height drawer (same dark green top bar and X close as other drawers) with the 9:16 video on a white card; the video scales to the available height and stays inside the 480px column. Previous/Next are 44px emerald outline icon buttons constrained to video width, with the video title and "n of 8" position between them. Error/offline message and source cleared on close.
  - Data in `VK_DATA.quickStartGroups` ([`data.js`](data.js)); Feedback email link in the drawer footer.
