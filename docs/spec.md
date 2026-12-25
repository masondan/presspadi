# PressPadi — Technical & Feature Specification

## 1. System Overview & Architecture

PressPadi is a lean, mobile-first, offline-ready Progressive Web App (PWA) built specifically for journalists covering Nigeria's 2027 General Elections.

### Core Architecture & Technical Principles
- **Runtime Environment:** Pure HTML5, Tailwind CSS utility classes, and Vanilla JavaScript (ES2020+).
- **Zero Build Step:** Runs directly in modern mobile and desktop browsers with zero build tools, zero npm packages, zero runtime frameworks (no React, Vue, or Svelte), zero backend server, and zero live external AI API calls.
- **Static Hosting:** Ready for direct root-level static hosting on Cloudflare Pages, GitHub Pages, or any static HTTP file server.
- **Separation of Concerns:** All editable civic references, statutory Q&A, prompt templates, third-party directories, and emergency contact defaults reside in [`data.js`](data.js). Core application UI, drawer logic, canvas renderers, and interaction state reside in [`index.html`](index.html).

---

## 2. Visual Design & UI System

- **Aesthetic:** Clean, calm, high-contrast civic aesthetic.
  - Primary Brand / Header: Deep Emerald (`#0B3D2E`)
  - Accent / Warnings: Gold (`#C88A2E`), Amber (`#D97706`), Red (`#DC2626`), Green (`#16A34A`)
  - Neutral Base: Off-White (`#F8FAFC`) background, Slate (`#0F172A`) body text, Slate Muted (`#64748B`)
  - Border: Soft Grey (`#E2E8F0`)
- **Typography:**
  - App UI Font: `Inter` loaded strictly from local files in [`fonts/`](fonts/).
  - Editorial Fonts: Loaded strictly from local files in [`fonts/`](fonts/) for Canvas generators (`Newsreader`, `Playfair Display`, `Syne`, `Oswald`, `Space Grotesk`, `Cormorant Garamond`, `Montserrat`, `Libre Baskerville`).
  - Zero external font requests (no Google Fonts or external CDNs).
- **Home Screen Layout:**
  - Compact header ("NG Election Toolkit · 2027") with an offline status indicator badge.
  - 2-column grid of large, thumb-friendly rounded cards with SVG icons and 2-word labels.
- **Drawer Navigation:**
  - Tapping any home card slides open a full-height bottom-sheet drawer.
  - Sticky top bar with tool title and a prominent Close (`X`) button with at least a 44px tap target.
  - Scroll locking: `overflow: hidden` applied to `<body>` while any drawer is open (`vk-drawer-open`).
  - Native feel: `-webkit-overflow-scrolling: touch` and `overflow-y: auto`.

---

## 3. Detailed Specifications for the 8 Feature Drawers

### Drawer 1: Pocket Law (Offline Statutory Reference)
- **Data Source:** Read dynamically from `VK_DATA.law` in [`data.js`](data.js).
- **Search & Filtering:**
  - Live real-time search input at the top filtering accordion items by keyword, topic, or section number.
- **Accordion Groups (Electoral Act 2026 Scenarios):**
  - **Polling Unit & Accreditation:** Section 47 BVAS rules, fingerprint failure fallback to facial verification, PVC matching requirement.
  - **Results, IReV & Collation:** Section 60(3) electronic transmission and failure-of-communication protocol; Section 62(6) disputed result verification against original EC8A and IReV uploads; observer/agent on-the-spot objection rights.
  - **Post-Declaration Review:** Section 65 administrative correction of clerical/collation errors versus election tribunal petitions.
- **Content Format:**
  - Plain-English explanation (approx. 2 concise sentences) paired with the bold statutory section reference (`Section 47`, `Section 60(3)`, `Section 62(6)`, `Section 65`).
- **Legal Disclaimer:**
  - Slim solid emerald (`#0B3D2E`) footer at the bottom: *"For reference only. Check official sources."*

