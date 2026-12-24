# Adapter: Microsoft 365 (tier-design)

Use this file when your stack profile names Microsoft 365 or one of its apps (Excel, Power BI, SQL Server, Azure SQL, Fabric, Word, Outlook, SharePoint) for usage, billing and tier data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read an Excel workbook, a Power BI dataset, or a SQL Server, Azure SQL or Fabric table. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 2, 4, 9, 10 and 11)

**Read the baselines (Setup, Steps 2 and 3).** Active users, paying users, feature usage and the current price list come from the Power BI report, warehouse table or workbook the PM names. Return counts and rates by tier or feature, not user rows. A baseline that cannot be read is a gap, as SKILL.md says.

**Bundle economics in Excel (Step 4).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

One row per target user (or per user type), one column per benefit value in money or time at the stated rate.

| Item | Formula |
|---|---|
| Monthly benefit | `=SUM(benefit_columns)` |
| Net benefit | `=Benefit-Price` |
| Share of target users with positive net benefit | `=COUNTIF(net_range,">0")/COUNT(net_range)` |
| Against the threshold (half is illustrative) | `=IF(share>=0.5,"Pass","Change the bundle")` |
| Net margin per paying user | `=Price-PlatformFees-CostToProvide` |

A benefit value the team has not measured goes in a column marked "assumed", and in Gaps.

**Test sizes (Step 10).** Sample per arm `=ROUNDUP(16*p*(1-p)/d^2,0)` with the baseline rate p and d, the change that would flip the decision (for a higher challenger price, `=p-p*CurrentPrice/ChallengerPrice`), in labelled cells. Control group `=ROUND(0.1*Eligible,0)` (10% is illustrative).

**Dashboard specification (Full pack, Step 11).** The skill writes the specification: one row per metric with definition, source, cut by tier and cohort, and review rhythm. A data team builds the Power BI report. If a report exists, read it and name it.

**Migration notice (Step 9).** Draft the notice as text in the chat. Sending it through Outlook to existing users is a send to many people, so show the text, the audience size and the date, and wait for a yes. Do not draft into a user's mailbox without a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for usage counts per feature, the current tiers with prices, and the benefit values as a pasted table or an uploaded .xlsx.
- Unmeasured benefits stay labelled as assumptions.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `tier-design-[product]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
