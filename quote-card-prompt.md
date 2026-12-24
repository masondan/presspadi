# QuoteCard Express — Specification (HTML5 Canvas)

Build a standalone, interactive HTML5 Canvas quote-card generator that turns a single quote into a downloadable, high-resolution social graphic (100% client-side, zero external dependencies, works offline).

## Initial Sample Content
Pre-populate on load with:
- **Quote Text:** `Every vote must count, and every count must be seen to be transparent.`
- **Source / Author:** `INEC Observer Briefing`
- **Footer Text:** Leave empty with placeholder `'Brand, Name or Tag'`

## Mobile-First Workspace Layout
- **Mobile:** Pin/keep the live HTML5 Canvas preview clearly visible at the top of the drawer, with compact controls stacked directly underneath so users see live edits without scrolling up and down.
- **Desktop:** Clean distraction-free studio with controls on the left and the single large hero preview on the right.
- Render internally at high resolution (e.g., 1080×1350 for 4:5).

## Live Controls
1. **Quote Text** (multi-line textarea)
2. **Source / Author** (auto-growing textarea starting at 1 line; supports manual Return line breaks)
3. **Footer Text** (optional text input, placeholder `'Brand, Name or Tag'`)
4. **Aspect Ratio:** Default `4:5`, plus `1:1` (Square) and `9:16` (Story)
5. **Theme** (dropdown with these exact 6 options):
   - Editorial & Clean
   - Bold & Impactful
   - High-Fashion Glossy
   - Prestige Literary Journal
   - Modern & Minimalist
   - Vintage Newspaper
6. **Palette** (custom dropdown or swatch selector showing color dots/gradient previews, plus randomizer):
   - **Alabaster & Charcoal:** Warm Off-White `#F7F5F0`, Deep Charcoal `#1C1C1C`, Muted Taupe `#8C8275`
   - **Sage Mist & Forest:** Soft Pastel Sage `#E3EAE2`, Deep Forest `#1B362D`, Terracotta Accent `#C46D5E`
   - **Blush Clay & Burgundy:** Dusty Blush `#F3E2DF`, Rich Burgundy `#4A1525`, Warm Gold `#B88A44`
   - **Cobalt Electric & Cream:** Vibrant Cobalt `#173F9C`, Soft Cream `#FAF6EE`, Tangerine Accent `#F25C3B`
   - **Obsidian & Acid Lime:** Matte Black `#121316`, Electric Lime `#D4F238`, Cool Gray `#9CA3AF`
   - **Lavender Dusk & Plum:** Pale Lavender `#EAE4F2`, Deep Plum `#2B193D`, Periwinkle `#7C6BA8`
   - **Aso Rock Sunset (Gradient):** Linear gradient Deep Emerald `#0B3D2E` → Warm Gold `#C88A2E`, Crisp Cream text `#FAF6EE`, Soft Gold accent `#F3D28B`
   - **Midnight Ballot (Gradient):** Linear gradient Deep Indigo `#0F172A` → Electric Slate `#1E3A8A`, Soft White text `#F8FAFC`, Coral accent `#FB7185`
   - **Mix It Up:** Generates harmonious random high-contrast or pastel editorial color pairings on shuffle
7. **Quote Marks:** `Large`, `Medium`, `Small`, `Off` (Default: `Large`)

## Strict Typography, Hierarchy & Design Rules
- **Zero Extra Artifacts:** Render ONLY the Quote Text, Source/Author, optional Footer Text, and Quote Marks. Strictly forbid fake magazine metadata, dates, issue numbers, or filler labels (such as `'Archive No. 01'`, `'Vol.'`, or `'Series'`).
- **Layout Archetypes & Shuffle:** Include a `'Shuffle Layout'` button that cycles through distinct structural compositions (e.g., asymmetric left-aligned with accent rule, classic centered serif with hairline divider, bold full-bleed color/gradient block, bottom-anchored broadsheet, framed gallery card) tailored to the selected Theme.
- **Quote Mark Scale, Placement & Auto-Alignment:** Quote marks always match the quote's text alignment (left, center, or right).
  - **Large:** Bold oversized architectural statement piece directly above the quote block at roughly 3.5x–4.5x quote font size (180px–260px on a 1080px canvas).
  - **Medium:** Prominent directly above the quote block at roughly 2.2x–2.8x quote font size.
  - **Small:** Inline at the very start of the first line of the quote in a contrasting display font at roughly 1.5x body font size.
- **Author Placement:** Always directly beneath the quote block (never detached in a header or footer), styled proportionally to the selected theme/layout (e.g., em-dash prefix, small caps, or italic serif). Auto word-wrap within safe inner margins (tighter max width when letter-spacing/uppercase tracking is applied) while respecting manual line breaks.
- **Footer Text Placement:** When provided, cleanly anchored inside the bottom safe zone, styled to match the active theme. On framed/double-bordered layouts, add generous bottom padding so it sits clearly above the inner border line.
- **Responsive Auto-Scaling:** Auto-calculate font size, line height, and word wrapping (including multi-line author text) so short one-liners and long multi-sentence quotes look balanced with generous margins and never clip.
- **100% Procedural Textures:** Draw subtle paper grain, linen weave, halftone dots, or editorial borders purely via Canvas API (zero external image dependencies).

## Actions & Saved Looks Drawer
Below the main canvas, include four primary action buttons:
1. **Shuffle Layout** (fresh layout variation with current text/settings)
2. **Save Look** (captures thumbnail snapshot + exact Theme, Palette, Quote Mark, Aspect Ratio, and Layout state into a compact `'Saved Looks'` thumbnail strip below)
3. **Copy Image** (copies high-res PNG to clipboard with brief `'Copied!'` confirmation)
4. **Download PNG** (exports full-resolution PNG file)

Clicking any thumbnail in `'Saved Looks'` restores that design onto the main canvas and updates all controls to match, with a small delete (`x`) option per thumbnail and a `'Download All Saved'` button when 2+ looks are saved.