### Drawer 2: EC8A Check (Offline Arithmetic Validation Calculator)
- **Layout:** Two independent cards, each with its own status banner. Card 1's `Clear Data` button sits below the status banner, right-aligned (≥44px tap target, no confirmation). `puStatus` (Card 1) and `marginStatus` (Card 2) are evaluated independently on every `input` event; neither banner ever suppresses the other. All numeric inputs use `type="number" inputmode="numeric"` with browser spinners hidden.
- **Card 1 — "Polling Unit Check (Form EC8A)":** *"Spot-check the Presiding Officer's figures on Form EC8A (or the IReV upload) for over-voting and impossible turnout."*
  - Inputs (2×2 grid): Registered Voters, Accredited (BVAS), Total Valid Votes, Rejected / Invalid. `Clear Data` resets only these 4 inputs.
  - No header subtitle; the drawer header is the title only.
  - Inline Turnout strip below inputs: `Turnout` — `41.3% (310 of 750 accredited)`, or `—` when Registered is 0.
  - Status banner:
    - **Neutral (slate, with ⓘ info icon):** all inputs empty/0 — *"Valid + Rejected must never exceed Accredited (BVAS) voters. A lower total can happen if accredited voters left without casting a ballot; a higher total is over-voting."* The ⓘ icon is shown only in this neutral information state, never when results are displayed.
    - Calculations: `totalVotesCast = validVotes + rejectedVotes`; `turnoutDiff = accredited - registered`; `overVoteDiff = totalVotesCast - accredited`. Counts ≥ 1,000 use commas; singular/plural handled (`1 vote` / `2 votes`, `1 voter` / `2 voters`).
    - Four mutually exclusive states (no error hides another):
      - **Case A — Green `#16A34A` — NO OVER-VOTING DETECTED:** `accredited <= registered` AND `totalVotesCast <= accredited`. Body: *"Total votes cast do not exceed BVAS accreditation. Always verify against the signed paper EC8A and the IReV upload."*
      - **Case B — Red `#DC2626` — OVER-VOTING DETECTED:** `accredited <= registered` AND `totalVotesCast > accredited`. Body: *"Total votes cast (Valid + Rejected) exceed BVAS accreditation by [overVoteDiff] votes. Do not report these figures as final - verify against the signed paper EC8A and IReV upload."*
      - **Case C — Red `#DC2626` — IMPOSSIBLE TURNOUT (>100%):** `accredited > registered` AND `totalVotesCast <= accredited`. Body: *"Accredited voters exceed registered voters by [turnoutDiff]. This cannot happen legally. Check the paper EC8A and IReV upload for a transcription error or tampering before reporting."*
      - **Case D — Red `#DC2626` — OVER-VOTING & IMPOSSIBLE TURNOUT:** `accredited > registered` AND `totalVotesCast > accredited`. Body: *"Two errors found: Accredited voters exceed registered voters by [turnoutDiff], and total votes cast exceed BVAS accreditation by [overVoteDiff]. Flag this unit and confirm against the original paper EC8A and IReV upload before reporting."*
