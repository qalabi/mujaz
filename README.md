# موجز — Muwjaz

A finished monthly report from a month of spreadsheet figures. A school, a clinic or a small company uploads its own sheet (xlsx or csv) and gets a one-page report it can send on: income, spending, net and margin, the largest spending categories with their share, the comparison with the previous month, the months charted from its own file, and a plain-language summary.

- Arabic and English, RTL and LTR, remembered per visitor.
- Everything runs in the browser. No file is uploaded, no account, no server, no analytics.
- Nothing is estimated: rows that could not be read or classified are named in the report, total rows are ignored so nothing is counted twice, and a single-month file says there is no comparison instead of inventing one.

## Files

- `index.html` — the page.
- `app.css` — layout, the report sheet and the print rules.
- `app.js` — page wiring, both languages, the report rendering, CSV export.
- `core.js` — the analysis engine: CSV reading, column detection, amount and date parsing, income/expense classification, monthly totals, categories, comparisons. No DOM, so it runs under Node for tests.
- `xlsx.full.min.js` — SheetJS, reused from مدقق (invoice-check) for reading xlsx in the browser.
- `samples/` — the two example files. Both are invented data and are labelled as examples everywhere they appear.
- `make-samples.py` — rebuilds the example files.
- `test-core.js` — `node test-core.js` checks the engine against the examples and the amount/date parsers.

## What it deliberately does not do

No tax, no audited statements, no judgement about the institution, no invented figures, no payment, no account, no data leaving the device.
