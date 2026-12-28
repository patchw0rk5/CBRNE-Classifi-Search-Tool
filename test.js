// Self-check: node test.js
const assert = require('assert');
global.window = {};
require('./data.js');
const { parse, search } = require('./search.js');
const lists = parse(window.LISTS);
const hit = (q, id, cls) => {
  const r = search(lists, q).find(x => x.list.id === id);
  assert.ok(r.hits.length, `${q} should be found in ${id}`);
  if (cls) assert.ok(r.hits[0].entry.cls.includes(cls), `${q} in ${id}: expected ${cls}, got ${r.hits[0].entry.cls}`);
};
const miss = (q, id) => assert.strictEqual(search(lists, q).find(x => x.list.id === id).hits.length, 0, `${q} should not be in ${id}`);

hit('ammonium nitrate', 'spf-ep');
hit('ammonium nitrate', 'atf');
hit('6484-52-2', 'spf-ep');
miss('6484-52', 'spf-ep');               // partial CAS must not match
hit('sarin', 'cwc', 'Schedule 1A');
hit('107-44-8', 'cwc', 'Schedule 1A');
hit('thiodiglycol', 'cwc', 'Schedule 2B');
hit('phosgene', 'cwc', 'Schedule 3A');
hit('phosgene', 'nea-hs');
hit('anthrax', 'bata', 'First Schedule Part II');
hit('ebola', 'bata', 'Second Schedule');
hit('ricin', 'cwc', 'Schedule 1A');
hit('botulinum', 'bata');
hit('TATP', 'atf');
hit('nitroglycerin', 'atf');
hit('heroin', 'mda', 'Class A');
hit('isotonitazepyne', 'mda', 'Class A');
hit('N-desethyl etonitazene', 'mda', 'Class A');
hit('codeine', 'mda', 'Class B');
hit('acetone', 'mda', 'Part 2');
hit('sulphuric acid', 'mda');            // sulph/sulf normalised
hit('sulfur dichloride', 'cwc');
miss('water', 'cwc');
hit('arsine', 'nea-hs');                 // member of a grouped NEA entry
hit('sodium azide', 'nea-hs');
hit('chlorpyrifos', 'nea-hs');
hit('PFOA', 'nea-hs');
hit('ammonia', 'nea-hs');
assert.ok(lists.find(l => l.id === 'nea-hs').entries.length > 350, 'full NEA Table 1 loaded');
assert.match(window.LIBRARY_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
assert.strictEqual(lists.find(l => l.id === 'poisons').entries.length, 0);
for (const l of lists) for (const e of l.entries) assert.ok(e.cls && e.name, `bad entry in ${l.id}: ${JSON.stringify(e)}`);
console.log('ok', lists.map(l => `${l.id}:${l.entries.length}`).join(' '));