- **Card 2 — "Inconclusive / Rerun Check (Optional)":** *"Check if voters in cancelled polling units could change the winning candidate. Use at a Collation Centre (or newsroom) with EC8B / EC8C / EC8D totals."*
  - Collapsible accordion, collapsed by default. `Clear Data` sits at the bottom of the panel below the margin banner (same spacing as Card 1), stops accordion toggle propagation, and clears only Card 2's inputs.
  - Row 1 — Leading Candidate (1st): text `Party / Name` (60%) + numeric `Votes` (40%).
  - Row 2 — Runner-Up (2nd): text `Party / Name` (60%) + numeric `Votes` (40%).
  - Row 3 — `Cancelled Votes` input (helper: *"Registered voters in cancelled units"*) + read-only `Margin of Lead` pill = `Math.abs(v1 - v2)`. If Row 2 > Row 1, the higher count is treated as the leader in the banner and WhatsApp summary (never a negative margin).
  - Status banner:
    - **Neutral (with info icon):** nothing entered — *"If voters in cancelled units equal or exceed the Margin of Lead (number of votes separating 1st place from 2nd place), the election cannot be declared won."*
    - **Neutral:** candidate votes missing — *"Enter candidate votes to calculate the lead margin and check rerun risk."*
    - **Green (`#16A34A`) — DECLARABLE LEAD:** `Margin > Cancelled` — *"The Margin of Lead exceeds the voters in cancelled units by [X]. Even if every cancelled-unit voter backed the runner-up, the leader would still win. Always verify with official sources."*
    - **Amber (`#D97706`) — INCONCLUSIVE / RERUN RISK:** `Cancelled >= Margin` (includes ties) — *"Voters in cancelled units equal or exceed the Margin of Lead ([cancelled] vs [margin]). Under the Margin of Lead rule, the Returning Officer must declare this race inconclusive pending a supplementary election. Always verify with official sources."*
- **Location / PU Code (optional):** Text input above the WhatsApp button (placeholder `e.g. Ikeja Ward 04, PU 012 or IReV`). Pre-filled from Field Dispatch `localStorage` (`vk_dispatch_sticky`: location + PU code) on load and on each drawer open if empty; remains editable and never writes back to Field Dispatch.
- **Export:** "Copy Flag Summary to WhatsApp" — if all numeric fields are 0/empty, the button is dimmed (`opacity-50`) and shows toast *"Enter figures first"* instead of copying. Otherwise copies: location (if given); Card 1 status, turnout %, valid, rejected, accredited, registered (if Card 1 has data); Card 2 status, candidate names (default `1st`/`2nd`), votes, margin, cancelled votes (if Card 2 has data); footer *"Arithmetic check only — verify against physical EC8A / IReV."*
- **Disclaimer:**
  - *"Checks arithmetic consistency only — always verify against the physical Form EC8A and IReV portal."*

### Drawer 3: QuoteCard Express (HTML5 Canvas Social Graphic Engine)
- **Standalone Engine:** Pure HTML5 Canvas graphic generator complying with [`quote-card-prompt.md`](quote-card-prompt.md).
- **Default State on Load:**
  - Quote Text: `Every vote must count, and every count must be seen to be transparent.`
  - Source / Author: `INEC Observer Briefing`
  - Footer Text: Empty with placeholder `'Brand, Name or Tag'`
- **Mobile-First Layout:**
  - Live Canvas preview sticky-pinned at the top of the drawer (max 34vh tall), with compact controls stacked beneath so updates are visible without continuous vertical scrolling.
  - Desktop studio layout: Controls on the left, canvas preview on the right.
