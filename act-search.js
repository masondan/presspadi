// Search for the Electoral Act 2026. Load after electoral-act.js.
// Usage: VKActSearch(query, window.VK_ACT_SECTIONS) -> [{entry, match, note}]
(function (root) {
  // Everyday words mapped to the provisions they should surface.
  // Editors can add terms here. Add a test in act-search.test.js for each one.
  const ALIASES = [
    { terms: ['bvas', 'bimodal', 'card reader', 'accreditation machine'], ids: ['47', '62'], note: 'The Act says "Bimodal Voter Accreditation System".' },
    { terms: ['irev', 'result viewing portal', 'upload results', 'electronic transmission'], ids: ['60', '62'] },
    { terms: ['ec8a', 'result sheet'], ids: ['60', '71', '73'] },
    { terms: ['over voting', 'overvoting'], ids: ['51'] },
    { terms: ['vote buying', 'vote selling', 'cash for votes', 'bribery'], ids: ['22', '125', '131'] },
    { terms: ['pvc buying', 'voter card', 'voters card'], ids: ['22', '121'] },
    { terms: ['campaign silence', 'blackout', 'election eve'], ids: ['98', '100'] },
    { terms: ['hate speech'], ids: ['96', '101'], note: 'The Act does not use the term "hate speech". These are related provisions.' },
    { terms: ['fake news', 'misinformation', 'false results', 'fake results'], ids: ['124', '127'], note: 'Related offences only.' },
    { terms: ['journalist', 'journalists', 'reporter', 'press', 'media'], ids: ['58', '99', '100', '124'], note: 'The Act does not set out journalists\u2019 access rights. See also the INEC media guidelines.' },
    { terms: ['photo', 'photograph', 'filming', 'camera', 'selfie'], ids: ['126', '130'], note: 'The Act has no general rule on filming. See the INEC media guidelines.' },
    { terms: ['violence', 'thugs', 'ballot box snatching', 'ballot snatching'], ids: ['97', '129', '130', '132'] },
    { terms: ['postpone', 'postponement', 'cancelled election'], ids: ['24', '47', '51'] },
    { terms: ['court challenge', 'tribunal', 'election petition'], ids: ['134', '138', '143', 'S1-4'] },
    { terms: ['disability', 'disabled voter', 'blind voter'], ids: ['54'] },
    { terms: ['spending limit', 'campaign finance', 'campaign funds'], ids: ['91', '92', '93'] },
    { terms: ['underage', 'under age'], ids: ['12', '57'] },
    { terms: ['inec'], ids: ['1', '2'], note: 'The Act usually calls INEC "the Commission".' },
    { terms: ['by election', 'bye election'], ids: ['28', '107'], note: 'The Act also spells it "bye-election".' }
  ];
  const STOP = new Set(['a', 'an', 'and', 'are', 'at', 'be', 'by', 'can', 'do', 'for', 'how', 'in', 'is', 'of', 'on', 'or', 'the', 'to', 'what', 'when', 'who', 'with']);

  // Applied to BOTH the query and the Act text. Never changes what is displayed.
  function normalise(value) {
    return String(value)
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[\u2018\u2019']/g, '')        // voter's = voters
      .replace(/(\d),(?=\d{3})/g, '$1')       // 500,000 = 500000
      .replace(/\u20a6\s*/g, '')              // naira sign
      .replace(/\bn(?=\d)/g, '')              // N500000 (as some pages are typed)
      .replace(/[^a-z0-9]+/g, ' ')            // line breaks, hyphens, punctuation
      .trim();
  }

  const cache = new WeakMap();
  function index(entry) {
    let x = cache.get(entry);
    if (!x) {
      const title = ' ' + normalise(entry.title) + ' ';
      const all = ' ' + normalise([entry.label, entry.title, entry.text].join(' ')) + ' ';
      cache.set(entry, (x = { title, all }));
    }
    return x;
  }

  // "47", "s47", "s. 47(3)", "section 47", "para 12", "paragraph 12", "TF 003", "EC.1"
  function directId(raw) {
    const q = raw.trim().toLowerCase();
    let m = q.match(/^(?:s|sec|section)?\.?\s*(\d{1,3})\s*(?:\([a-z0-9]+\)\s*)*$/);
    if (m) return String(Number(m[1]));
    m = q.match(/^(?:para|paragraph)\.?\s*(\d{1,2})$/);
    if (m) return 'S1-' + Number(m[1]);
    m = q.match(/^(?:form\s*)?tf\s*0*([1-8])$/);
    if (m) return 'S1-TF00' + m[1];
    m = q.match(/^(?:form\s*)?ec\.?\s*([1-3])\s*(a?)$/);
    if (m) return 'S3-EC' + m[1] + m[2].toUpperCase();
    return null;
  }

  function search(query, entries) {
    const results = [];
    const seen = new Set();
    const add = (entry, match, note) => {
      if (entry && !seen.has(entry.section)) { seen.add(entry.section); results.push({ entry, match, note }); }
    };
    const byId = id => entries.find(e => e.section === id);

    const id = directId(String(query));
    if (id) { add(byId(id), 'number'); return results; }

    const q = normalise(query);
    if (q.length < 2) return results;
    const phrase = ' ' + q;                    // must start at a word boundary

    entries.filter(e => index(e).title.includes(phrase)).forEach(e => add(e, 'title'));
    ALIASES.filter(a => a.terms.some(t => (' ' + q + ' ').includes(' ' + t + ' ')))
      .forEach(a => a.ids.forEach(i => add(byId(i), 'related', a.note)));
    entries.filter(e => index(e).all.includes(phrase)).forEach(e => add(e, 'phrase'));

    const words = q.split(' ').filter(w => !STOP.has(w))
      .map(w => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)); // agents -> agent
    if (words.length > 1) {
      entries.filter(e => words.every(w => index(e).all.includes(' ' + w))).forEach(e => add(e, 'all words'));
    }
    return results;
  }

  search.normalise = normalise;
  search.ALIASES = ALIASES;
  root.VKActSearch = search;
})(typeof window !== 'undefined' ? window : globalThis);
