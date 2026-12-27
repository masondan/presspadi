// PressPadi — Editable Content Store
// Keep ALL editable reference content here: Law Q&As, Prompt templates,
// Third-party tool links, and Emergency defaults.

const VK_DATA = {

// ---------------------------------------------------------------------
  // MEDIA GUIDELINES — INEC Online Media Accreditation Guidelines (s. 8–9)
  // ---------------------------------------------------------------------
  mediaGuidelines: {
    title: "INEC Media Accreditation Guidelines",
    sourceLabel: "INEC Accreditation Portal",
    sourceUrl: "https://imap.inecnigeria.org/guide",
    sections: [
      {
        id: "responsibilities",
        title: "Responsibilities of Accredited Journalists",
        ref: "Section 8",
        sourceUrl: "https://imap.inecnigeria.org/guide",
        items: [
          { code: "8(a)", text: "Display the identification tags issued by the Commission conspicuously at all times on Election Day and present them for verification when required." },
          { code: "8(b)", text: "Be present at polling units from the opening of the poll and cover all stages of the electoral process, including voter accreditation, voting and the counting of ballot papers, without interfering with proceedings or compromising the secrecy of the ballot." },
          { code: "8(c)", text: "Move only within authorised areas of the polling environment and interview voters, observers and other persons, provided such activities do not obstruct voting or the duties of election officials." },
          { code: "8(d)", text: "Cover the deployment of sensitive election materials to Registration Area Centres (RACs) and Polling Units (PUs) without interfering with the process." },
          { code: "8(e)", text: "Comply with applicable electoral laws, INEC regulations and guidelines, and the Media Code of Conduct for Election Coverage." },
          { code: "8(f)", text: "Report election-related events accurately, impartially and responsibly; verify information before publication or broadcast; and refrain from disseminating false information, unverified results, or content capable of inciting violence or undermining public trust. Official verification channels remain www.inecnigeria.org, verified handle @INECnigeria, and the INEC Citizens Contact Centre (ICCC)." },
          { code: "8(g)", text: "Respect the privacy, dignity and rights of voters, election officials, candidates and other electoral stakeholders." },
          { code: "8(h)", text: "Cover counting and collation procedures without handling electoral materials, interfering with election officials, or exceeding the access permitted by their accreditation." },
          { code: "8(i)", text: "Maintain professional conduct, comply with lawful directives issued by authorised election officials and security personnel, and observe applicable safety and security protocols." },
          { code: "8(j)", text: "Uphold the ethics of the journalism profession and ensure the responsible use of photographs, videos, social media and other reporting platforms." }
        ],
        note: "Non-compliance with these requirements may result in the suspension or revocation of media accreditation, in accordance with applicable laws and INEC regulations and guidelines."
      },
      {
        id: "prohibited",
        title: "Prohibited Conduct",
        ref: "Section 9",
        sourceUrl: "https://imap.inecnigeria.org/guide",
        items: [
          { code: "9(a)", text: "Film or photograph any person within the polling zone without that person's consent, subject to applicable laws and INEC guidelines." },
          { code: "9(b)", text: "Film or photograph any voter marking a ballot paper, or engage in any activity that compromises the secrecy of the ballot." },
          { code: "9(c)", text: "Film, photograph, copy or reproduce the Register of Voters, voter cards or any other document in a manner that violates voters' privacy or exposes their personal information." },
          { code: "9(d)", text: "Handle ballot papers, ballot boxes, result sheets or any other electoral materials, unless expressly authorised by law." }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------
  // POCKET LAW — Electoral Act 2026 quick reference
  // ---------------------------------------------------------------------
  law: {
    disclaimer: "For reference only. Check official sources.",
    pdfUrl: "./docs/ElectoralAct2026.pdf",
    sections: [
      {
        group: "Accreditation & Polling Unit",
        qa: [
          {
            question: "Can a voter be accredited without PVC and BVAS verification?",
            answer: "No. Voters must present a Permanent Voters Card (PVC) at the polling unit where they are registered, and the Presiding Officer must accredit them using BVAS (or another INEC-prescribed device).",
            section: "47"
          },
          {
            question: "What happens if BVAS fails completely at a polling unit?",
            answer: "Under the Act, if BVAS fails and a fresh device is not deployed, the election in that polling unit must be cancelled and rescheduled within 24 hours if INEC is satisfied the result will substantially affect the final outcome in the constituency.",
            section: "47"
          },
          {
            question: "What happens if votes cast exceed accredited voters (over-voting)?",
            answer: "Where the number of votes cast in a polling unit exceeds the number of accredited voters, the Presiding Officer must cancel the result for that unit. No return can be made until a fresh poll holds—unless INEC is satisfied the cancelled unit will not substantially affect the final result.",
            section: "51"
          },
          {
            question: "What happens if a voter accidentally spoils their ballot paper?",
            answer: "The voter may return the spoilt ballot to the Presiding Officer. If satisfied it was spoilt by accident, the Presiding Officer issues a replacement and immediately marks the spoilt ballot 'cancelled'.",
            section: "53"
          },
          {
            question: "Can a party agent assist a visually impaired or incapacitated voter?",
            answer: "No. A voter with a disability may be accompanied into the voting compartment by a person of their own choice after informing the Presiding Officer—but political party agents, candidates, and party officials are expressly barred from assisting.",
            section: "54"
          },
          {
            question: "Who is allowed inside a polling unit, and can journalists be removed?",
            answer: "The Presiding Officer regulates admission and excludes unauthorised persons, while allowing candidates, polling agents, poll clerks, and accredited observers. The Presiding Officer may remove anyone who behaves disorderly or disobeys a lawful order.",
            section: "58"
          },
          {
            question: "What happens when the poll officially closes?",
            answer: "Once the Presiding Officer declares the poll closed, no new person may enter the polling unit. Everyone already inside the polling unit at closing time must be allowed to vote.",
            section: "59"
          }
        ]
      },
      {
        group: "Counting, IReV & Collation",
        qa: [
          {
            question: "Must polling unit results be transmitted electronically to IReV?",
            answer: "Yes. After counting and announcing the result, the Presiding Officer must sign and stamp Form EC8A (countersigned by candidates/agents where available) and electronically transmit it to the IReV portal. If transmission fails due to communication failure, the signed and stamped Form EC8A remains the primary source of collation and declaration.",
            section: "60"
          },
          {
            question: "Can a candidate or polling agent demand a recount?",
            answer: "Yes, if present when counting finishes at the polling unit. However, the Presiding Officer is required to recount the votes only once.",
            section: "61"
          },
          {
            question: "How must disputed results be resolved at collation?",
            answer: "The collation or returning officer must verify the disputed figures using: (a) the original disputed result sheet, (b) accreditation data directly from the card reader/BVAS device, (c) transmitted accreditation data, and (d) transmitted polling unit votes/results.",
            section: "62"
          },
          {
            question: "What is the penalty for intentionally announcing a false result at collation?",
            answer: "A returning officer or collation officer who intentionally collates or announces a false result commits an offence punishable by imprisonment for not less than 10 years, with no option of fine.",
            section: "62"
          },
          {
            question: "What must happen to rejected ballot papers?",
            answer: "The Presiding Officer must endorse 'rejected' on the ballot, adding 'but objected to' if a candidate or agent objects. They must also prepare a statement of rejected ballots (count, reasons, serial numbers) and allow agents/candidates to copy it on request.",
            section: "64"
          },
          {
            question: "Must result forms be signed, stamped, and shared with agents and police?",
            answer: "Yes. Every result form completed at ward, LGA, state, and national levels must be stamped, signed, and countersigned, with copies given to police officers and polling agents where available. Willful failure without lawful reason carries a minimum 3-year prison term with no option of fine.",
            section: "71"
          }
        ]
      },
      {
        group: "Post-Declaration & Media Rules",
        qa: [
          {
            question: "When can INEC review an already declared result?",
            answer: "Within 7 days, INEC may review a declaration or return upon receiving a report from its officials where it is satisfied the declaration was made (a) under duress, or (b) knowingly and willfully contrary to the verification procedures in Section 62(4)–(8).",
            section: "65"
          },
          {
            question: "Is campaigning or political broadcasting allowed on election day?",
            answer: "No. Broadcasting, publishing, or circulating material promoting or opposing a party or candidate within 24 hours before or on polling day is an offence carrying fines of ₦3m–₦5m for corporate bodies or individuals (and up to 6 months imprisonment for individuals, or both).",
            section: "100"
          },
          {
            question: "What is the penalty for publishing a false result or delivering a fake certificate of return to news media?",
            answer: "Publishing an election result knowing it is false or at variance with the signed certificate of return carries 4 years imprisonment. Delivering a false certificate of return to any news media carries 3 years imprisonment.",
            section: "124"
          },
          {
            question: "What acts are banned within 300 metres of a polling unit on election day?",
            answer: "Canvassing for votes, shouting slogans, wearing/displaying party symbols or photos, loitering after voting, possessing offensive weapons, blaring sirens, or snatching/destroying election materials (snatching carries 2 years imprisonment).",
            section: "130"
          }
        ]
      }
    ]
  },

// ---------------------------------------------------------------------
  // VERIFY — Verification prompt templates (merged with editable input slots)
  // ---------------------------------------------------------------------
  prompts: [
    {
      id: "verification-check",
      title: "Verification Check",
      description: "Checks for credibility of a URL, claim, screenshot, or video. Paste into AI (attach images separately). Use for reference only. AI can make mistakes.",
      template: "Act as a verification advisor for journalists covering Nigeria's 2027 General Elections on deadline. Assess whether the provided material (URL, text, screenshot, image, or video) is credible. Do not write a news story, headlines, or replacement copy.\n\nMATERIAL TO CHECK:\n{{material}}\n\nINSTRUCTIONS:\n- Research thoroughly: check existing fact-checks (Dubawa, Africa Check, AFP Fact Check), official INEC channels (inecnigeria.org, @INECnigeria, IReV), the Electoral Act 2026, wire services, and credible Nigerian outlets. Do not guess or rely on memory.\n- Never verify unconfirmed election results, declare a winner, or treat a screenshot as authentic without matching the original source.\n- Separate your analysis into Text, Media, and Source.\n- Text: Assess the main claims or quotes (up to five). Watch for altered quotes and fabricated newspaper front pages.\n- Media: Check images and video—could they be AI-generated, manipulated, old Nigerian footage, or taken in another country? Note landmarks, number plates, clothing, weather, and spoken languages. Note earliest appearance and reverse-image clues.\n\nFollow this structure:\n\n## Overview & Risk Rating\n- **Material Checked:** [1–2 sentences detailing what was reviewed]\n- **Overall Status:** [🟢 Looks OK | 🟡 Some Concerns | 🔴 Red Flag | ⚪ Unverified]\n\n## Text\n- **What was checked:** [Key claim or quote]\n- **Verdict & Evidence:** [Status + 2–3 lines of factual backing, contradiction, or date/context check]\n- **Links:** [Working link or 'link unverified']\n\n## Media (Images / Video)\n- **What was checked:** [Embedded or uploaded visual asset, or 'No media provided']\n- **Verdict & Evidence:** [Status + 2–3 lines on visual forensics, earliest appearance, location clues, or AI signals]\n- **Links:** [Working link or 'link unverified']\n\n## Source\n- **Publisher / Account:** [Name of outlet or account]\n- **Verdict & Evidence:** [Status + 2–3 lines on reputation, history, or signs of impersonation/parody]\n\n## Final Word\n[One short paragraph with the overall view, risk of harm/incitement if published prematurely, and specific manual checks still required before publishing.]",
      fields: [
        {
          key: "material",
          label: "",
          type: "textarea",
          placeholder: "Paste link, text or claim"
        }
      ]
    },
    {
      id: "fact-check-story",
      title: "Fact-Check Story",
      description: "Drafts a fact-check article from a claim, link or screenshot. Paste into AI (attach images separately). Use for reference only. AI can make mistakes.",
      template: "Act as an experienced fact-checking journalist covering Nigeria's 2027 General Elections. Draft a concise, evidence-based fact-check article based on the provided material:\n\n{{material}}\n\nGUIDELINES:\n- **Prioritise Evidence:** Search reliable sources before writing—official INEC records (inecnigeria.org, @INECnigeria, IReV), the Electoral Act 2026, established fact-checkers (Dubawa, Africa Check, AFP Fact Check), wire services, and credible Nigerian newsrooms. Do not work from memory. Weigh evidence fairly on both sides.\n- **Strict Accuracy & Election Safety:** Never invent facts, quotes, statistics, or links. Never verify unconfirmed polling unit results or declare a winner. If evidence is lacking, rate the claim 'Unproven'—do not guess.\n- **Tone & Style:** Plain English, British spelling, objective, and clear. Lead with what is true. Keep language calm and non-inflammatory.\n\nOUTPUT FORMAT:\n\n## Headlines\nProvide 5 headline options that include 'Fact Check', balance impact with accuracy, and reflect your verdicts.\n\n## Summary\nA news-style summary of around 50 words including the overall finding.\n\n## Fact Check: Key Claims\nBreak down up to five main claims from the material, most important first, using this structure per claim:\n- **Claim [X]:** [Short, neutral summary of the claim]\n- **Evidence:** [2–3 paragraphs detailing what the evidence shows, citing sources, and noting any missing context, date issues, or altered quotes. Lead with what is true.]\n- **Verdict:** [Supported / Partly Supported / Misleading / Contradicted / Unproven] — [1 sentence of reasoning]\n\n## Sources Used\nList outlets, titles, and clean links to every source consulted.\n\n## Editor's Notes\nBrief notes for the journalist: what you could not access, what requires manual verification (e.g. reverse image searches, checking the original Form EC8A/IReV, contacting primary sources), and any red flags to double-check before publishing.",
      fields: [
        {
          key: "material",
          label: "",
          type: "textarea",
          placeholder: "Paste link, text or claim"
        }
      ]
    },
    {
      id: "meta-ai-topic-search",
      title: "Social Topic Search (Meta AI)",
      description: "Finds the highest-engagement public Instagram, Facebook, and Threads posts on an election topic. Designed specifically for Meta AI.",
      template: "Search for the highest-engagement public Instagram, Facebook and Threads posts from the last {{days}} days about {{topic}}.\nSearch posts in {{locationLanguages}}.\nList the top {{count}} posts, each starting with a subtitle: **Author**. Followed by:\n- Username (as a link to profile)\n- Platform and post type (video, image, carousel, reel, etc.)\n- Location (say 'not tagged' if missing)\n- Language\n- Likes and comment counts\n- URL of post\n- What it shows (two sentences in English: first what is visible, second what the caption claims)\n- Comment theme (one sentence on the main reaction/tone, noting if commenters are calling it old, fake, or from another location; say 'unavailable' if comments can't be read)\n\nFlag any posts that appear to be viral election rumours, unverified result sheets, or recycled/manipulated clips so I can verify them.",      fields: [
        {
          key: "topic",
          label: "Election Topic / Keyword",
          type: "text",
          placeholder: "Write here ..."
        },
        {
          key: "locationLanguages",
          label: "Location & Languages",
          type: "text",
          placeholder: "e.g. Nigeria, English, Pidgin, Hausa, Yoruba, Igbo",
          defaultValue: "Nigeria, in English, Nigerian Pidgin, Hausa, Yoruba, or Igbo"
        },
        {
          key: "days",
          label: "Past Days",
          type: "text",
          placeholder: "e.g. 2",
          defaultValue: "3"
        },
        {
          key: "count",
          label: "Number of Posts",
          type: "text",
          placeholder: "e.g. 10",
          defaultValue: "10"
        }
      ]
    }
  ],

  // ---------------------------------------------------------------------
  // TOOLS & LINKS — grouped third-party links
  // ---------------------------------------------------------------------
  links: {
    groups: [
      {
        group: "Official INEC",
        items: [
          { label: "IRev Portal", url: "https://inecelectionresults.ng/elections/types" },
          { label: "INEC Website", url: "https://www.inecnigeria.org/" }
        ]
      },
      {
        group: "Transcribe & Research",
        items: [
          { label: "Gemini Notebook", url: "https://notebook.google.com/", logo: "logos/logo-notebook.png", wide: true }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------
  // VERIFY LINKS — fact-check tools shown below the prompts in the Verify drawer
  // ---------------------------------------------------------------------
  verifyLinks: {
    groups: [
      {
        group: "TOOLS",
        items: [
          { label: "SynthID", url: "https://synthid.com/" },
          { label: "Meta Identify", url: "https://www.meta.com/actions/ai-content-check/" },
          { label: "Google Explorer", url: "https://toolbox.google.com/factcheck" },
          { label: "Ai Text Check", url: "https://phrasly.ai/ai-detector" }
        ]
      },
      {
        group: "Chrome Extensions",
        items: [
          { label: "WeVerify", url: "https://chromewebstore.google.com/detail/fake-news-debunker-invid/mhccpoafgdgbhnjfhkcmgknndkeenfhe" },
          { label: "MyAIFactChecker", url: "https://chromewebstore.google.com/detail/myaifactchecker/macdikofbhmmpeeibgakhmpogeldgkoa?utm_source=item-share-cb" }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------
  // EMERGENCY DEFAULTS — national numbers, checklist
  // ---------------------------------------------------------------------
  emergency: {
    nationalNumbers: [
      { label: "Nigeria", number: "112" },
      { label: "Lagos", number: "767" }
    ],
    inec: {
      numbers: [
        { label: "Toll-free", number: "4632" },
        { label: "Direct", number: "+234 908 444 4333" }
      ],
      social: [
        { label: "X", url: "https://x.com/inecnigeria", icon: "icons/icon-x-fill.svg" },
        { label: "Facebook", url: "https://www.facebook.com/inecnigeria", icon: "icons/icon-facebook-fill.svg" },
        { label: "Instagram", url: "https://www.instagram.com/inecnigeria", icon: "icons/icon-instagram-fill.svg" },
        { label: "YouTube", url: "https://www.youtube.com/@InecNigeriavideos", icon: "icons/icon-youtube-fill.svg" }
      ]
    },
    safetyChecklist: [
      "INEC accreditation tag & Press ID visible and accessible",
      "Power bank charged & airtime loaded",
      "Back up media",
      "Emergency contacts saved",
      "Neutral clothing (no party colours or logos)",
      "Live location shared with newsdesk + check-ins",
      "Exit route, safe space identified",
      "No filming inside booths, voters marking ballots, or Register without consent. Don't touch ballot boxes, papers & result sheets. See Pocket Law for more."
    ]
  },

  // ---------------------------------------------------------------------
  // GRAPHIC STUDIO — party colours and palettes (Quote, Race, Stat, Waffle)
  // ---------------------------------------------------------------------
  graphicStudio: {
    parties: [
      { code: "A",    name: "Accord",                          color: "#1E9E4A" },
      { code: "AA",   name: "Action Alliance",                 color: "#2E8B3E" },
      { code: "AAC",  name: "African Action Congress",         color: "#D62828" },
      { code: "ADC",  name: "African Democratic Congress",     color: "#1F4E9C" },
      { code: "ADP",  name: "Action Democratic Party",         color: "#1F5FBF" },
      { code: "APC",  name: "All Progressives Congress",       color: "#1A6BB5" },
      { code: "APGA", name: "All Progressives Grand Alliance", color: "#0B8A3C" },
      { code: "APM",  name: "Allied Peoples Movement",         color: "#2E9E4F" },
      { code: "APP",  name: "Action Peoples Party",            color: "#D9262C" },
      { code: "BP",   name: "Boot Party",                      color: "#222222" },
      { code: "DLA",  name: "Democratic Leadership Alliance",  color: "#1B6EC2" },
      { code: "LP",   name: "Labour Party",                    color: "#C8102E" },
      { code: "NDP",  name: "National Democratic Party",       color: "#FF8C00" },
      { code: "NRM",  name: "National Rescue Movement",        color: "#2A8C3F" },
      { code: "NNPP", name: "New Nigeria Peoples Party",       color: "#049603" },
      { code: "NDC",  name: "Nigeria Democratic Congress",     color: "#3E4095" },
      { code: "PDP",  name: "Peoples Democratic Party",        color: "#0B8F3A" },
      { code: "PRP",  name: "Peoples Redemption Party",        color: "#D62828" },
      { code: "SDP",  name: "Social Democratic Party",         color: "#1B5FAA" },
      { code: "YP",   name: "Youth Party",                     color: "#2E9E4F" },
      { code: "YPP",  name: "Young Progressives Party",        color: "#C8102E" },
      { code: "ZLP",  name: "Zenith Labour Party",             color: "#1F8A4C" }
    ],
    palettes: [
      { id: "urgent",   label: "Urgent", bg: "#991B1B", grad: "#5C0B0B", ink: "#FFFBF2", accent: "#FACC15", dark: true },
      { id: "midnight", label: "Night",  bg: "#102A56", grad: "#0A1931", ink: "#F8FAFC", accent: "#60A5FA", dark: true },
      { id: "mono",     label: "Mono",   bg: "#111214", grad: "#27272A", ink: "#F8FAFC", accent: "#F4F4F5", dark: true },
      { id: "cool",     label: "Cool",   bg: "#E0F2FE", grad: "#BAE6FD", ink: "#0C2A44", accent: "#0369A1", dark: false },
      { id: "delta",    label: "Eco",    bg: "#0B3D2E", grad: "#06241B", ink: "#FAF6EE", accent: "#E2AC55", dark: true },
      { id: "natural",  label: "Ruby",   bg: "#F7F5F0", grad: "#EAE5DB", ink: "#1C1C1C", accent: "#7F1D1D", dark: false, gradMix: 0.6 }
    ]
  }
};

// Expose globally so index.html tool scripts can read window.VK_DATA
window.VK_DATA = VK_DATA;
