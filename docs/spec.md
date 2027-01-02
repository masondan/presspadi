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
  - UI type scale (all sentence case, nothing below 12px): drawer titles 18px; section headings (card titles, Pocket Law category headings, INEC guidelines panel title, contact group headings) and all text inputs/textareas (incl. placeholders) 16px, except the Notepad textarea at 18px weight 500 for field legibility; body copy, descriptions, information/banner text, item titles and buttons 15px; field labels, hints, meta and group titles 13px; tags and badges 12–13px. Graphic Studio canvas text is unchanged. Pinch-zoom stays enabled (no `maximum-scale`).
  - Editorial Fonts: Loaded strictly from local files in [`fonts/`](fonts/) for Canvas generators (`Newsreader`, `Playfair Display`, `Syne`, `Oswald`, `Space Grotesk`, `Cormorant Garamond`, `Montserrat`, `Libre Baskerville`).
  - Zero external font requests (no Google Fonts or external CDNs).
- **Home Screen Layout:**
  - Compact header (PressPadi logotype + "Nigeria elections 2027") on `#0B3D2E`.
  - 2-column x 3-row grid of square, white-bordered tiles (transparent, white icon and label) in order: Graphic Studio, Notepad, Pocket Law, Verify, Voting Check, Contacts.
  - Full-width single-line `Links` bar below the grid, followed by a centered footer row: `Quick Start` (play icon) • `About PressPadi`.
  - Quick Start drawer: stacked video cards under Graphic Studio, Verify and More tools. Tapping a card opens a dark 9:16 native HTML5 `<video>` player streaming `videos/vid-*.mp4` (Previous/Next, poster from thumbnail, error/offline message, source cleared on close). Thumbnails are precached; videos are streamed, never cached. Feedback email link in the drawer footer.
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

### Drawer 2: Voting Check (Offline Arithmetic Validation Calculator)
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
- **Card 2 — "Margin of Lead":** *"Check if voters in cancelled polling units could change the winning candidate. Use at a Collation Centre (or newsroom) with EC8B / EC8C / EC8D totals."*
  - Collapsible accordion, collapsed by default. `Clear Data` sits at the bottom of the panel below the margin banner (same spacing as Card 1), stops accordion toggle propagation, and clears only Card 2's inputs.
  - Row 1 — Leading Candidate (1st): text `Party / Name` (60%) + numeric `Votes` (40%).
  - Row 2 — Runner-Up (2nd): text `Party / Name` (60%) + numeric `Votes` (40%).
  - Row 3 — `Cancelled Votes` input (helper: *"Registered voters in cancelled units"*) + read-only `Margin of Lead` pill = `Math.abs(v1 - v2)`. If Row 2 > Row 1, the higher count is treated as the leader in the banner and WhatsApp summary (never a negative margin).
  - Status banner:
    - **Neutral (with info icon):** nothing entered — *"If voters in cancelled units equal or exceed the Margin of Lead (number of votes separating 1st place from 2nd place), the election cannot be declared won."*
    - **Neutral:** candidate votes missing — *"Enter candidate votes to calculate the lead margin and check rerun risk."*
    - **Green (`#16A34A`) — DECLARABLE LEAD:** `Margin > Cancelled` — *"The Margin of Lead exceeds the voters in cancelled units by [X]. Even if every cancelled-unit voter backed the runner-up, the leader would still win. Always verify with official sources."*
    - **Amber (`#D97706`) — INCONCLUSIVE / RERUN RISK:** `Cancelled >= Margin` (includes ties) — *"Voters in cancelled units equal or exceed the Margin of Lead ([cancelled] vs [margin]). Under the Margin of Lead rule, the Returning Officer must declare this race inconclusive pending a supplementary election. Always verify with official sources."*
