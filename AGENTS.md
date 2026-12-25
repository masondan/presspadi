# PressPadi — Agent Guidelines

PressPadi is a lean, mobile-first, offline-ready Progressive Web App (PWA) designed for field journalists covering Nigeria's 2027 General Elections.

## Mandatory Operating Rules
- **Edit Existing Files:** This app may already be partly built. Edit existing files; never recreate them without asking.
- **Consult Specification:** Read [`docs/spec.md`](docs/spec.md) before changing how a feature behaves.
- **Consult Milestones:** Read [`MILESTONES.md`](MILESTONES.md) when planning or starting a feature.
- **Maintain Milestones:** Update [`MILESTONES.md`](MILESTONES.md) when a milestone is completed or changed. Skip minor fixes.
- **Service Worker Versioning:** Change the cache version (`CACHE_VERSION`) in [`sw.js`](sw.js) whenever cached files change.

## Tech Stack & Architecture Constraints
- **Zero Build / Zero Backend:** Pure HTML5, Tailwind CSS (via CDN with local CSS fallbacks in a `<style>` block), and Vanilla JavaScript. No npm, no frameworks (no React, Svelte, or Vue), no Node build step, no backend server, and no live AI API calls.
- **Deployment:** Directly deployable to Cloudflare Pages from the repository root folder.
- **Separation of Content:** Keep all editable reference content (Electoral Act law Q&As, prompt templates, third-party URLs, emergency numbers) separated inside [`data.js`](data.js). Do not hardcode dynamic data in [`index.html`](index.html).
- **Offline Fonts & Assets:** All font files (Inter + editorial fonts) are stored locally in [`fonts/`](fonts/). Use local `@font-face` rules. Never request external font CDNs. All fonts and icons must be cached in [`sw.js`](sw.js).
- **Canvas Timing:** Always gate Canvas rendering behind `document.fonts.ready` to ensure offline fonts are fully decoded before drawing.

## Visual Design & UX Rules
- **Civic Aesthetic:** Clean, calm, high-contrast palette:
  - Deep Emerald (`#0B3D2E`) primary
  - Slate (`#0F172A`) text
  - Off-White (`#F8FAFC`) background
  - Semantic status indicators (Green `#16A34A`, Amber `#D97706`, Red `#DC2626`).
- **Typography:** Local `Inter` font for the application shell and standard controls.
- **Home Navigation:** Compact header ("NG Election Toolkit · 2027") with live offline status badge, followed by a 2-column grid of touch-friendly cards with icons and 2-word labels.
- **Drawer Interaction:** Tapping any card opens a full-height bottom-sheet drawer with a sticky top bar, tool title, and a minimum 44px close button. Lock background scroll (`body.vk-drawer-open`) while drawers are active. No cramped bottom tab bars.
- **Touch & Accessibility:** Generous tap targets (>= 44px height), smooth transitions, clear ARIA dialog attributes (`role="dialog"`, `aria-modal="true"`), and zero console errors.

## Project File Map
```
presspadi/
├── index.html            # Main app shell, 8 modal drawers, UI styling & tool script logic
├── data.js               # Structured data: Pocket Law Q&As, prompts, tools/links, emergency contacts
├── manifest.json         # PWA web app manifest (standalone, theme #0B3D2E, background #F8FAFC)
├── sw.js                 # Service worker with cache-first strategy for app shell, fonts, and icons
├── AGENTS.md             # Agent principles, constraints, workflow rules, and file map
├── MILESTONES.md         # Project implementation status, completed features, and next tasks
├── quote-card-prompt.md  # Detailed prompt specification for QuoteCard Express canvas tool
├── docs/
│   └── spec.md           # Exhaustive feature specifications for all 8 drawers & safeguards
├── fonts/                # 15 local variable TTF font files (Inter, Cormorant, Newsreader, etc.)
└── icons/                # 22 local SVG UI and app icons
```

## The 8 Interactive Drawers (Overview)
1. **Pocket Law:** Electoral Act 2026 scenario accordions with keyword search (reads from [`data.js`](data.js)).
2. **EC8A Check:** Form EC8A arithmetic calculator flagging over-voting, turnout, and inconclusive lead risk.
3. **Quote Card:** High-resolution standalone Canvas social quote card generator with 3 themes, 6 shuffle layouts and 6 palettes.
4. **Snap Chart:** Pure HTML5 Canvas graphic maker with 3 templates (Race Lanes, Big Stat, Waffle), Dark/Light themes, contrast-safe accents + PNG download/copy.
5. **Field Dispatch:** Polling unit notepad with quick status chips, localStorage persistence, and WhatsApp export.
6. **Contacts & Safety:** Editable newsroom contacts, Nigerian emergency hotlines, and 6-point safety checklist.
7. **Prompts:** Structured election reporting AI prompt builders with 1-tap copy (zero data sent to server).
8. **Tools & Links:** Curated external directory for INEC portals, fact-checkers, and transcription tools.
