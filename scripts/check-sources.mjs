// Weekly check of the official sources behind data.js.
// Saves a plain-text snapshot of each source to sources/<id>.txt. When a snapshot
// changes, the workflow opens a pull request so the change can be reviewed and
// data.js updated. Run locally: node scripts/check-sources.mjs   Self-test: --self-test
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const FR_API = 'https://www.federalregister.gov/api/v1/documents.json?per_page=5&order=newest&fields[]=title&fields[]=publication_date&fields[]=html_url&fields[]=document_number&conditions[term]=%22Annual%20List%20of%20Explosive%20Materials%22';

// One entry per list in data.js. Pages that link to PDFs keep the PDF links in the snapshot,
// so a new edition (new file name) shows up as a change.
export const SOURCES = {
  'spf-ep': ['https://www.police.gov.sg/business-e-services/apply-for-explosive-precursor-licence'],
  'atf': [{ federalRegister: true }],
  // HSA's own list PDF, linked from its Approval to Possess page.
  'bata': [{ url: 'https://www.hsa.gov.sg/biological-agents-and-toxins/infohub/approval---permit/approval-to-possess/', followPdf: /list of biological agents/i }],
  'cwc': ['https://opcw.org/chemical-weapons-convention/annexes/annex-chemicals/schedule-1',
          'https://opcw.org/chemical-weapons-convention/annexes/annex-chemicals/schedule-2',
          'https://opcw.org/chemical-weapons-convention/annexes/annex-chemicals/schedule-3'],
  // NEA keeps the list itself in PDFs linked from this page: follow the Table 1 and Annex I links.
  'nea-hs': [{ url: 'https://www.nea.gov.sg/our-services/pollution-control/chemical-safety/hazardous-substances', followPdf: /table 1|table-1|annex i\b|annex-i|controlled hazardous substances|list of (hazardous|controlled)/i }],
  // SSO (sso.agc.gov.sg) blocks GitHub's servers, so the MDA and Poisons Act legislation is checked
  // by a weekly Claude scheduled task instead. CNB's precursor page still covers the MDA Third Schedule here.
  'mda': ['https://www.cnb.gov.sg/singapore-drug-situation/precursor-control/scheduled-substances/'],
};

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

// Main text plus PDF links. Drops scripts, styles, nav chrome and anything that looks like a timestamp or token.
export function htmlToText(html) {
  // Use <main> only when it holds the page's real content; some sites (SSO, NEA) keep it elsewhere.
  const main = (html.match(/<main[\s\S]*?<\/main>/i) || [''])[0];
  const whole = (html.match(/<body[\s\S]*<\/body>/i) || [html])[0];
  const body = main.replace(/<[^>]+>/g, '').trim().length > 2000 ? main : whole;
  const pdfs = [...new Set([...html.matchAll(/href="([^"]+\.pdf[^"]*)"/gi)].map(m => m[1].replace(/&amp;/g, '&')))].sort();
  const text = body
    .replace(/<(script|style|noscript|svg|nav|header|footer|form)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<(br|\/p|\/div|\/li|\/tr|\/h\d|\/td)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#?\w+);/g, (m, e) => ENT[e] ?? (e[0] === '#' ? String.fromCodePoint(+e.slice(1).replace(/^x/, '0x')) : m))
    .split('\n').map(l => l.replace(/\s+/g, ' ').trim())
    .filter(l => l && !/^(last updated|page last|printed on|generated on)/i.test(l))
    .join('\n');
  return text + (pdfs.length ? '\n\n[PDF links]\n' + pdfs.join('\n') : '');
}

async function get(url, tries = 3) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (CBRNE-list-check; GitHub Actions)' }, redirect: 'follow' });
  if (res.status === 429 && tries > 1) {  // rate limited: wait and retry
    await new Promise(r => setTimeout(r, 60000));
    return get(url, tries - 1);
  }
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

let browser;
// Some sites (SSO, NEA) build their content with scripts, so plain fetch gets an empty shell.
async function rendered(url) {
  if (!browser) browser = await (await import('playwright')).chromium.launch();
  const page = await browser.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
    return await page.content();
  } finally { await page.close(); }
}

async function pdfText(url) {
  const f = join(tmpdir(), 'src.pdf');
  await writeFile(f, Buffer.from(await (await get(url)).arrayBuffer()));
  return execFileSync('pdftotext', ['-layout', f, '-'], { encoding: 'utf8' });
}

