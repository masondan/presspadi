// Run: node act-search.test.js   (keep beside electoral-act.js and act-search.js)
global.window = globalThis;
require('./electoral-act.js');
require('./act-search.js');
const E = window.VK_ACT_SECTIONS, search = window.VKActSearch;
let failed = 0;
const check = (ok, message) => { if (!ok) { failed++; console.log('FAIL', message); } };
const ids = q => search(q, E).map(r => r.entry.section);

check(E.length === window.VK_ACT_META.totalEntries, 'entry count');
check(new Set(E.map(e => e.section)).size === E.length, 'duplicate ids');
for (let n = 1; n <= 156; n++) check(ids(String(n))[0] === String(n), 'section ' + n);
for (let n = 1; n <= 55; n++) check(ids('paragraph ' + n)[0] === 'S1-' + n, 'paragraph ' + n);
E.forEach(e => {
  check(e.title && e.label && e.part && e.text.trim(), 'empty field in ' + e.section);
  check(ids(e.title).includes(e.section), 'title not findable: ' + e.section);
});
// Every run of six words in every entry must find that entry, line breaks included.
E.forEach(e => {
  const w = e.text.split(/\s+/);
  for (let i = 0; i + 6 <= w.length; i += 6) {
    const q = w.slice(i, i + 6).join(' ');
    if (search.normalise(q).split(' ').length < 3) continue;
    check(ids(q).includes(e.section), e.section + ' phrase: ' + q);
  }
});
search.ALIASES.forEach(a => a.terms.forEach(t => {
  const found = ids(t);
  a.ids.forEach(i => check(found.includes(i), '"' + t + '" should find ' + i));
}));
const expect = {
  'BVAS': '47', 'accredited observers': '58', 'Commission': '79', 'within': '106',
  'over-voting': '51', '₦10,000,000,000': '92', '10000000000': '92', 'N500,000': '16',
  'voters card': '16', 's. 47(3)': '47', 'TF 003': 'S1-TF003', 'EC.1': 'S3-EC1',
  'oath of neutrality': 'S2', 'security for costs': 'S1-2', 'transitional': 'TP',
  're-run': '112', 'bye election': '28', 'can agents demand a recount': '61'
};
for (const [q, id] of Object.entries(expect)) check(ids(q).includes(id), '"' + q + '" should find ' + id);
check(ids('zzzz').length === 0, 'nonsense query returns nothing');
console.log(failed ? failed + ' failed' : 'All search tests passed');
process.exit(failed ? 1 : 0);