- **Controls & Options:**
  - Multi-line Quote Text input.
  - Auto-growing Source/Author textarea (preserves manual Return line breaks).
  - Optional Footer input.
  - Aspect Ratio: `4:5` (Social Portrait, default 1080×1350), `1:1` (Square 1080×1080), `9:16` (Story 1080×1920).
  - 3 Themes (lead / attribution fonts, quote mark):
    - `Impact`: Oswald 700 / Space Grotesk 700 wide-tracked caps; quote mark from [`icons/icon-quote-impact.svg`](icons/icon-quote-impact.svg) as a `Path2D`. Lead text alternates sentence case and ALL CAPS across the 6 layouts.
    - `Classic`: Playfair Display 700 / Inter 600 tracked caps; quote mark from [`icons/icon-quote-classic.svg`](icons/icon-quote-classic.svg) as a `Path2D`.
    - `Modern`: Space Grotesk 500 / Montserrat 700 tracked caps; quote mark from [`icons/icon-quote-modern.svg`](icons/icon-quote-modern.svg) as a `Path2D` (evenodd fill).
  - 6 Palettes (bg → gradient stop | ink | accent) plus a `Solid | Gradient` pill toggle on the Palette row (135° two-stop; `Natural` gradient is mixed down to stay barely perceptible):
    - *Urgent:* `#7F1D1D` → `#450A0A` | `#FAF6F0` | `#F59E0B`
    - *Midnight:* `#0F172A` → `#1E3A8A` | `#F8FAFC` | `#60A5FA`
    - *Mono:* `#111214` → `#27272A` | `#F8FAFC` | `#D4D4D8`
    - *Cool:* `#E0F2FE` → `#BAE6FD` | `#0C2A44` | `#0369A1`
    - *Delta:* `#0B3D2E` → `#06241B` | `#FAF6EE` | `#C88A2E`
    - *Natural:* `#F7F5F0` → `#EAE5DB` | `#1C1C1C` | `#0B3D2E`
    - Swatches are a 3×2 grid of split chips (bg / accent + ink dot) with labels beneath.
  - Marker / Tag `<select>` (beside Theme, independent of palette — never changes the selected palette): `Large Quote` (4.2× lead size), `Medium Quote` (2.4×), `Small Quote` (1.2×, inline, cap-height aligned on line 1), alert pills `BREAKING` / `RESULT` / `UPDATE` (accent-colored, enlarged: 2.6× font-height pill), `Off`. Large/Medium quote marks and alert pills sit above the first line with the same gap of 0.62× lead size from the text block's top edge.
- **Typography & Canvas Logic:**
  - Zero filler metadata (no faux issue numbers, volume markers, dates). No top band.
  - `Shuffle` cycles deterministically through 6 layouts: Double Keyline Frame, Left Accent Bar, Attribution Rule, Corner Brackets, Short Accent Bar, Centered Poster.
  - Attribution always sits directly beneath the quote (never pinned to the canvas bottom). Layouts use no full-width double rules.
  - Responsive auto-scaling typography and line wrapping preventing edge clipping. All Canvas draws are gated behind `document.fonts.ready`.
- **Action Suite & Saved Cards:**
  - Button layout (2×2 grid below canvas): Row 1 `Shuffle Style` + `Save Card`; Row 2 `Copy Image` + `Download PNG`. `Download PNG` is the solid Deep Emerald primary button; the other three are outlined secondary buttons.
  - `Save Card`: persists a JSON recipe `{ id, text, source, footer, theme, palette, gradient, marker, ratio, layoutIndex, savedAt }` in `localStorage` (`vk_quote_saved_cards`, max 12, <1KB each — no PNG data URLs). Thumbnails are re-rendered from recipes; tapping restores, × deletes, `Download All Saved` renders each recipe to PNG when 2+ exist.
  - "Copy Image": Asynchronous `navigator.clipboard.write([new ClipboardItem({'image/png': blob})])` with toast confirmation.
  - "Download PNG": High-resolution PNG file download.

