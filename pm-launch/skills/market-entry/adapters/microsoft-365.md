# Adapter: Microsoft 365 (market-entry)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, Word, PowerPoint) for market data, pipeline and retention figures. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook, a Power BI dataset, or a SQL Server, Azure SQL or Fabric table, and read Word and PowerPoint files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 4 and 8b)

**Read the inputs (Setup, Steps 1 to 3).** Market data, win rate, churn and pipeline figures come from the Power BI report, warehouse table or workbook the PM names. Return aggregates, not account rows. The sizing forecast, the roadmap and the `build-buy-partner` (Planning plugin) output come from the files the PM names or from the conversation. Name the source and date of each figure. A figure that cannot be read is a labelled default, listed under Gaps.

**Scores and payback in Excel (Steps 2, 3, 4 and 8b).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Attractiveness (weights in a row, adding to 100%) | `=SUMPRODUCT(weights_row,scores_row)` |
| Ease of entry | `=AVERAGE(scores_row)` |
| Reads as (3.0 is illustrative) | `=IF(score>=3,"Attractive","Below the line")`, and `=IF(ease>=3,"Easy","Hard")` |
| Placement | `=IF(AND(attr>=3,ease>=3),"Go",IF(attr>=3,"Conditional go",IF(ease>=3,"Test cheaply or wait","No-go for now")))` |
| Spend before the scale gate | `=SUM(phase0_spend,phase1_spend)` |
| Run-rate gross margin per month | `=PaidAccountsM12*RevenuePerAccount*GrossMargin` |
| Months to pay back | `=IF(RunRateMargin<=0,"no payback",Spend/RunRateMargin)`, then `=IF(months>Window,"Above the window","Within")` |

Step 10 splits the attractive, hard-to-enter cell into Conditional go and Wait, so treat the placement cell as the Step 4 result only. Say in the output that the payback figure is optimistic, as Step 8b says.

## 3. If there is no connector or no access (paste or upload)

- Ask for the market figures, win rate, churn and the spend plan as pasted text or an uploaded .xlsx.
- Missing figures are labelled defaults, listed under Gaps.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) for the full output, and a PowerPoint outline (.pptx) if the PM needs slides, saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx or .pptx from the markdown, never overwrite an existing file (add the date, for example `market-entry-[market]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
- **Shell available:** write the markdown to a file. If `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.docx`: pipe tables become Word tables and `#` headings become heading styles. Otherwise, if python-docx is installed (`python3 -c "import docx"`), save the script below as `md2docx.py` and run `python3 md2docx.py <file>.md <file>.docx`. Bold markers and fenced blocks come out as plain text, so say so. For slides, if `command -v pandoc` finds it, run `pandoc <file>.md -o <file>.pptx`: level 2 headings become slides and bullet lists stay as bullets. Otherwise, if python-pptx is installed, build one slide per heading with the bullets as body text, and put tables in a table shape.
- **Neither:** give the markdown in chat. Tell the PM to paste it into a new Word document, apply heading styles, and turn each table with Insert, Table, Convert Text to Table using the pipe character as the separator. For slides: tell the PM to paste it into PowerPoint in Outline view, with one line per slide title and indented lines for the bullets, and to rebuild each table with Insert, Table.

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
