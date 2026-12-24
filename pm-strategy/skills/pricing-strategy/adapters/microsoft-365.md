# Adapter: Microsoft 365 (pricing-strategy)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Forms, Power BI, SQL Server, Azure SQL, Fabric, SharePoint, Word) for billing, usage and survey data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook or Forms response sheet, read a Power BI dataset, or run a read-only query on SQL Server, Azure SQL or a Fabric warehouse. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1, 4, 6 and 8; references/price-survey.md)

**Read the data (Setup, Steps 4 and 6).** Current prices, conversion by price, usage and billing come from the Power BI report, warehouse table or workbook the PM names. Return aggregates (counts, rates, revenue per period), not customer rows. Competitor and alternative prices come from an Excel table or from pasted text, with the source and date of each (a price from search needs its page and access date). Price survey answers come from the Forms response sheet in Excel. Report the number of respondents. Name each source in the output.

**Floor, ceiling and price map in Excel (Steps 1 and 4).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

Ceiling per month `=ShareOfV*V/M` (30% is illustrative; M is the months a customer pays in a year, 12 for a year-round need). Floor `=CostToServe/(1-TargetMargin)`. Check `=IF(Ceiling<Floor,"Offer does not work at this cost","OK")`. Competitor band `=MIN(range)`, `=AVERAGE(range)`, `=MAX(range)`. Premium flag `=IF(Price>1.3*MAX(range),"More than 30% above every alternative","")`.

**Price survey curves (Step 6).** Put the four answers in four columns, one row per respondent, and a price grid in column A (one row per price step).

| Item | Formula |
|---|---|
| Keep a respondent | `=IF(AND(TooCheap<=Bargain,Bargain<=GettingExp,GettingExp<=TooExp),"Keep","Drop")`, and report the number dropped |
| Too cheap at price p | `=COUNTIF(too_cheap_range,">="&A2)/Respondents` |
| Not a bargain | `=COUNTIF(bargain_range,"<"&A2)/Respondents` |
| Too expensive | `=COUNTIF(too_exp_range,"<="&A2)/Respondents` |
| Not getting expensive | `=COUNTIF(getting_exp_range,">"&A2)/Respondents` |

Use only the kept rows. For each crossing, take a gap column that starts positive and falls through zero: too cheap minus not a bargain (lower end), not getting expensive minus too expensive (upper end), too cheap minus too expensive (best single price). With the first row where the gap is zero or below in a helper cell `k=MATCH(TRUE,INDEX(gap<=0,0),0)`, the crossing is `=INDEX(P,k-1)+INDEX(G,k-1)/(INDEX(G,k-1)-INDEX(G,k))*(INDEX(P,k)-INDEX(P,k-1))`, where P is the price column and G the gap column. A line chart of the four curves (Insert, Line) shows the ranges. The result is a hypothesis, as the reference file says.

**Price test (Step 8).** Sample per arm `=ROUNDUP(16*p*(1-p)/d^2,0)` with the baseline conversion p and d, the drop in conversion that would flip the decision, in labelled cells. For a higher challenger price, `d=p-p*CurrentPrice/ChallengerPrice` (illustrative sizing).

## 3. If there is no connector or no access (paste or upload)

- Ask for current prices, conversion by price, and competitor prices as a pasted table or an uploaded .xlsx.
- Ask for survey answers as one row per respondent with the four prices, or as a pasted summary with N.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `pricing-[product]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
