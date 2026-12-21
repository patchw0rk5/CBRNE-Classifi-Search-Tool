# CBRNE Regulatory List Lookup

Static search site: type a chemical, material, biological agent or explosive (name, synonym or CAS number) and see which control lists it appears on, and under which classification.

## Lists

| List | Authority | Status |
|---|---|---|
| Explosive precursors, GEWCA 2021 | SPF | Complete (15 chemicals) |
| Annual List of Explosive Materials (Federal Register) | US ATF | Complete (2025 list; 2026 unchanged) |
| BATA First to Fifth Schedules | HSA / MOH | Complete except Fourth Schedule, which is non-exhaustive by law |
| CWC Schedules 1-3 | Singapore Customs (NA-CWC) / OPCW | Complete at group level |
| EPMA Hazardous Substances (HS licence list) | NEA | Complete: NEA Table 1 updated 31 Dec 2025 |
| Misuse of Drugs Act First, Third, Fourth Schedules | CNB | Partial: some Class A entries named only by chemical description missing |
| Poisons Act Poisons List | HSA | Not loaded |

"Not listed" means not found in this copy of the list, not that the item is unregulated. Always confirm with the official source.

## Hosting (GitHub Pages)

Settings → Pages → Source: "Deploy from a branch" → Branch `main`, folder `/ (root)` → Save. The site appears at `https://patchw0rk5.github.io/CBRNE-Classifi-Search-Tool/` after a minute or two.

It also works offline: open `index.html` in a browser.

## Updating a list

All data lives in `data.js`, one block per list. Each line is one entry:

```
Name [synonym; synonym] {CAS; CAS} // note
```

A line starting with `## ` sets the classification for the lines below it. After editing, update that list's `checked` date and `LIBRARY_UPDATED` at the top of the file (it shows on the page as "Library last updated") and run `node test.js` to check nothing broke.

## Automatic source checks

`.github/workflows/check-sources.yml` runs every Monday morning (Singapore time) and on demand from the Actions tab ("Check official sources" → "Run workflow"). It saves a plain-text snapshot of each official source in `sources/`. When a snapshot changes, it opens a pull request labelled `source-update`. The "Files changed" tab shows exactly which lines of the official text changed; update `data.js` to match on that branch, then merge.

It covers SPF, ATF, CWC and NEA. SSO, HSA and CNB block GitHub's servers, so BATA, the Misuse of Drugs Act and the Poisons Act are covered by a weekly Claude scheduled task that searches for amendments and notifies the owner.

If a source can't be reached, the run fails and GitHub emails you. The old snapshot is kept, so a failed fetch never shows up as a change.

One-time setup: Settings → Actions → General → Workflow permissions → tick "Allow GitHub Actions to create and approve pull requests". The first run records a baseline of every source; merge that PR as is.

## Files

- `index.html`: page and rendering
- `search.js`: parser and search (shared with the test)
- `data.js`: the list library
- `test.js`: self-check, run with `node test.js`
- `scripts/check-sources.mjs`: weekly source checker (`--self-test` to test it)
- `sources/`: snapshots of the official sources, written by the checker
