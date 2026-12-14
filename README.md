# CBRNE Regulatory List Lookup

Static search site: type a chemical, material, biological agent or explosive (name, synonym or CAS number) and see which control lists it appears on, and under which classification.

## Lists

| List | Authority | Status |
|---|---|---|
| Explosive precursors, GEWCA 2021 | SPF | Complete (15 chemicals) |
| Annual List of Explosive Materials (Federal Register) | US ATF | Complete (2025 list; 2026 unchanged) |
| BATA First to Fifth Schedules | HSA / MOH | Complete except Fourth Schedule, which is non-exhaustive by law |
| CWC Schedules 1-3 | Singapore Customs (NA-CWC) / OPCW | Complete at group level |
| EPMA Hazardous Substances | NEA | Partial: built from Table 1 (Oct 2014) plus Annex I (Jul 2026) |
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

A line starting with `## ` sets the classification for the lines below it. After editing, update that list's `checked` date and run `node test.js` to check nothing broke.

## Files

- `index.html`: page and rendering
- `search.js`: parser and search (shared with the test)
- `data.js`: the list library
- `test.js`: self-check, run with `node test.js`
