# Zscaler Statement of Work Generator

A simple static homepage that builds a draft **Statement of Work (SOW)** for Zscaler professional services engagements.

## Inputs

- **Number of users** — dropdown: 0–1K, 1K–5K, 5K–15K, 15K–25K, above 25K
- **Products** — multi-select: ZIA, ZPA, ZDX, Inline Web DLP, Endpoint DLP, Classification
- **Phase responsibility** (per product) — for each of Plan & Design, Implement, Optimize, Operate:
  - Zscaler PS / Partner columns: Responsible (100%), Consulted (35%), or Out of Scope (0%)
- **Hour estimates** — loaded from `data/sow-estimates.csv` (edit this file to change hours by user range and product)
- Optional customer and project names

## Output

Structured SOW including executive summary, per-product scope, phases, hourly effort (from CSV × phase weights × responsibility), and signature block. Copy, print, or download as plain text.

### Updating estimates

Edit `data/sow-estimates.csv`. Rows are user ranges; columns are products (ZIA, ZPA, ZDX, etc.). Values are **baseline hours per product** for that user tier. The app splits hours across Plan & Design (25%), Implement (45%), Optimize (20%), and Operate (10%), then applies Responsible / Consulted / Out of Scope per party.

Reload the page after saving the CSV (use a local web server so the file can be fetched).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
cd ~/Projects/zscaler-sow-generator
python3 -m http.server 8080
```

Then visit http://localhost:8080

## Note

Git init requires Xcode Command Line Tools on this machine. Install with `xcode-select --install` if you want version control in this folder.