- **Location / PU Code (optional):** Collapsible single-line disclosure in the same style as Notepad's location dropdown, above the WhatsApp button (placeholder `e.g. Ikeja Ward 04, PU 012 or IReV`). Pre-filled from Field Dispatch `localStorage` (`vk_dispatch_sticky`: location + PU code) on load and on each drawer open if empty; remains editable and never writes back to Field Dispatch.
- **Export:** "Copy Flag Summary to WhatsApp" — if all numeric fields are 0/empty, the button is dimmed (`opacity-50`) and shows toast *"Enter figures first"* instead of copying. Otherwise copies: location (if given); Card 1 status, turnout %, valid, rejected, accredited, registered (if Card 1 has data); Card 2 status, candidate names (default `1st`/`2nd`), votes, margin, cancelled votes (if Card 2 has data); footer *"Arithmetic check only — verify against physical EC8A / IReV."*
- **Disclaimer:**
  - *"Checks arithmetic consistency only — always verify against the physical Form EC8A and IReV portal."*

### Drawer 3: Graphic Studio (HTML5 Canvas Graphic Maker: Quote · Race · Stat · Waffle)
- **Engine:** 100% zero-dependency HTML5 Canvas. Replaces the former Quote Card and Snap Chart drawers (both removed; their saved-card storage `vk_quote_saved_cards` is deleted, not migrated). Drawing is gated on `document.fonts.load` (Oswald, Space Grotesk, Playfair Display, Inter, Montserrat) plus loading of the icon SVGs, so offline fonts and glyphs are ready first.
- **Shell:** One home card "Graphic Studio" (`drawer-graphic`). Sticky live preview (max 31vh, expandable to 68vh via the expand button or a double-tap/double-click on the canvas) with a 4-way mode toggle beneath it: `Quote | Race | Stat | Waffle`. Action row: `Shuffle Style` (Quote and Stat only) and `Add to Gallery` (all modes). Export row `Copy`, `Share`, `Export` (all three use the same Notepad button style, no emerald primary) sits at the end of the controls, scrolls with the content and is not pinned.
- **Shared controls (identical order for every mode, below the mode fields):** Status Flag (`None | Update | Breaking | Custom` with a free-text field for Custom), Auto timestamp toggle (`HH:MM, DD MMM`, set at export time), Footer Text (optional, no PRESSPADI watermark anywhere), Aspect Ratio (`4:5` 1080×1350 default, `1:1` 1080×1080, `9:16` 1080×1920), Theme, Palette.
- **Themes:** `Impact` (Oswald / Space Grotesk), `Classic` (Playfair Display / Inter), `Modern` (Space Grotesk / Montserrat). Quote marks are drawn as vector marks per theme (blocks, curl, slash).
- **Palettes (from `VK_DATA.graphicStudio.palettes`):** `Urgent`, `Night`, `Mono`, `Cool`, `Eco`, `Ruby`, shown as compact buttons with overlapping bg/accent dots, plus a `Solid | Gradient` toggle. Tapping the active palette again swaps its background and accent colours (shown with [`icons/icon-cycle.svg`](icons/icon-cycle.svg)).
- **Quote:** Quote Text (word-count hint, soft warning over 45 words), Source / Author, Quote Size (`Large | Medium | Small | Off`). `Shuffle Style` cycles the layouts available for the theme. Defaults: `Every vote must count, and every count must be seen to be transparent.` / `Election Observer Briefing`.
- **Race:** Headline, optional Subtitle, bar style (Segmented Blocks, auto-switch to Solid above 40 units, or Solid Bar), optional Target line and Total units, 1-4 contenders (name, party code, colour, optional portrait photo with person-icon fallback, score steppers), Background (`None | Map | People | Ballot`). Party colours come from the 22 registered parties in `VK_DATA.graphicStudio.parties`; a custom colour overrides them.
- **Stat:** Headline, Number, Subtitle, Background (`None | Map | People | Ballot`); `Shuffle Style` cycles four number styles (solid, shadow, outline, offset).
- **Waffle:** Headline, Part and Total with a live percentage readout, Subtitle; 10×10 grid. `Shuffle Style` cycles the cell shape `Square (default) → Circle → Person`; the Person shape is drawn from [`icons/icon-waffle-person.svg`](icons/icon-waffle-person.svg), tinted to the palette.
- **Backdrop glyphs:** Map, People and Ballot backdrops and the default contender avatar are drawn from [`icons/icon-ng-map.svg`](icons/icon-ng-map.svg), [`icons/icon-person.svg`](icons/icon-person.svg) and [`icons/icon-ballot.svg`](icons/icon-ballot.svg), tinted to the palette; no inline Path2D glyphs.
- **Gallery:** Stores JSON recipes (no PNG data URLs) in `localStorage` key `vk_graphic_studio_gallery`, max 12. Thumbnails are re-rendered from recipes; tap restores, × opens a delete confirm bar (`#gs-delete-confirm`, Notepad style), `Download All` appears when 2+ items exist.
- **Save choice:** When the editor was opened from a gallery item, `Add to Gallery` shows a bar (`#gs-save-confirm`) with `Update` (replaces that item in place) or `Save as New`. Otherwise it saves as new. An `Editing: saved [mode] graphic` label shows while linked. Restore links the editor to the item; deleting it unlinks.
- **Limit:** Saving a 13th item is blocked with "You've reached the limit of 12 gallery graphics. Please delete some before adding more." Updates never hit the limit.
- **Race portraits:** Stored in the recipe as a 256px square JPEG data URL (quality 0.85), cover-cropped. Restored portraits render again on reopen.
- **Export:** `Copy` uses async `ClipboardItem` with download fallback; `Share` uses the Web Share API with files, falling back to download; `Export` saves a PNG. The timestamp is generated fresh at export.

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
- **Quick Contacts (`localStorage`):**
  - Starts with one Name/Number card; "Add Contact" (centred below the cards) adds more.
  - Each card row: trash button on the left; then, right-aligned, WhatsApp (`https://wa.me/`, labelled "WA") and Call (`tel:`) buttons, both 96px wide to match the Emergency and INEC Call buttons.
