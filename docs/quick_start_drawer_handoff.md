# Handoff: Quick Start Video Drawer

This document specifies the implementation of the **Quick Start** video guide drawer for **PressPadi**. Before making edits, follow all mandatory rules in `AGENTS.md` (edit existing files, keep dynamic content in `data.js`, bump `CACHE_VERSION` in `sw.js`, and keep everything zero-build Vanilla JS/HTML/Tailwind).

---

## 1. Feature Overview & UX Decisions
- **Entry Point:** Add a **Quick Start** text link directly beside the existing `About PressPadi` link in the home screen footer (with a small play icon, `>= 44px` tap target, separated by a subtle `•` dot).
- **Drawer Pattern:** Standard PressPadi bottom-sheet drawer (`role="dialog"`, `aria-modal="true"`, sticky `#0B3D2E` header with title `Quick Start` and `>= 44px` close button, `body.vk-drawer-open` scroll lock).
- **Layout:** No top intro paragraph and no "0/8 watched" progress counter. Render videos as stacked horizontal cards grouped under 3 uppercase section labels: **Graphic Studio**, **Verify**, and **More tools**.
- **Thumbnails:** Clean `9:16` WebP screenshots (`58px` wide, `aspect-ratio: 9 / 16`, `object-cover`, rounded corners) with a centered translucent play icon overlay. **Do not bake or overlay text** onto the thumbnail.
- **Footer:** Simple centered **Feedback** email link (`mailto:dan@danmason.co.uk?subject=PressPadi%20Quick%20Start%20Feedback`).
- **Offline Strategy:** Pre-cache the 8 lightweight `.webp` thumbnails in `sw.js` so the drawer opens instantaneously offline. **Do not** attempt to cache the videos; stream them via YouTube on tap.

---

## 2. Playback Approach (YouTube Shorts)
Each video is hosted as a **YouTube Short**. Two safe ways to handle playback when a card is tapped (pick **Option A** as the cleanest default for a PWA):
- **Option A (Superseded — current build uses native `<video>`):** The player is a full-height `.vk-drawer` with the standard dark green top bar and X close. The 9:16 video sits on a white rounded card (no dark overlay, no 320px/62vh caps) and scales to the available height within the 480px column. Previous/Next are 44px emerald outline icon buttons constrained to video width, with the title and "n of 8" position between them. Clear the `<video>` `src` on close so playback stops. If `navigator.onLine === false`, show a calm offline message on the stage.
- **Option B (Direct Link):** Open the YouTube Shorts URL directly in a new tab/YouTube app (`target="_blank" rel="noopener"`).

---

## 3. Data to Add to `data.js`
Add a structured `QUICK_START_GROUPS` array to `data.js` (do **not** hardcode this data inside `index.html`):

```javascript
const QUICK_START_GROUPS = [
  {
    label: 'Graphic Studio',
    videos: [
      {
        id: 'gs-quotes',
        title: 'Quotes',
        desc: "Create and share quick quotes or smart news alerts with 'breaking' flag and timestamp",
        thumb: 'thumbs/thumb-graphic-studio-quote.webp',
        youtubeId: 'D-cDbsfsSlY',
        url: 'https://youtube.com/shorts/D-cDbsfsSlY'
      },
      {
        id: 'gs-race',
        title: 'Race Chart',
        desc: 'Display the progress of candidates or parties with flexible bars, images and targets',
        thumb: 'thumbs/thumb-graphic-studio-race.webp',
        youtubeId: 'jgQ6LhI_rOE',
        url: 'https://youtube.com/shorts/jgQ6LhI_rOE'
      },
      {
        id: 'gs-stat-waffle',
        title: 'Stat & Waffle',
        desc: 'Make an impact with one big number or visualise percentages with a waffle chart',
        thumb: 'thumbs/thumb-graphic-studio-stat.webp',
        youtubeId: 'gHuWPqK1mUQ',
        url: 'https://youtube.com/shorts/gHuWPqK1mUQ'
      }
    ]
  },
  {
    label: 'Verify',
    videos: [
      {
        id: 'verify-prompts',
        title: 'AI prompts',
        desc: 'Check the authenticity of stories, create fact-checks and search social media',
        thumb: 'thumbs/thumb-verify-prompts.webp',
        youtubeId: '__m06rVGN1w',
        url: 'https://youtube.com/shorts/__m06rVGN1w'
      },
      {
        id: 'verify-tools',
        title: 'AI Tools',
        desc: 'Online tools and extensions to help check if an image or video is AI-generated',
        thumb: 'thumbs/thumb-verify-tools.webp',
        youtubeId: 'VKgY3iX_WCw',
        url: 'https://youtube.com/shorts/VKgY3iX_WCw'
      }
    ]
  },
  {
    label: 'More tools',
    videos: [
      {
        id: 'pocket-law',
        title: 'Pocket Law',
        desc: 'A quick reference tool for the Electoral Act 2026, plus INEC Media Guidelines',
        thumb: 'thumbs/thumb-pocket-law.webp',
        youtubeId: 'UZuYItT6jGQ',
        url: 'https://youtube.com/shorts/UZuYItT6jGQ'
      },
      {
        id: 'voting-check',
        title: 'Voting Check',
        desc: 'Spot check the election form maths for turnout, over-voting and margin of lead',
        thumb: 'thumbs/thumb-voting-check.webp',
        youtubeId: 'J7UX9yntucc',
        url: 'https://youtube.com/shorts/J7UX9yntucc'
      },
      {
        id: 'notepad-contacts',
        title: 'Notepad & Contacts',
        desc: 'Quick and easy notepad plus quick contacts and field safety checklist',
        thumb: 'thumbs/thumb-notebook-contacts.webp',
        youtubeId: 'SMW4DKMQupc',
        url: 'https://youtube.com/shorts/SMW4DKMQupc'
      }
    ]
  }
];
```

> **Note:** Check the exact filename spelling for `thumb-notebook-contacts.webp` in the `thumbs/` folder so it matches the path above. Optional: you can also add `duration` (e.g., `'0:52'`) to each object if you want the small corner pill displayed on the thumbnail.

---

## 4. Files to Update Checklist
1. **`data.js`** — Add `QUICK_START_GROUPS` (above).
2. **`index.html`**
   - Update the home screen footer to include the **Quick Start** button beside **About PressPadi**.
   - Add the `#drawer-quickstart` bottom-sheet drawer matching existing drawer styling and ARIA attributes.
   - Add the JS to render `QUICK_START_GROUPS` into the drawer, handle open/close with `body.vk-drawer-open`, and open the full-height 9:16 player (`#qs-player`, native `<video>`, clearing `src` on close) with icon Previous/Next navigation, title and position caption, and an offline fallback message.
   - Include the centered **Feedback** (`mailto:dan@danmason.co.uk`) footer link inside the drawer.
3. **`sw.js`**
   - Add all 8 `thumbs/*.webp` paths to the precache asset list.
   - Bump `CACHE_VERSION` (or let `.githooks/pre-commit` bump it on commit).
4. **`MILESTONES.md`** — Log completion of the Quick Start video guide drawer.