### Drawer 4: Snap Chart (HTML5 Canvas Graphic Maker)
- **Engine:** 100% zero-dependency HTML5 Canvas rendering. Drawing is gated on `document.fonts.load` (Oswald, Space Grotesk, Inter) so offline fonts are decoded first.
- **Shell:** Header "Snap Chart"; pinned live preview (4:5 default, 1:1, 9:16) with a 3-way template toggle directly beneath it: `Race Lanes | Big Stat | Waffle`. Pinned footer: `Copy Image` (secondary) and `Download PNG` (primary).
- **Shared controls (same order for every template):** Status pill (None / UPDATE / BREAKING, plain text), Auto timestamp toggle (`HH:MM, DD MMM` outlined pill, set at export time), Headline + Sub-headline, Source/Location line (footer left, `PRESSPADI` footer right), Theme (Dark `#0B3D2E` / Light `#F8FAFC`), Aspect ratio, Accent swatches + custom colour.
- **Contrast:** Dark theme offers luminous accents (Gold, Acid Lime, Sky, Coral, Cream); Light theme offers rich dark accents (Emerald, Cobalt, Burgundy, Amber-Bronze, Slate). Any accent or party colour below 3.0:1 against the background is nudged automatically; pill/badge text colour is chosen by luminance.
- **Race Lanes:** 1-3 contenders; quick presets (from `VK_DATA.snapChart.presets`); Segmented Blocks (<=40 units) or Solid Bar; optional dashed `TARGET: X` line and total units. Per contender: name, party (APC, NDC, ADC, PDP, LP, NNPP, APM or Custom colour), optional circular portrait (falls back to `icon-person`), `-`/`+` score steppers. Layout scales vertically to fill 4:5 and 9:16.
- **Big Stat:** Hero value + short label over a low-opacity backdrop (Nigeria Map from `icons/icon-ng-map.svg`, People Grid, Ballot Grid) with a radial scrim behind the number.
- **Waffle:** Part/Total inputs with live % readout, short label, centred big %, 10x10 grid filled bottom-up in the accent colour, footnote `X of Y`.
- **Export:** PNG download, or `ClipboardItem` copy with download fallback and toast.

### Drawer 5: Field Dispatch (Structured Field Notes → WhatsApp)
- **Persistent Location Context:**
  - State / LGA / Ward and Polling Unit Code inputs persisted in `localStorage`.
- **Quick Status Chips:**
  - Multi-select toggles: `All Calm`, `Late Arrival`, `BVAS Issue`, `Long Queue`, `Vote Buying`, `Violence/Tension`, `Counting Started`, `Results Posted`.
- **Input & Toggles:**
  - Observation scratchpad textarea.
  - Boolean flags: `Photo/Video taken`, `Needs Editor Call`.
- **Actions:**
  - "Send to WhatsApp": Opens `https://wa.me/?text=...` with formatted bold text, timestamp, location, chips, and notes.
  - "Copy Text": Copies structured report to clipboard.
  - "Save to Today's Log": Saves record to `localStorage`.
- **Daily Log:**
  - Chronological history of day dispatches with individual review and "Clear Day's Log" option.

### Drawer 6: Contacts & Safety
- **Personal Contact Slots (`localStorage`):**
  - Slots for Editor/Newsdesk, Legal Desk, Safety Buddy, Local Police.
  - 1-tap `tel:` call button and 1-tap `https://wa.me/` WhatsApp button per contact.
- **Pre-Loaded National Emergency Contacts (from `VK_DATA.emergency` in [`data.js`](data.js)):**
  - Nigeria Emergency (`112`)
  - Lagos Emergency (`767`)
  - NUJ National Secretariat (`+234 803 257 7444`)
- **Field Safety Checklist:**
  - Static 6-point protocol: Live Location, Battery Strategy, Press ID, Back Up Media, Neutral Safe Space, Ballot Secrecy.
- **Emergency Action:**
  - Prominent amber button: "Send Quick Check-In to Editor" pre-populating a WhatsApp check-in with the latest PU/location from Field Dispatch and current timestamp.

### Drawer 7: Verify (Copy-to-Clipboard Prompt Builders)
- **Data Source:** Read from `VK_DATA.prompts` in [`data.js`](data.js). Three prompts only: `verification-check`, `fact-check-story`, `meta-ai-topic-search`.
- **Layout:** Three individual collapsible dropdown cards, each with prompt title and chevron indicator that expands to show description, field inputs, and "Copy Prompt" action.
- **Interactive Prompt Builders:**
  - *Verification Check (`verification-check`):* One `material` textarea (URL, pasted claim, or WhatsApp forward). Produces a verification-only assessment (Text / Media / Source, traffic-light status). Does not write news copy.
  - *Fact-Check Story (`fact-check-story`):* One `material` textarea (URL, claim, or pasted text). Produces headline options, a ~50-word summary, up to five verdict-rated claims, sources, and editor's notes.
  - *Social Topic Search (Meta AI) (`meta-ai-topic-search`):* Slots for `topic` (text), `locationLanguages` (pre-filled default), `days` (pre-filled `3`), and `count` (pre-filled `10`). Produces a ranked list of public Instagram, Facebook, and Threads posts with flags for suspected viral rumours.
