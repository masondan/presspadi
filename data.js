// VoteKit NG — Editable Content Store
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
    disclaimer: "Quick reference only — verify against the official Electoral Act 2026 PDF before publishing.",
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
  // PROMPTS — AI prompt templates (merged with editable input slots)
  // ---------------------------------------------------------------------
  prompts: [
    {
      id: "fact-check-builder",
      title: "The Fact-Check Builder",
      description: "Builds a structured fact-check request around a specific claim.",
      template: "Act as a rigorous fact-checking assistant for a Nigerian political journalist. Analyze the following claim made by {{candidateName}}: \"{{claim}}\". Break your response into: (1) a plain summary of the claim, (2) what verifiable evidence would prove or disprove it, (3) the strongest counter-evidence or context I should check, and (4) a neutral, publishable one-paragraph summary of your findings. Do not state a claim is true or false without citing the type of primary source needed.",
      fields: [
        { key: "candidateName", label: "Candidate Name", placeholder: "e.g. Candidate A" },
        { key: "claim", label: "Claim / Topic", placeholder: "e.g. claimed to have built 500 schools in 4 years" }
      ]
    },
    {
      id: "verification-checklist",
      title: "The Verification Checklist",
      description: "Generates a step-by-step verification checklist for a claim or piece of media.",
      template: "I am verifying the following for Nigerian election coverage: \"{{claim}}\". Generate a step-by-step verification checklist a journalist with no technical background can follow, including: reverse image/video checks, cross-referencing official INEC data, checking primary documents, and identifying red flags of misinformation. Keep each step to one short actionable sentence.",
      fields: [
        { key: "claim", label: "Claim / Topic", placeholder: "e.g. viral video allegedly showing ballot box snatching" }
      ]
    },
    {
      id: "promise-vs-record",
      title: "Promise vs. Record Tracker",
      description: "Compares a candidate's past promise against their actual record.",
      template: "Compare the following campaign promise made by {{candidateName}} in the past: \"{{claim}}\" against their actual public record while in office or in their stated role. Present this as a short, neutral, two-column style comparison in plain text: 'The Promise' vs 'The Record', followed by a one-line editorial-safe verdict on the gap between them (if any), clearly flagged as requiring independent source verification.",
      fields: [
        { key: "candidateName", label: "Candidate Name", placeholder: "e.g. Candidate B" },
        { key: "claim", label: "Original Promise", placeholder: "e.g. promised to fix the Lagos-Ibadan expressway in 1 year" }
      ]
    },
    {
      id: "pidgin-rewriter",
      title: "Pidgin & Broadcast Rewriter",
      description: "Bonus: rewrites a finding into Nigerian Pidgin and clean broadcast style.",
      template: "Rewrite the following finding in two versions: (1) clear Nigerian Pidgin English suitable for a radio vox-pop audience, and (2) formal, concise broadcast-English suitable for a TV news voiceover. Keep both versions factually identical and under 60 words each. Finding: \"{{claim}}\"",
      fields: [
        { key: "claim", label: "Finding / Summary", placeholder: "e.g. INEC confirmed results from 3 LGAs were re-collated after a dispute" }
      ]
    }
  ],

  // ---------------------------------------------------------------------
  // TOOLS & LINKS — grouped third-party links
  // ---------------------------------------------------------------------
  links: {
    tip: "Tip: Record interviews with your phone's built-in Voice Recorder app, then upload the audio file to NotebookLM for a free transcript.",
    groups: [
      {
        group: "Official INEC",
        items: [
          { label: "IReV Portal", url: "https://inecelectionresults.ng/", tag: null },
          { label: "INEC Website", url: "https://www.inecnigeria.org/", tag: null }
        ]
      },
      {
        group: "Fact-Check & Verify",
        items: [
          { label: "Google Fact Check Explorer", url: "https://toolbox.google.com/factcheck", tag: null },
          { label: "InVID/WeVerify", url: "https://chromewebstore.google.com/detail/fake-news-debunker-invid/mhccpoafgdgbhnjfhkcmgknndkeenfhe", tag: "Desktop Chrome" },
          { label: "Dubawa", url: "https://dubawa.org/", tag: null },
          { label: "MyAIFactChecker", url: "https://www.myaifactchecker.org/", tag: null }
        ]
      },
      {
        group: "Transcription & Research",
        items: [
          { label: "Google NotebookLM", url: "https://notebooklm.google.com/", tag: "Free audio upload & PDF Q&A" },
          { label: "Google Pinpoint", url: "https://journaliststudio.google.com/pinpoint/", tag: "Desktop/Heavy files" },
          { label: "oTranscribe", url: "https://otranscribe.com/", tag: null },
          { label: "Google Alerts", url: "https://www.google.com/alerts", tag: null }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------
  // EMERGENCY DEFAULTS — national numbers, field dispatch chips, checklist
  // ---------------------------------------------------------------------
  emergency: {
    nationalNumbers: [
      { label: "Nigeria Emergency", number: "112" },
      { label: "Lagos Emergency", number: "767" },
      { label: "NUJ National Secretariat", number: "+2348032577444" }
    ],
    safetyChecklist: [
      "Live Location shared with newsdesk",
      "Battery Strategy: power bank charged & ready",
      "Press ID visible and accessible",
      "Back Up Media: footage/notes duplicated off-device",
      "Neutral Safe Space identified near the polling unit",
      "Ballot Secrecy respected at all times — no filming inside the booth"
    ]
  },

  // ---------------------------------------------------------------------
  // FIELD DISPATCH — status chip options
  // ---------------------------------------------------------------------
  dispatch: {
    statusChips: [
      "All Calm",
      "Late Arrival",
      "BVAS Issue",
      "Long Queue",
      "Vote Buying",
      "Violence/Tension",
      "Counting Started",
      "Results Posted"
    ]
  }
};

// Expose globally so index.html tool scripts can read window.VK_DATA
window.VK_DATA = VK_DATA;
