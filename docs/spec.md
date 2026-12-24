# VoteKit NG — Technical & Feature Specification

## 1. System Overview & Architecture

VoteKit NG is a lean, mobile-first, offline-ready Progressive Web App (PWA) built specifically for journalists covering Nigeria's 2027 General Elections.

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
  - Pinned banner at the bottom: *"Quick reference only — verify against the official Electoral Act 2026 PDF before publishing."*

### Drawer 2: EC8A Check (Offline Arithmetic Validation Calculator)
- **Inputs:**
  - Large numeric inputs: Registered Voters, Accredited Voters (BVAS), Total Valid Votes, Rejected/Invalid Votes.
  - Collapsible optional section: "Leading Candidate Margin of Lead" and "Cancelled Votes".
- **Real-Time Validation Rules:**
  - **MATH HOLDS (Green Banner):** `(Total Valid Votes + Rejected Votes) <= Accredited Voters` AND `Accredited Voters <= Registered Voters`.
  - **RED FLAG: OVER-VOTING (Red Banner):** `(Total Valid Votes + Rejected Votes) > Accredited Voters` (displays exact excess count) OR `Accredited Voters > Registered Voters`.
  - **INCONCLUSIVE RISK (Amber Banner):** Triggered when `Cancelled Votes > Margin of Lead` (displays difference and highlights statutory risk).
- **Metrics & Exports:**
  - Live Turnout % calculation: `(Accredited Voters / Registered Voters) * 100`.
  - "Copy Flag Summary to WhatsApp": Generates a pre-formatted WhatsApp message detailing status, turnout %, voter tallies, and warnings.
- **Disclaimer:**
  - *"Checks arithmetic consistency only — always verify against the physical Form EC8A and IReV portal."*

### Drawer 3: QuoteCard Express (HTML5 Canvas Social Graphic Engine)
- **Standalone Engine:** Pure HTML5 Canvas graphic generator complying with [`quote-card-prompt.md`](quote-card-prompt.md).
- **Default State on Load:**
  - Quote Text: `Every vote must count, and every count must be seen to be transparent.`
  - Source / Author: `INEC Observer Briefing`
  - Footer Text: Empty with placeholder `'Brand, Name or Tag'`
- **Mobile-First Layout:**
  - Live Canvas preview pinned at the top on mobile screens, with compact controls stacked beneath so updates are visible without continuous vertical scrolling.
  - Desktop studio layout: Controls on the left, canvas preview on the right.
- **Controls & Options:**
  - Multi-line Quote Text input.
  - Auto-growing Source/Author textarea (preserves manual Return line breaks).
  - Optional Footer input.
  - Aspect Ratio: `4:5` (Social Portrait, default 1080×1350), `1:1` (Square 1080×1080), `9:16` (Story 1080×1920).
  - 6 Themes: `Editorial & Clean`, `Bold & Impactful`, `High-Fashion Glossy`, `Prestige Literary Journal`, `Modern & Minimalist`, `Vintage Newspaper`.
  - 8 Palettes + 2 Linear Gradients + Mix It Up:
    - *Alabaster & Charcoal:* `#F7F5F0`, `#1C1C1C`, `#8C8275`
    - *Sage Mist & Forest:* `#E3EAE2`, `#1B362D`, `#C46D5E`
    - *Blush Clay & Burgundy:* `#F3E2DF`, `#4A1525`, `#B88A44`
    - *Cobalt Electric & Cream:* `#173F9C`, `#FAF6EE`, `#F25C3B`
    - *Obsidian & Acid Lime:* `#121316`, `#D4F238`, `#9CA3AF`
    - *Lavender Dusk & Plum:* `#EAE4F2`, `#2B193D`, `#7C6BA8`
    - *Aso Rock Sunset (Gradient):* `#0B3D2E` → `#C88A2E`, `#FAF6EE`, `#F3D28B`
    - *Midnight Ballot (Gradient):* `#0F172A` → `#1E3A8A`, `#F8FAFC`, `#FB7185`
    - *Mix It Up:* Harmonious random pairings.
  - Quote Marks: `Large` (3.5x–4.5x quote font size above text), `Medium` (2.2x–2.8x above text), `Small` (inline 1.5x at start), `Off`.
