# Adapter: Microsoft 365 (build-buy-partner)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Word, SharePoint, OneDrive) for cost inputs and vendor documents. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Excel, Word and PDF files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 2 and 3)

**Read the inputs.** Read the sizing and payback outputs from the files the PM names. Vendor quotes and partner terms come from Word, PDF or Excel files in the team library: read the price, the term, the exit clause and the data terms. Finance figures (loaded cost, capacity) come from the finance workbook the PM names. Name the file and date for each figure. A figure with no source is a placeholder and goes under Gaps.

**Three-year cost and scores in Excel (Steps 2 and 3).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

Layout: one row per route (build, buy, partner, do nothing), columns Year 1, Year 2, Year 3, Total, then the criterion scores.

| Item | Formula |
|---|---|
| Three-year total | `=SUM(C2:E2)` |
| Maintenance (default 20% of build effort a year, illustrative) | `=BuildCost*0.2` per year |
| Lowest paid route | `=MINIFS(F:F,F:F,">0")` |
| Cost score (4, 3, 2, 1; 5 if no spend) | `=IF(F2=0,5,IF(F2<=MinPaid,4,IF(F2<=1.3*MinPaid,3,IF(F2<=1.6*MinPaid,2,1))))` |
| Weighted score (six weights in one row, adding to 100%) | `=SUMPRODUCT(weights_row,scores_row)` |
| Judgement-call flag | `=IF(ABS(top1-top2)<0.3,"Judgement call","")` |

Routes screened out by the must-have test stay in a separate block and get no score. Do nothing is always scored.

## 3. If there is no connector or no access (paste or upload)

- Ask for the cost lines per route per year, the quotes, and the weights if the team changed them, as pasted text or an uploaded .xlsx.
- Missing costs become placeholders, listed as gaps.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `build-buy-partner-[decision]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
- **Shell available:** write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`: pipe tables become Word tables and `#` headings become heading styles. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save the script below as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so.
- **Neither:** give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator.

```python
import re, sys
from docx import Document
d, L, i = Document(), open(sys.argv[1], encoding="utf-8").read().splitlines(), 0
while i < len(L):
    s = L[i]; i += 1
    if s.startswith("#"): d.add_heading(s.lstrip("#").strip(), min(len(s) - len(s.lstrip("#")), 4))
    elif s.startswith("|"):
        rows = [s]
        while i < len(L) and L[i].startswith("|"): rows.append(L[i]); i += 1
        rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in rows if not set(r) <= set("|-: ")]
        t = d.add_table(rows=len(rows), cols=len(rows[0])); t.style = "Table Grid"
        for r, row in enumerate(rows):
            for c, v in enumerate(row[:len(rows[0])]): t.cell(r, c).text = v
    elif re.match(r"\s*[-*] ", s): d.add_paragraph(re.sub(r"^\s*[-*] ", "", s), style="List Bullet")
    elif s.strip(): d.add_paragraph(s)
d.save(sys.argv[2])
```