async function snapshot(src) {
  if (src.url) {  // page whose linked PDFs hold the list
    const html = await rendered(src.url);
    // Match on link text too: NEA's file names are random ids.
    const links = [...new Set([...html.matchAll(/<a\b[^>]*href="([^"]+\.pdf[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)]
      .filter(m => src.followPdf.test(m[1] + ' ' + m[2].replace(/<[^>]+>/g, ' ')))
      .map(m => new URL(m[1].replace(/&amp;/g, '&'), src.url).href))].sort();
    if (!links.length) {
      const all = [...html.matchAll(/href="([^"]*)"[^>]*>([^<]*)/gi)].filter(m => /pdf|table|annex|list/i.test(m[1] + m[2])).map(m => `${m[2].trim()} <${m[1]}>`);
      throw new Error(`no matching PDF links on ${src.url}. Candidate links: ${all.slice(0, 40).join(' ; ') || 'none'}`);
    }
    const pdfs = [];
    for (const h of links) pdfs.push(`----- ${h} -----\n${await pdfText(h)}`);
    return htmlToText(html) + '\n\n' + pdfs.join('\n\n');
  }
  if (src.federalRegister) {
    const { results = [] } = await (await get(FR_API)).json();
    const doc = results.find(r => /Annual List of Explosive Materials/i.test(r.title));
    if (!doc) throw new Error('No Annual List of Explosive Materials found in the Federal Register API');
    // Text from govinfo.gov: federalregister.gov rate-limits shared GitHub runners.
    const gi = `https://www.govinfo.gov/content/pkg/FR-${doc.publication_date}/html/${doc.document_number}.htm`;
    return `${doc.title}\nPublished ${doc.publication_date}\n${doc.html_url}\n${gi}\n\n${htmlToText(await (await get(gi)).text())}`;
  }
  if (/\.pdf($|\?)/i.test(src)) return pdfText(src);
  const text = htmlToText(await (await get(src)).text());
  // Thin result: retry in a real browser.
  return text.replace(/\s/g, '').length > 1500 ? text : htmlToText(await rendered(src));
}

async function main() {
  await mkdir('sources', { recursive: true });
  const changed = [], failed = [];
  const only = (process.env.ONLY || '').split(',').map(x => x.trim()).filter(Boolean);
  for (const [id, urls] of Object.entries(SOURCES)) {
    if (only.length && !only.includes(id)) continue;
    const parts = [];
    try {
      for (const u of urls) {
        const label = u.federalRegister ? 'Federal Register API' : u.url || u, t = await snapshot(u);
        // A block page or an empty shell must never be saved as if it were the list.
        if (/request blocked|403 error|access denied|attention required/i.test(t.slice(0, 800)) || t.replace(/\s/g, '').length < 500)
          throw new Error(`${label} returned a blocked or empty page: ${t.replace(/\n/g, ' | ').slice(0, 200)}`);
        parts.push(`===== ${label} =====\n${t}`);
      }
    } catch (e) { failed.push(`${id}: ${e.message}`); continue; }  // keep the old snapshot; a failed fetch is not a change
    const file = `sources/${id}.txt`, next = parts.join('\n\n') + '\n';
    const prev = await readFile(file, 'utf8').catch(() => null);
    console.log(`${id}: ${next.length} chars`);
      // A near-empty snapshot means the page loaded without its content (blocked, or built by script): treat as a failure.
    if (next.replace(/=====.*=====|\s/g, '').length < 500 * urls.length) { failed.push(`${id}: page returned almost no text. Got: ${next.replace(/\n/g, ' | ').slice(0, 400)}`); continue; }
    if (prev !== next) { await writeFile(file, next); changed.push(id); }
  }
  const report = [
    changed.length ? `Changed sources: ${changed.join(', ')}` : 'No source changes.',
    ...(failed.length ? ['', 'Could not check:', ...failed.map(f => `- ${f}`)] : []),
    '', 'Next: open "Files changed" to see exactly what changed in the official text, then update the matching',
    'entries in data.js on this branch (or ask Claude to). Merge once data.js matches. The first run only',
    'records a baseline of every source, so that PR can be merged as is.',
  ].join('\n');
  await browser?.close();
  console.log(report);
  await writeFile('sources/.report.md', report + '\n');
  if (process.env.GITHUB_OUTPUT) await writeFile(process.env.GITHUB_OUTPUT, `changed=${changed.join(',')}\nfailed=${failed.length}\n`, { flag: 'a' });
}

if (process.argv.includes('--self-test')) {
  const assert = (await import('node:assert')).default;
  const t = htmlToText('<html><body><nav>Menu</nav><main><h1>List</h1><p>Ammonium&nbsp;nitrate &amp; more</p><script>x=1</script>' +
    '<p>Last updated 3 Mar 2026</p><a href="/files/list_06Feb2026.pdf">PDF</a></main></body></html>');
  assert.ok(t.includes('Ammonium nitrate & more'), t);
  assert.ok(!t.includes('Menu') && !t.includes('x=1') && !/last updated/i.test(t), t);
  const t2 = htmlToText('<body><main>tiny</main><div id="legis">' + 'Schedule text '.repeat(200) + '</div></body>');
  assert.ok(t2.includes('Schedule text'), 'falls back to body when <main> is thin');
  assert.ok(t.includes('[PDF links]\n/files/list_06Feb2026.pdf'), t);
  assert.deepStrictEqual(Object.keys(SOURCES).sort(), ['atf', 'bata', 'cwc', 'mda', 'nea-hs', 'spf-ep']);
  assert.ok(!JSON.stringify(SOURCES).includes('sso.agc.gov.sg/Act'), 'SSO blocks GitHub runners; checked by the Claude task instead');
  console.log('self-test ok');
} else {
  await main();
}
