import json
import re
from pathlib import Path
from pypdf import PdfReader

HERE = Path(__file__).resolve().parent
PDF_PATH = HERE / "ElectoralAct2026.pdf"
OUT_PATH = HERE.parent / "electoral-act.js"

reader = PdfReader(str(PDF_PATH))

# 1. Build exact title lookup from Arrangement of Sections (PDF pages 2-7, i.e. indexes 1-6)
toc_text = "\n".join((reader.pages[i].extract_text() or "") for i in range(1, 7))
titles = {}
for m in re.finditer(r"(?m)^\s*(\d{1,3})\.\s+(.+)$", toc_text):
    num = m.group(1)
    if 1 <= int(num) <= 156 and num not in titles:
        titles[num] = re.sub(r"\s+", " ", m.group(2)).strip()

# 2. Extract statutory body (scan from page 7 onward so Sections 1-6 are never skipped)
raw_text = "\n".join((reader.pages[i].extract_text() or "") for i in range(6, 85))

# Trim strictly to the start of the Act's body and before "SCHEDULES"
start_match = re.search(r"1\.\s*\(1\)\s*The\s+Independent", raw_text)
if start_match:
    raw_text = raw_text[start_match.start():]

sched_match = re.search(r"(?m)^\s*SCHEDULES\s*$", raw_text)
if sched_match:
    raw_text = raw_text[:sched_match.start()]

# 3. Map each section number 1..156 in exact order
section_heads = []
for n in range(1, 157):
    pat = re.compile(rf"(?m)(?:^|\n)\s*{n}\.\s*(?=\(?[A-Za-z1‘'\"])")
    search_from = section_heads[-1][2] if section_heads else 0
    m = pat.search(raw_text, pos=search_from)
    if m:
        section_heads.append((str(n), m.start(), m.end()))
    else:
        print(f"WARNING: Could not find start of Section {n}")

part_names = {
    "PART I": "PART I — ESTABLISHMENT AND FUNCTIONS OF INEC",
    "PART II": "PART II — STAFF OF THE COMMISSION",
    "PART III": "PART III — NATIONAL REGISTER OF VOTERS AND VOTERS' REGISTRATION",
    "PART IV": "PART IV — PROCEDURE AT ELECTION",
    "PART V": "PART V — POLITICAL PARTIES",
    "PART VI": "PART VI — PROCEDURE FOR ELECTION TO AREA COUNCIL",
    "PART VII": "PART VII — ELECTORAL OFFENCES",
    "PART VIII": "PART VIII — DETERMINATION OF ELECTION PETITIONS ARISING FROM ELECTIONS",
    "PART IX": "PART IX — MISCELLANEOUS PROVISIONS",
}

def detect_part(num: int) -> str:
    if num <= 7: return part_names["PART I"]
    if num == 8: return part_names["PART II"]
    if num <= 23: return part_names["PART III"]
    if num <= 74: return part_names["PART IV"]
    if num <= 101: return part_names["PART V"]
    if num <= 117: return part_names["PART VI"]
    if num <= 133: return part_names["PART VII"]
    if num <= 143: return part_names["PART VIII"]
    return part_names["PART IX"]

sections = []
for idx, (sec_num, _start, body_start) in enumerate(section_heads):
    body_end = section_heads[idx + 1][1] if idx + 1 < len(section_heads) else len(raw_text)
    body = raw_text[body_start:body_end].strip()

    body = re.sub(r"(?m)^\s*PART\s+[IVX]+.*$", "", body).strip()
    # Drop running page headers and "Cap. C23, LFN, 2004" margin references
    body = re.sub(r"(?m)^\s*ELECTORAL ACT, 2026\s*$", "", body)
    body = re.sub(r"(?m)^\s*Cap\.\s*[A-Z0-9]+,\s*LFN,\s*\d{4}\s*$", "", body)

    # Drop the marginal note (section title printed in the margin) — remove its last
    # occurrence when it sits at the start of a line.
    title = titles.get(sec_num)
    if title:
        words = [re.escape(w) for w in title.split()]
        pat = re.compile(r"(?m)^[ \t]*" + r"\s+".join(words) + r"[ \t]*$")
        hits = list(pat.finditer(body))
        if hits:
            h = hits[-1]
            body = body[:h.start()] + body[h.end():]
        else:
            # Marginal note sometimes trails the final line of a very short section
            body = re.sub(r"\s*" + r"\s+".join(words) + r"\s*$", "", body)

    # Any remaining inline "Cap. XX, LFN, YYYY" margin reference
    body = re.sub(r"\s*Cap\.\s*[A-Z0-9]+,?\s*LFN,?\s*\d{4}", "", body)
    body = re.sub(r"(?m)^[ \t]*Act No\.\s*\d+,\s*\d{4}[ \t]*$", "", body)

    # Trailing wrapped part heading fragments (e.g. "REGISTRATION") that bleed in
    # from the next Part's title: drop trailing all-caps lines.
    body = body.rstrip()
    while True:
        last = body.rsplit("\n", 1)[-1].strip()
        if last and re.fullmatch(r"[A-Z][A-Z’' ,&—\-]*", last) and len(last) > 3:
            body = body[: len(body) - len(body.rsplit("\n", 1)[-1])].rstrip()
        else:
            break

    body = re.sub(r"[ \t]+", " ", body)
    body = re.sub(r"(?m)^ +| +$", "", body)
    body = re.sub(r"\n{3,}", "\n\n", body).strip()

    sections.append({
        "section": sec_num,
        "title": titles.get(sec_num, f"Section {sec_num}"),
        "part": detect_part(int(sec_num)),
        "text": body,
    })

meta = {
    "title": "Electoral Act, 2026",
    "assentedDate": "2026-02-18",
    "repeals": "Electoral Act, No. 13, 2022 (Section 154)",
    "totalSections": len(sections),
    "pdfPath": "./docs/ElectoralAct2026.pdf",
}

OUT_PATH.write_text(
    "// Auto-generated from ElectoralAct2026.pdf — do not edit manually.\n"
    f"window.VK_ACT_META = {json.dumps(meta, indent=2, ensure_ascii=False)};\n\n"
    f"window.VK_ACT_SECTIONS = {json.dumps(sections, indent=2, ensure_ascii=False)};\n",
    encoding="utf-8",
)

print(f"Wrote {len(sections)} sections to {OUT_PATH} ({OUT_PATH.stat().st_size / 1024:.1f} KB)")
print("First section:", sections[0]["section"], "| Last section:", sections[-1]["section"])