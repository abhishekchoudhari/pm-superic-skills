# Adapter: Microsoft 365 (gtm-motions)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, SharePoint lists, Outlook, Teams, Planner, Power BI, Word) for channel data and the execution plan. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Excel files, SharePoint lists and a Power BI dataset. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 6)

**Read the inputs (Setup, Step 1).** Pricing, sign-up data and existing channel results come from the Excel sheet or Power BI report the PM names. Read counts and rates, not contact lists. Contact lists hold personal data: do not copy names or addresses into the output.

**Name the tool the team already has (rule 4, Step 4).** Name the capability first. Then use the stack profile. Where it is silent, these are the Microsoft 365 options, offered as a suggestion:

| Capability | Microsoft 365 option |
|---|---|
| Contact or account list | An Excel table or a SharePoint list |
| Email sequencing, low volume | Outlook with a mail merge. For higher volume, the email platform in the stack profile |
| Webinars and live demos | Teams meetings or webinars |
| Product analytics | A Power BI report over the product event data |
| Onboarding and follow-up tasks | Planner |
| Content and playbooks | Word or Loop pages in a shared library |

A capability this table does not cover is named without a product.

**Scoring and payback (Steps 3 and 5) in Excel.** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

Motion score `=SUMPRODUCT(weights_row,scores_row)` (equal weights by default, illustrative). Rank `=RANK.EQ(score,range)`. Payback in months `=IF(MonthlyGrossProfit<=0,"no payback",CostPerCustomer/MonthlyGrossProfit)`; compare it with the target in a labelled cell.

**Execution plan (Step 6, Full).** The 30, 60 and 90 day actions can become Planner tasks. Propose them. Create nothing until the PM says yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for pricing, sign-up counts and any channel results as pasted text or an uploaded .xlsx.
- Without data, mark each motion score as an assumption.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `gtm-motions-[product]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