- **Pre-Loaded National Emergency Contacts (from `VK_DATA.emergency` in [`data.js`](data.js)):**
  - Nigeria (`112`)
  - Lagos (`767`)
- **INEC Numbers (from `VK_DATA.emergency.inec` in [`data.js`](data.js)):**
  - Toll-free `4632` and Direct `+234 908 444 4333`, each with its own Call button.
  - Row of four social icon buttons (X, Facebook, Instagram, YouTube) opening INEC's official pages in a new tab.
- **Field Safety Checklist:**
  - Static 8-point protocol (bookmark-icon list): INEC accreditation & Press ID, power bank & airtime, back up media, emergency contacts saved, neutral clothing, live location + check-ins, exit route & safe space, no filming inside booths or of Register/ballot boxes/result sheets without consent.

### Drawer 7: Verify (Copy-to-Clipboard Prompt Builders)
- **Data Source:** Read from `VK_DATA.prompts` in [`data.js`](data.js). Three prompts only: `verification-check`, `fact-check-story`, `meta-ai-topic-search`.
- **Layout:** Three individual collapsible dropdown cards, each with prompt title and chevron indicator that expands to show description, field inputs, and "Copy Prompt" action.
- **Interactive Prompt Builders:**
  - *Verification Check (`verification-check`):* One `material` textarea (URL, pasted claim, or WhatsApp forward). Produces a verification-only assessment (Text / Media / Source, traffic-light status). Does not write news copy.
  - *Fact-Check Story (`fact-check-story`):* One `material` textarea (URL, claim, or pasted text). Produces headline options, a ~50-word summary, up to five verdict-rated claims, sources, and editor's notes.
  - *Social Topic Search (Meta AI) (`meta-ai-topic-search`):* Slots for `topic` (required, inline error and red highlight if blank, cleared on typing), `location` (optional, placeholder only), `languages` (optional, placeholder only), `days` (placeholder `e.g. 5`, default `5`), and `count` (placeholder `e.g. 10`, default `10`). The `{{scope}}` token is built on Copy from location/languages (e.g. "Search posts in Lagos, in Yoruba."; blank values fall back to "any location" / "any language"). Produces a ranked list of public Instagram, Facebook, and Threads posts with flags for suspected viral rumours.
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
