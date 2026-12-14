// Parses LISTS from data.js and searches them. Works in the browser and in Node (for test.js).
(function (root) {
  const norm = s => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/sulph/g, 'sulf').replace(/alumin(i)?um/g, 'aluminum').replace(/[^a-z0-9]+/g, ' ').trim();
  const compact = s => norm(s).replace(/ /g, '');
  const CAS_RE = /^\d{2,7}-\d{2}-\d$/;

  function parse(lists) {
    for (const l of lists) {
      let cls = '', code = '';
      l.entries = [];
      for (const raw of l.data.split('\n')) {
        const line = raw.trim();
        if (!line) continue;
        if (line.startsWith('##')) { [cls, code] = line.slice(2).split(' | ').map(x => x.trim()); code = code || cls; continue; }
        let rest = line, note = '';
        const ni = rest.indexOf(' // ');
        if (ni >= 0) { note = rest.slice(ni + 4).trim(); rest = rest.slice(0, ni); }
        const cas = []; rest = rest.replace(/\{([^}]*)\}/, (_, c) => { cas.push(...c.split(';').map(x => x.trim()).filter(Boolean)); return ''; });
        const syn = []; rest = rest.replace(/\[([^\]]*)\]/, (_, c) => { syn.push(...c.split(';').map(x => x.trim()).filter(Boolean)); return ''; });
        const name = rest.trim();
        const hay = norm([name, ...syn].join(' '));
        l.entries.push({ cls, code, name, syn, cas, note, hay, hayc: hay.replace(/ /g, ''), namec: compact(name) });
      }
    }
    return lists;
  }

  // Returns [{list, hits:[{entry, score}]}] for every list, empty hits = not found.
  function search(lists, query) {
    const q = query.trim();
    if (!q) return [];
    const isCas = CAS_RE.test(q);
    const qn = norm(q), qc = qn.replace(/ /g, ''), toks = qn.split(' ').filter(Boolean);
    return lists.map(list => {
      const hits = [];
      for (const e of list.entries) {
        let score = 0;
        if (isCas) score = e.cas.includes(q) ? 100 : 0;
        else if (e.namec === qc || e.syn.some(s => compact(s) === qc)) score = 100;
        else if (e.namec.startsWith(qc)) score = 60;
        else if (toks.every(t => e.hay.includes(t))) score = 40;
        else if (qc.length >= 4 && e.hayc.includes(qc)) score = 30;
        if (score) hits.push({ entry: e, score });
      }
      hits.sort((a, b) => b.score - a.score || a.entry.name.length - b.entry.name.length);
      return { list, hits };
    });
  }

  const api = { parse, search, norm };
  if (typeof module !== 'undefined') module.exports = api; else root.Lookup = api;
})(this);
