# CIN & LLPIN Checker

Independent FileSure application exercise by Prashanth S. Paste identifiers one per line. Use Check identifiers or Ctrl/Cmd + Enter. Filter by format validity and export all rows in the selected filter, including later pages.

## Run locally

From the repository root run `python -m http.server 8000 --directory dist` and open http://localhost:8000. Run `node --test checker.test.mjs` with Node 20 or later. No dependencies or build step. Publish the contents of dist to any static host supporting JavaScript modules.

## Implementation

- dist/checker.mjs handles normalization, field checks, batch processing and CSV quoting. It accepts ASCII lowercase and preserves leading zeroes. Duplicate lines stay separate. The CSV prefixes formula-like entries with an apostrophe.
- dist/app.mjs uses textContent for pasted data, draws 25 results per page and clears stale results after edits. Only the visible line numbers are drawn. Processing and CSV generation use memory proportional to the batch size.
- dist/index.html, style.css and hero.svg provide the responsive layout, native guide dialog and original document illustration. Colour pairs each CIN segment with a labelled example. Original line numbers make corrections easier after filtering.
- checker.test.mjs covers valid and malformed identifiers, year boundaries, long input, CSV and a 50,000-line batch.

## What valid means

Structural check only. There is no live MCA request. A CIN has a listing letter, five industry digits, a two-letter state code, a four-digit incorporation year, a three-letter type and six registration digits. We use a plausibility window of 1850 through the current year and a local dictionary including legacy and alternate state spellings. It is not an exhaustive MCA code register. Unknown codes need manual review. Numeric codes are not checked against allocations. An LLPIN has three letters, a hyphen and four digits. It cannot give a state or year by itself.

## References

- [FIU India FINGate reporting manual, CIN validation table](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70)
- [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html)
- [MCA Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html)

## Regression example

An early suffix check looked only at the final four characters when the complete suffix failed. AAA-12345 still failed the total length test but omitted the specific four-digit error. The suffix test caught this. The parser now checks everything following the first hyphen.

[Open the checker](https://cin-checker-prashanth.colorfulcoin32.chatgpt.site)
