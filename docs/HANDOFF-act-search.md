# Handoff: Electoral Act search (for Claude in VS Code)

## Goal
Journalists search the full Electoral Act 2026 in the PWA and never get a false
"no results" or a mislabelled provision. Legal text is shown exactly as in the file.

## Files
| File | Action |
|---|---|
| `electoral-act.js` | Replace the old one. 227 entries: 156 sections, 69 schedule/transitional, 2 preliminary |
| `act-search.js` | New. Load after `electoral-act.js` |
| `act-search.test.js` | New. Run `node act-search.test.js` from the folder holding both files |

## Do these first: read the existing code
Find every use of `VK_ACT_SECTIONS`, `VK_ACT_META`, `.section` and `totalSections`,
and the current search function. Report what you find before changing it.

## Changes
1. **Use `VKActSearch(query, VK_ACT_SECTIONS)`** in place of the current search.
   It returns `{ entry, match, note }` in display order.
2. **Line breaks.** `text` contains hard line breaks in mid-sentence, so
   "accredited observers" (section 58) failed to match. `VKActSearch` handles this.
   Any other text matching (highlighting, Q&A lookup) must use
   `VKActSearch.normalise` or treat all whitespace as one space.
   - Highlighting must work across a line break: join the query words with `\s+`
     (escape regex characters first).
   - On narrow screens, show single `\n` as a space and keep blank lines (`\n\n`)
     as paragraph breaks.
3. **Labels.** Display `entry.label`. Never build `"Section " + entry.section`:
   schedule ids look like `S1-12`, `S1-TF003`, `S2`, `S3-EC1`, `TP`.
   Do not convert `section` to a number or sort by it. Keep the file order.
4. **Related results.** When `match === 'related'`, mark the result "Related" and
   show `note` if there is one, so it is not read as the Act using that word.
5. **No results.** Show "No match in the Act text. Try a different word or a
   section number." Never imply that the Act says nothing on the topic.
6. **Links from Q&A** (`section: "47"`) must still open the same section.
7. **PDF.** `VK_ACT_META.pdfPath` must open the same PDF the text came from.
8. **Offline.** Add `act-search.js` to the service worker's cached files and bump
   the cache version so installed phones get the new data.

## Acceptance checks (in the running app, on a phone, offline)
- `node act-search.test.js` passes.
- "accredited observers" finds Section 58.
- "BVAS" finds Sections 47 and 62, marked Related.
- "over-voting" finds Section 51.
- "para 12" opens First Schedule, para 12.
- "47" opens Section 47 first.
- A Q&A section link still works.

## Do not
- Do not edit, reflow, correct or summarise the legal text. Source typos stay.
