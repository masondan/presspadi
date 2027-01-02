// PressPadi — Editable Content Store
// Keep ALL editable reference content here: Law Q&As, Prompt templates,
// Third-party tool links, and Emergency defaults.

const VK_DATA = {

// ---------------------------------------------------------------------
  // MEDIA GUIDELINES — INEC Online Media Accreditation Guidelines (s. 8–9)
  // ---------------------------------------------------------------------
  mediaGuidelines: {
    title: "Media Accreditation Guidelines",
    sourceLabel: "INEC Accreditation Portal",
    sourceUrl: "https://imap.inecnigeria.org/guide",
    sections: [
      {
        id: "collation-access",
        title: "Access to Collation Centres",
        ref: "Section 7",
        sourceUrl: "https://imap.inecnigeria.org/guide",
        items: [
          { code: "7(a)", text: "While all accredited journalists may access polling units, collation centre access is restricted for space and safety reasons to one accredited representative from selected radio stations and newspaper organisations." },
          { code: "7(b)", text: "Two accredited representatives from selected TV stations (reporter and cameraman)." }
        ],
        note: "National Collation Centre (Abuja) access is by special arrangement (INEC contacts selected organisations directly)."
      },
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
  // POCKET LAW - Electoral Act 2026 quick reference
  // ---------------------------------------------------------------------
  law: {
    disclaimer: "For reference only. All penalties apply on conviction - always check the linked section of the Act.",
    pdfUrl: "./docs/ElectoralAct2026.pdf",
    sections: [
      {
        group: "At the Polling Unit",
        qa: [
          {
            question: "Can a voter be accredited without PVC and BVAS verification?",
            answer: "No. Voters must present a Permanent Voters Card (PVC) at the polling unit where they are registered and be accredited using BVAS (or another INEC-prescribed device).",
            section: "47"
          },
          {
            question: "What happens if BVAS fails to function at a polling unit?",
            answer: "If BVAS (or another prescribed device) fails to function and no fresh device is deployed, the poll must be cancelled and another scheduled within 24 hours - if INEC is satisfied it will substantially affect the constituency result.",
            section: "47"
          },
          {
            question: "What happens if votes cast exceed accredited voters (over-voting)?",
            answer: "The Presiding Officer must cancel the unit’s result. No return can be made until a fresh poll is held, unless INEC is satisfied the cancelled unit will not substantially affect the final result.",
            section: "51"
          },
          {
            question: "Can a party agent assist a visually impaired or incapacitated voter?",
            answer: "No. A voter with a visual impairment or other physical disability may choose someone to assist them after informing the Presiding Officer, but party agents, candidates and party officials are barred from the voting compartment.",
            section: "54"
          },
          {
            question: "Can someone suspected of impersonation or being underage still vote?",
            answer: "Yes, unless they admit impersonation. If a polling agent, official or security agent informs the Presiding Officer before the voter leaves that they reasonably suspect the voter is under 18 or impersonating - and gives an undertaking on a prescribed form to substantiate the charge in court - the Presiding Officer may order police arrest. The voter is still allowed to vote (marked “protested against for impersonation”) unless they admit they are not who they claimed to be, in which case they are barred from voting and handed to police or security.",
            section: "57"
          },
          {
            question: "Who is allowed inside a polling unit, and can journalists be removed?",
            answer: "The Presiding Officer controls who enters, allowing candidates, polling agents, poll clerks, accredited observers and others lawfully entitled. The Act does not name journalists (see INEC’s media guidelines). Anyone who is disorderly or disobeys a lawful order may be removed and barred that day without permission, though entitled voters cannot be stopped from voting.",
            section: "58"
          },
          {
            question: "What happens when the poll officially closes?",
            answer: "At the prescribed closing time, the Presiding Officer declares the poll closed. No one else may enter; only those already inside the polling unit may vote.",
            section: "59"
          },
          {
            question: "Can voting be postponed or suspended?",
            answer: "Yes. INEC may postpone before voting for a cogent and verifiable reason (likely serious breach of the peace, disaster or emergency), and must suspend voting if substantially disrupted or threats to officials or materials make continuing impossible. No return is made until affected areas vote, unless INEC is satisfied their votes will not affect the result.",
            section: "24"
          },
          {
            question: "What can the Armed Forces be deployed to do at elections?",
            answer: "INEC may only request deployment of the Nigerian Armed Forces to secure the distribution and delivery of election materials and protect election officials.",
            section: "27"
          },
          {
            question: "What is the penalty for vote buying or selling?",
            answer: "At least ₦5m, at least 2 years in prison, or both - plus a ban of at least 10 years from standing for election. Section 22 also covers unlawful possession or sale of voters’ cards. (Sections 125 and 131 cover bribery and undue influence with different penalties.)",
            section: "22"
          }
        ]
      },
      {
        group: "Counting, IReV & Collation",
        qa: [
          {
            question: "Must polling unit results be transmitted electronically to IReV?",
            answer: "Yes. After signing and stamping Form EC8A (and/or having candidates or agents countersign where available), the Presiding Officer must electronically transmit it to IReV. If “communication failure” makes transmission impossible, the signed Form EC8A remains the primary source for collation and declaration.",
            section: "60"
          },
          {
            question: "Can a candidate or polling agent demand a recount?",
            answer: "Yes, if present when counting finishes at the polling unit - but the votes may be recounted only once.",
            section: "61"
          },
          {
            question: "How must disputed results be resolved at collation?",
            answer: "The collation or returning officer must check: (a) the original disputed collated result for each polling unit, (b) accreditation data directly from the “Smart Card Reader or other technological device” (such as BVAS), and (c)-(d) accreditation data and votes/results transmitted directly from each polling unit - re-collating if the disputed result is wrong.",
            section: "62"
          },
          {
            question: "What is the penalty for intentionally announcing a false result at collation?",
            answer: "At least 10 years in prison, with no option of fine (applies to returning and collation officers who intentionally collate or announce a false result).",
            section: "62"
          },
          {
            question: "What must happen to rejected ballot papers?",
            answer: "They are marked “rejected” (plus “but objected to” if a candidate or agent objects at the time) and excluded unless the returning officer overrules. The Presiding Officer must record the count, reasons and serial numbers in a statement, which candidates or agents may copy on request.",
            section: "64"
          },
          {
            question: "Must result forms be signed, stamped, and shared with agents and police?",
            answer: "Yes - at ward, LGA, state and national levels, with copies to police and polling agents where available. Failing to stamp and sign an announced result sheet without lawful reason carries at least 3 years in prison, with no fine option.",
            section: "71"
          },
          {
            question: "What if sensitive materials were not recorded before voting?",
            answer: "The poll at that unit is invalid if quantities, serial numbers and other details of result sheets, ballot papers and other sensitive materials were not first recorded on INEC’s prescribed forms. Intentional breach by a Presiding Officer is an offence.",
            section: "73"
          }
        ]
      },
      {
        group: "After Declaration",
        qa: [
          {
            question: "What does a candidate need to be elected President?",
            answer: "Section 66 points to the Constitution (s. 134; s. 133 if uncontested): the most votes nationally (a majority with two candidates) AND at least 25% in at least two-thirds of the 36 states and FCT - 25 of the 37 units. The Supreme Court ruled in 2023 that 25% in the FCT itself is not a separate requirement. If no one meets both tests, there is a run-off.",
            section: "66"
          },
          {
            question: "What does a candidate need to be elected Governor?",
            answer: "Section 66 points to the Constitution (s. 179): with two or more candidates, the highest number of votes cast AND at least 25% of all votes cast in each of at least two-thirds of all local government areas in the state. If no one meets both tests, there is a run-off. (A sole candidate needs a majority of YES over NO votes, plus that 25% spread.)",
            section: "66"
          },
          {
            question: "What happens if the top candidates tie?",
            answer: "No candidate is returned. INEC must hold a fresh election between the tied candidates on a date it appoints.",
            section: "67"
          },
          {
            question: "Who can declare a winner?",
            answer: "Only the returning officer (for President, the INEC Chairman at the National Collation Centre). Lower-level officers only announce vote counts - they cannot declare a winner.",
            section: "25"
          },
          {
            question: "When can INEC review an already declared result?",
            answer: "Within 7 days, on a report from its officials, if satisfied a declaration and return may have been made (a) under duress, or (b) knowingly and wilfully contrary to the collation procedures in s. 62(4)-(8). Note: part (b) has been challenged in the Federal High Court - check the latest ruling.",
            section: "65"
          },
          {
            question: "Can I get certified copies of results?",
            answer: "Yes. Any person or political party may pay INEC for a certified true copy - printed or electronic - of any result in its National Electronic Register of Election Results, down to polling unit level.",
            section: "62"
          },
          {
            question: "Can I get certified copies of a candidate’s nomination forms and affidavits?",
            answer: "Yes. Any person may apply to INEC for a copy of a candidate’s nomination form, affidavit or other submitted documents. On payment of the prescribed fee, INEC must issue a certified true copy within 14 days.",
            section: "29"
          },
          {
            question: "What can candidates spend?",
            answer: "Per candidate: President ₦10bn; Governor ₦3bn; Senate ₦500m; House of Reps ₦250m; State Assembly ₦100m. Donations to a candidate are capped at ₦500m per donor. Party limits are set separately by INEC (s. 93).",
            section: "92"
          }
        ]
      },
      {
        group: "Reporting & Legal Risk",
        qa: [
          {
            question: "Is campaigning or political advertising allowed just before and on election day?",
            answer: "No. Under s. 98, public campaigning ends 24 hours before polling day (check INEC’s timetable for exact times). Broadcasting, publishing, advertising or circulating material promoting or opposing a party or candidate during those 24 hours, or on polling day, is an offence.",
            section: "100"
          },
          {
            question: "Is campaigning based on religion, tribe or region illegal?",
            answer: "Yes. Campaigning or broadcasting based on religious, tribal or sectional reasons to promote or oppose a party or candidate is an offence - for individuals, associations and political parties. (Section 96 also bars political campaigns and rallies at places of worship, police stations and public offices.)",
            section: "101"
          },
          {
            question: "Must public media give parties equal airtime and coverage?",
            answer: "Yes. State apparatus, including media, may not be used to advantage or disadvantage any party or candidate. Public electronic media must allot equal prime-time airtime at similar hours each day (subject to appropriate fees), and public print media equal coverage and visibility. Breaching the airtime rules is an offence.",
            section: "99"
          },
          {
            question: "What are the risks in publishing results or certificates?",
            answer: "Announcing or publishing a result you know is false, or that differs from the signed certificate of return, carries 4 years in prison. Anyone who knowingly delivers a false certificate of return to news media faces 3 years.",
            section: "124"
          },
          {
            question: "Can false claims about a candidate be an offence?",
            answer: "Yes, before or during an election: publishing a false withdrawal (knowing or reckless), or a false claim about a candidate’s personal character or conduct - aimed at prejudicing their chance or promoting another - without reasonable grounds to believe it true is an offence.",
            section: "127"
          },
          {
            question: "Can I ask voters who they voted for?",
            answer: "Not in a polling unit (defined in s. 155 as the place, enclosure, booth, shade or house where voting takes place). You may not interfere, try to learn there how someone will vote or voted, or later share information obtained there. Penalty: up to ₦100,000 or 3 months, or both.",
            section: "126"
          },
          {
            question: "What acts are banned at and near polling units on election day?",
            answer: "In a unit or within 300m: canvassing, discouraging voters, slogans, weapons, intimidating dress, party notices/symbols/photos/cards, party-branded vehicles, sirens, loitering without lawful excuse after voting (or being refused), and snatching or destroying materials. Near a unit or collation centre: public meetings during voting hours, unauthorised megaphones/PA gear, and party badges, banners, posters or flags.",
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
      description: "Checks for credibility of a URL, claim, screenshot, or video. Paste into AI (attach images separately). AI can make mistakes.",
      template: "Act as a verification advisor for journalists covering Nigeria's 2027 General Elections on deadline. Assess whether the provided material (URL, text, screenshot, image, or video) is credible. Do not write a news story, headlines, or replacement copy.\n\nMATERIAL TO CHECK:\n{{material}}\n\nINSTRUCTIONS:\n- Research thoroughly: check existing fact-checks (Dubawa, Africa Check, AFP Fact Check), official INEC channels (inecnigeria.org, @INECnigeria, IReV), the Electoral Act 2026, wire services, and credible Nigerian outlets. Do not guess or rely on memory.\n- Never verify unconfirmed election results, declare a winner, or treat a screenshot as authentic without matching the original source.\n- If a FOCUS ONLY ON block is provided above, concentrate your verification exclusively on that specific claim, quote, or media detail (ignore unrelated claims unless needed for context).\n- Separate your analysis into Text, Media, and Source.\n- Text: Assess the main claims or quotes (up to five, or solely the item in FOCUS ONLY ON if provided). Watch for altered quotes and fabricated newspaper front pages.\n- Media: Check images and video—could they be AI-generated, manipulated, old Nigerian footage, or taken in another country? Note landmarks, number plates, clothing, weather, and spoken languages. Note earliest appearance and reverse-image clues.\n\nFollow this structure:\n\n## Overview & Risk Rating\n- **Material Checked:** [1–2 sentences detailing what was reviewed]\n- **Overall Status:** [🟢 Looks OK | 🟡 Some Concerns | 🔴 Red Flag | ⚪ Unverified]\n\n## Text\n- **What was checked:** [Key claim or quote]\n- **Verdict & Evidence:** [Status + 2–3 lines of factual backing, contradiction, or date/context check]\n- **Links:** [Working link or 'link unverified']\n\n## Media (Images / Video)\n- **What was checked:** [Embedded or uploaded visual asset, or 'No media provided']\n- **Verdict & Evidence:** [Status + 2–3 lines on visual forensics, earliest appearance, location clues, or AI signals]\n- **Links:** [Working link or 'link unverified']\n\n## Source\n- **Publisher / Account:** [Name of outlet or account]\n- **Verdict & Evidence:** [Status + 2–3 lines on reputation, history, or signs of impersonation/parody]\n\n## Final Word\n[One short paragraph with the overall view, risk of harm/incitement if published prematurely, and specific manual checks still required before publishing.]",
      fields: [
        {
          key: "material",
          label: "",
          type: "textarea",
          placeholder: "Paste link, text or claim"
        },
        {
          key: "focus",
          label: "Focus on one detail (optional)",
          type: "text",
          optional: true,
          placeholder: "eg specific claim, photo/video location, quote"
        }
      ]
    },
    {
      id: "fact-check-story",
      title: "Fact-Check Story",
      description: "Drafts a fact-check article from a claim, link or screenshot. Paste into AI (attach images separately). AI can make mistakes.",
      template: "Act as an experienced fact-checking journalist covering Nigeria's 2027 General Elections. Draft a concise, evidence-based fact-check article based on the provided material:\n\n{{material}}\n\nGUIDELINES:\n- **Prioritise Evidence:** Search reliable sources before writing—official INEC records (inecnigeria.org, @INECnigeria, IReV), the Electoral Act 2026, established fact-checkers (Dubawa, Africa Check, AFP Fact Check), wire services, and credible Nigerian newsrooms. Do not work from memory. Weigh evidence fairly on both sides.\n- **Focus Rule:** If a FOCUS ONLY ON block is provided above, draft the fact-check solely around that specific claim, quote, or media detail. Ignore other claims in the material unless needed for brief context.\n- **Strict Accuracy & Election Safety:** Never invent facts, quotes, statistics, or links. Never verify unconfirmed polling unit results or declare a winner. If evidence is lacking, rate the claim 'Unproven'—do not guess.\n- **Tone & Style:** Plain English, British spelling, objective, and clear. Lead with what is true. Keep language calm and non-inflammatory.\n\nOUTPUT FORMAT:\n\n## Headlines\nProvide 5 headline options that include 'Fact Check', balance impact with accuracy, and reflect your verdicts.\n\n## Summary\nA news-style summary of around 50 words including the overall finding.\n\n## Fact Check: Key Claims\nBreak down up to five main claims from the material (or focus solely on the item in FOCUS ONLY ON if provided), most important first, using this structure per claim:\n- **Claim [X]:** [Short, neutral summary of the claim]\n- **Evidence:** [2–3 paragraphs detailing what the evidence shows, citing sources, and noting any missing context, date issues, or altered quotes. Lead with what is true.]\n- **Verdict:** [Supported / Partly Supported / Misleading / Contradicted / Unproven] — [1 sentence of reasoning]\n\n## Sources Used\nList outlets, titles, and clean links to every source consulted.\n\n## Editor's Notes\nBrief notes for the journalist: what you could not access, what requires manual verification (e.g. reverse image searches, checking the original Form EC8A/IReV, contacting primary sources), and any red flags to double-check before publishing.",
      fields: [
        {
          key: "material",
          label: "",
          type: "textarea",
          placeholder: "Paste link, text or claim"
        },
        {
          key: "focus",
          label: "Focus on one detail (optional)",
          type: "text",
          optional: true,
          placeholder: "eg specific claim, photo/video location, quote"
        }
      ]
    },
    {
      id: "meta-ai-topic-search",
      title: "Social Topic Search (Meta AI)",
      description: "Finds public Instagram, Facebook and Threads posts — trending posts or smaller accounts gaining attention. Paste into Meta AI.",
      template: "Search for the highest-engagement public Instagram, Facebook and Threads posts from the last {{days}} days about the following topic or keywords: \"{{topic}}\". Treat these as keywords, not an exact phrase.\n{{scope}}\nList the top {{count}} posts, each starting with a subtitle: **Author**. Followed by:\n- Username (as a link to profile)\n- Platform and post type (video, image, carousel, reel, etc.)\n- Location (say 'not tagged' if missing)\n- Language (caption language, and main comment language if different)\n- Likes and comment counts\n- URL of post\nIf any URL in the initial search comes back stripped or incomplete, you must run a separate individual search for that specific author/post before answering, and take the full URL only from that second search. Do not reuse a URL from earlier in the conversation, and do not claim the URLs came back intact unless they did in this run. If a URL is still stripped after the individual re-search, say so explicitly for that post instead of filling it in\n- What it shows (two sentences in English: first what is visible, second what the caption claims)\n- Comment theme (one sentence on the main reaction/tone, noting if commenters are calling it old, fake, or from another location; say 'unavailable' if comments can't be read)\n\nFlag any posts that appear to be viral election rumours, unverified result sheets, or recycled/manipulated clips so I can verify them.",
      templateEmerging: "Search for public Instagram, Facebook and Threads posts from the last {{days}} days about the following topic or keywords: \"{{topic}}\". Treat these as keywords, not an exact phrase.\n{{scope}}\nPrioritise smaller accounts that are punching above their weight — engagement that is high for the size of the account, with local people commenting. Include local politicians and community figures where their posts are generating local discussion. Deprioritise national media, 【entity-INEC¦canonical_name=INEC】 headquarters, party headquarters and large influencers.\nList the top {{count}} posts, best local engagement first, one post per story or clip. If the same clip appears multiple times, list the earliest or most locally-engaged version and note other URLs under 'Also seen at'. Each post starting with a subtitle: **Author**. Followed by:\n- Username (as a link to profile)\n- Platform and post type (video, image, carousel, reel, etc.)\n- Location (say 'not tagged' if missing)\n- Language (caption language, and main comment language if different; quote a short phrase from the caption if it is in Nigerian Pidgin)\n- Likes and comment counts\n- URL of post\nIf any URL in the initial search comes back stripped or incomplete, you must run a separate individual search for that specific author/post before answering, and take the full URL only from that second search. Do not reuse a URL from earlier in the conversation, and do not claim the URLs came back intact unless they did in this run. If a URL is still stripped after the individual re-search, say so explicitly for that post instead of filling it in\n- What it shows (two sentences in English: first what is visible, second what the caption claims)\n- Comment theme (one sentence on the main reaction/tone, noting if commenters are calling it old, fake, or from another location; say 'unavailable' if comments can't be read)\n- Why surfaced (one sentence: why this is punching above its weight locally)\n\nFlag any posts that appear to be viral election rumours, unverified result sheets, or recycled/manipulated clips so I can verify them.",
      defaultMode: "trending",
      modes: [
        { id: "trending", label: "Trending", helper: "Larger accounts / higher engagement", days: "5" },
        { id: "emerging", label: "Emerging", helper: "Smaller accounts grabbing attention", days: "2" }
      ],
      fields: [
        {
          key: "topic",
          label: "Topic or Keyword",
          type: "text",
          placeholder: "eg election + issue, name, party",
          required: true,
          errorText: "Please enter a topic or keyword."
        },
        {
          key: "location",
          label: "Location (Optional)",
          type: "text",
          placeholder: "eg Nigeria, Lagos, UK - blank for any"
        },
        {
          key: "languages",
          label: "Languages (Optional)",
          type: "text",
          placeholder: "Add language(s) - blank for any"
        },
        {
          key: "days",
          label: "Past Days",
          type: "text",
          placeholder: "e.g. 5",
          defaultValue: "5"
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
        group: "CHROME EXTENSIONS",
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
      "Mobile media backed up",
      "Emergency contacts saved",
      "Neutral clothing (no party colours or logos)",
      "Live location shared with newsdesk and check-in times agreed",
      "Exit route, nearby safe space identified",
      "Reminder: No filming inside booths, voters marking ballots, or Register without consent. Don't touch ballot boxes, papers & result sheets. See Pocket Law for more."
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
  },

  // ---------------------------------------------------------------------
  // QUICK START — video guide drawer (native HTML5 <video>, MP4 files in videos/)
  // Thumbnails are precached in sw.js (THUMB_FILES). Videos are streamed, never cached.
  // ---------------------------------------------------------------------
  quickStartGroups: [
    {
      label: "Graphic Studio",
      videos: [
        { id: "gs-quotes", title: "Quotes", desc: "Create and share quick quotes or smart news alerts with 'breaking' flag and timestamp", thumb: "thumbs/thumb-graphic-studio-quote.webp", video: "videos/vid-graphic-studio-quote.mp4" },
        { id: "gs-race", title: "Race Chart", desc: "Display the progress of candidates or parties with flexible bars, images and targets", thumb: "thumbs/thumb-graphic-studio-race.webp", video: "videos/vid-graphic-studio-race.mp4" },
        { id: "gs-stat-waffle", title: "Stat & Waffle", desc: "Make an impact with one big number or visualise percentages with a waffle chart", thumb: "thumbs/thumb-graphic-studio-stat.webp", video: "videos/vid-graphic-studio-stat.mp4" }
      ]
    },
    {
      label: "Verify",
      videos: [
        { id: "verify-prompts", title: "AI prompts", desc: "Check the authenticity of stories, create fact-checks and search social media", thumb: "thumbs/thumb-verify-prompts.webp", video: "videos/vid-verify-prompts.mp4" },
        { id: "verify-tools", title: "AI Tools", desc: "Online tools and extensions to help check if an image or video is AI-generated", thumb: "thumbs/thumb-verify-tools.webp", video: "videos/vid-verify-tools.mp4" }
      ]
    },
    {
      label: "More tools",
      videos: [
        { id: "pocket-law", title: "Pocket Law", desc: "A quick reference tool for the Electoral Act 2026, plus INEC Media Guidelines", thumb: "thumbs/thumb-pocket-law.webp", video: "videos/vid-pocket-law.mp4" },
        { id: "voting-check", title: "Voting Check", desc: "Spot check the election form maths for turnout, over-voting and margin of lead", thumb: "thumbs/thumb-voting-check.webp", video: "videos/vid-voting-check.mp4" },
        { id: "notepad-contacts", title: "Notepad & Contacts", desc: "Quick and easy notepad plus quick contacts and field safety checklist", thumb: "thumbs/thumb-notebook-contacts.webp", video: "videos/vid-notepad-contacts.mp4" }
      ]
    }
  ]
};

// Expose globally so index.html tool scripts can read window.VK_DATA
window.VK_DATA = VK_DATA;