- **Field Rules:**
  - Fields may declare `type: "textarea"` (rendered as `<textarea rows="3">`) or `type: "text"`.
  - Fields may declare `defaultValue`, pre-filled on load and fully editable.
- **Execution:**
  - Merges slots into the template on Copy. Any leftover `{{key}}` token is stripped so raw tokens never reach the clipboard.
  - Blank `material` in `verification-check` or `fact-check-story` inserts: *"[No URL or text provided — check attached image/screenshot/video]"*.
  - Other blank fields fall back to `field.defaultValue` or an empty string.
  - 1-tap "Copy Prompt" button with brief "Copied!" feedback; on clipboard failure a toast is shown.
  - All tap targets >= 44px. Primary button uses Emerald (`#0B3D2E`).
  - Notice: *"Paste into Gemini, ChatGPT, or Meta AI — zero data leaves this app."*

### Drawer 8: Links (Curated Directory)
- **Data Source:** Read from `VK_DATA.links` in [`data.js`](data.js).
- **Layout:** Each group heading (small uppercase grey) sits above a 2-column grid of rounded emerald-outlined buttons (min 44px tall).
- **Targeting:** External links open in `target="_blank" rel="noopener"`.
- **Curated Sections:**
  - **Official INEC:** IRev Portal (`https://inecelectionresults.ng/elections/types`), INEC Website (`https://www.inecnigeria.org/`).
  - **Transcribe & Research:** Gemini Notebook (`https://notebook.google.com/`).
  - **Fact Check & Verify:** SynthID (`https://synthid.com/`), Meta Identify (`https://www.meta.com/actions/ai-content-check/`), Google Explorer (`https://toolbox.google.com/factcheck`), Ai Text Check (`https://phrasly.ai/ai-detector`).
  - **Chrome Extensions:** WeVerify (`https://chromewebstore.google.com/detail/fake-news-debunker-invid/mhccpoafgdgbhnjfhkcmgknndkeenfhe`), MyAIFactChecker (`https://chromewebstore.google.com/detail/myaifactchecker/macdikofbhmmpeeibgakhmpogeldgkoa?utm_source=item-share-cb`).
- **Tip bar:** Removed.

---

## 4. Architectural Safeguards

1. **Font Loading & Canvas Timing Safeguard:**
   - HTML5 Canvas requires local fonts to be decoded prior to text measurement and rasterization.
   - All local fonts in [`fonts/`](fonts/) are declared via `@font-face` in [`index.html`](index.html).
   - All Canvas draw calls are gated behind `document.fonts.ready.then(...)` and explicit font status checks to prevent layout shift or canvas fallbacks to system fonts.
2. **Offline Icon Delivery:**
   - App UI icons render via zero-dependency inline SVGs and references to local SVG files in [`icons/`](icons/) for instant offline rendering without external icon font networks. All icons are precached in [`sw.js`](sw.js).
3. **PWA Standalone & Drawer Interaction:**
   - Smooth full-height bottom-sheet drawers with `overflow-y: auto`, `-webkit-overflow-scrolling: touch`, and sticky top navigation bar with >= 44px close targets.
   - Lock background scroll (`overflow: hidden` on `body`) when a drawer is active.
4. **Resilient Clipboard Export:**
   - Async `navigator.clipboard.write([new ClipboardItem({'image/png': blob})])` for PNG copying with automatic feedback toast and graceful fallback to direct file download.
5. **Touch Targets & Accessibility:**
   - Minimum 44×44px tap targets for all mobile buttons, switches, and close targets.
   - Semantic ARIA attributes on modal drawers (`role="dialog"`, `aria-modal="true"`, `aria-label`).