- **Typography & Canvas Logic:**
  - Zero filler metadata (no faux issue numbers, volume markers, dates).
  - Shuffle Layout button cycling through structural archetypes (asymmetric left-aligned with accent rule, centered serif with hairline divider, full-bleed color/gradient block, bottom broadsheet, framed gallery card).
  - Responsive auto-scaling typography and line wrapping preventing edge clipping.
  - Procedural Canvas textures (paper grain, linen weave, halftone dot grid, hairline borders) without external assets.
- **Action Suite & Saved Looks:**
  - "Shuffle Layout" button.
  - "Save Look" button: Captures snapshot into a persistent thumbnail strip with recall, individual delete, and "Download All Saved" batch export when 2+ looks exist.
  - "Copy Image": Asynchronous `navigator.clipboard.write([new ClipboardItem({'image/png': blob})])` with toast confirmation.
  - "Download PNG": High-resolution PNG file download.

### Drawer 4: Snap Chart (HTML5 Canvas Bar Chart Maker)
- **Engine:** 100% zero-dependency HTML5 Canvas rendering (no Chart.js or D3).
- **Templates:**
  - "Turnout vs. 2023": Side-by-side or stacked comparative bars (Registered vs. Accredited voters) with automatic turnout percentage badges.
  - "Margin of Lead vs. Cancelled Votes": Contrasting comparison bars highlighting margin versus cancelled vote risk.
- **Customization & Export:**
  - Editable chart title, location / source line, and numeric values triggering instant redraws.
  - 1-tap "Download PNG" for instant attachment to field reports or social posts.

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

### Drawer 7: Prompts (Copy-to-Clipboard Prompt Builders)
- **Data Source:** Read from `VK_DATA.prompts` in [`data.js`](data.js).
- **Interactive Prompt Builders:**
  - *The Fact-Check Builder:* Slots for Candidate Name and Claim/Topic.
  - *The Verification Checklist:* Slot for Claim/Topic, produces step-by-step verification protocol.
  - *Promise vs. Record Tracker:* Slots for Candidate/Official, Stated Promise, and Actual Voting/Spending Record.
  - *Pidgin & Broadcast Rewriter:* Slots for Formal News Text and Target Audience (Radio Broadcast / Pidgin English).
- **Execution:**
  - Merges slots into structured prompt on demand.
  - 1-tap "Copy Prompt" button with brief "Copied!" toast.
  - Notice: *"Paste into Gemini, ChatGPT, or Meta AI — zero data leaves this app."*

### Drawer 8: Tools & Links (Curated Directory)
- **Data Source:** Read from `VK_DATA.links` in [`data.js`](data.js).
- **Targeting:** External links open in `target="_blank" rel="noopener"`.
- **Curated Sections:**
  - **Official INEC:** IReV Portal (`https://inecelectionresults.ng/`), INEC Website (`https://www.inecnigeria.org/`).
  - **Fact-Check & Verify:** Google Fact Check Explorer (`https://toolbox.google.com/factcheck`), InVID/WeVerify extension (`https://chromewebstore.google.com/detail/fake-news-debunker-invid/mhccpoafgdgbhnjfhkcmgknndkeenfhe`), Dubawa (`https://dubawa.org/`), MyAIFactChecker (`https://www.myaifactchecker.org/`).
  - **Transcription & Research:** Google NotebookLM (`https://notebooklm.google.com/`), Google Pinpoint (`https://journaliststudio.google.com/pinpoint/`), oTranscribe (`https://otranscribe.com/`), Google Alerts (`https://www.google.com/alerts`).
- **Practical Workflow Tip Box:**
  - *"Tip: Record interviews with your phone's built-in Voice Recorder app, then upload the audio file to NotebookLM for a free transcript."*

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
