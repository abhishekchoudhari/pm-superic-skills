# Adapter: Microsoft 365 (opportunity-sizing)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, Word) for your own customer and transaction data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read a Power BI dataset, run a read-only query on SQL Server, Azure SQL or a Fabric warehouse, or read an Excel workbook. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md source ladder and Steps 1 to 7)

**Read your own data (source ladder rung 1).** Ask which counts the chain needs: customers or accounts, transactions per year, funnel steps, current pipeline. Read only those. With a warehouse, return counts, not rows: for T-SQL use `COUNT(DISTINCT account_id)` so each customer is counted once, and `GROUP BY` the segment. With a Power BI dataset, read the measure the PM names and say its filter and period. Label each figure with its rung. Public statistics, analyst reports and partner data (rungs 2 to 5) come from files the PM uploads from SharePoint or OneDrive or from pasted text.

**Compute in Excel (Steps 1 to 6).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Step | Formula |
|---|---|
| 1 Score | `=Reach*Value*IF(Conf="High",1,IF(Conf="Medium",0.7,0.4))` |
| 1 Round to one significant figure | `=ROUND(Score,-INT(LOG10(Score)))` (score above zero) |
| 1 Band, score in millions | `=IF(S<0.1,"under 0.1M",IF(S<1,"0.1M to 1M",IF(S<10,"1M to 10M","over 10M")))` |
| 1 Rank on the unrounded score | `=RANK.EQ(S2,S$2:S$30)` |
| 2 Addressable value | `=Population*ShareSegment*ShareProblem*ShareAbleToPay*ValuePerUnit` |
| 2 Serviceable, obtainable | `=Addressable*ShareReach`, `=Serviceable*ShareWin` |
| 3 Inside-out | `=Users*Adoption*UnitsPerYear*ValuePerUnit` |
| 4 Reconcile | `=MAX(A,B)/MIN(A,B)`, and `=IF(ratio<=2,"Within 2x","Flag")` |
| 5 Two proxy shares, and the gap | `=Total*ShareA`, `=Total*ShareB`, `=IF(MAX(a,b)/MIN(a,b)>2,"Flag: shares differ by more than 2x","OK")` |
| 6 Flex an input by its rung width (10%, 25% or 50%, illustrative) | `=Input*(1-Width)` and `=Input*(1+Width)`; swing `=High-Low`; rank the swings |

Remove duplicates across segments before totalling (Remove Duplicates, or `=UNIQUE(range)`). For a net figure, flex the gross and hold the loss rate: `=Gross*(1-LossRate)`.

## 3. If there is no connector or no access (paste or upload)

- Ask for the figures as pasted text or an uploaded .xlsx or .csv, with the source and date of each.
- Any figure without a source goes in as rung 6 (team estimate), and the confidence is Low.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `opportunity-sizing-[topic]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
