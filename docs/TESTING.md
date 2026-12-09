# Validation record

Verified locally on 9 December 2026 using Node.js 24.18.1 and a real browser. This record describes local checks; it does not claim that GitHub Actions or GitHub Pages have run.

## Automated tests

`npm test`: **20 passed, 0 failed**.

Coverage includes net area/openings, required packages and waste, zero coverage, work-item material and labor costs, true sales margin, configurable tax, zero totals, rounding of the fictional example, negative/nonfinite/oversized numbers, null/empty/boolean rejection, malformed imports, unsafe work-item IDs, removal of unknown fields, JSON round-trip, PDF byte structure/cross-reference offsets, escaping, Spanish characters and pagination with 200 work items.

`npm run build`: successful static output. `node --check src/app.js`: successful.

## Browser checks

- Fictional sample renders a total of €3,596.73.
- Changing expenses from 180 to 100 updates total to €3,475.73.
- Duplicating and changing margin to zero updates the estimate to €2,780.58; the comparison shows a €695.15 difference with the appropriate A/B ordering.
- Entering margin 100 disables PDF and shows an error; restoring a valid margin recovers the form.
- Area 6 × 4 − 2 produces 22 m²; adding it creates a work item with quantity 22.
- Language selection changes labels and currency formatting to English.
- New project with an empty optional client reference accepts work items.
- PDF and JSON buttons trigger actual browser downloads.
- Reload retains the selected project's edited name and values.
- Desktop and 390 × 844 mobile layouts were visually inspected. Mobile document width does not exceed the viewport.

Screenshots in `docs/screenshots/` show actual browser output with fictional data. Further UI checks, if performed after this record, are listed in the delivery report.

Additional browser checks passed: importing the example JSON produces €3,596.73; an unrelated JSON file is rejected; adding/removing a work item updates its count; deleting a disposable project asks for confirmation and removes it; 25 m² at 2 m²/package and 10% waste produces 14 packages; an excessive computed amount blocks PDF and a corrected input recovers it; HTML entered as a project name remains plain text and creates no image element. No browser console errors were observed during these checks.

The publicly deployed Site was opened in the browser and displayed the expected sample total. This verifies Sites hosting, not GitHub Pages.

## PDF validation

The sample PDF was generated, parsed with Poppler `pdfinfo`, rendered with `pdftoppm` and visually reviewed. The writer emits selectable text, A4 pages and per-page numbering. Unsupported non-Latin scripts are explicitly outside current font support. Large-PDF pagination is tested automatically; every page of the 200-item stress fixture has not been visually inspected.

## Limits

The browser checks are manual agent-driven checks, not a committed automated end-to-end suite. Safari, Firefox, assistive-technology testing and jurisdiction-specific tax validation have not been performed. No real construction/customer data was used.
