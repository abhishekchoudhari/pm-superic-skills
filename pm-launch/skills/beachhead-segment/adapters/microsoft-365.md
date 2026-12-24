# Adapter: Microsoft 365 (beachhead-segment)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, OneNote, Loop, Excel, Forms, SharePoint, Planner) for interviews, win and loss data and survey results. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read Word, OneNote, Loop and Excel files in SharePoint or OneDrive, and read Forms results. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 7)

**Read the evidence (Setup, Steps 1 to 4).**

| Evidence | Where to read it |
|---|---|
| Interview notes | Word, OneNote or Loop pages the PM names. Count interviews per segment for the confidence key. |
| Win and loss data | An Excel export or a SharePoint list of closed deals: segment, outcome, competitor, reason. |
| Survey results | The Forms response sheet in Excel. Report counts and shares, not individual answers. |

Read only the notes the PM names. Interview notes can hold names: use roles and segments in the output.

**Score in Excel (Step 2).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Total (four criteria, equal weights by default) | `=SUMPRODUCT(weights_row,scores_row)*4/SUM(weights_row)` for a score out of 20 |
| Weak beachhead flag | `=IF(WillingnessToPay=1,"Weak beachhead","")` |
| Close call | `=IF(ABS(top1-top2)<=1,"Close: compare confidence","")` |
| Order | sort by total, then burning pain, then willingness to pay |
| Win rate | `=COUNTIFS(Segment,x,Outcome,"Won")/COUNTIFS(Segment,x)` |

Count interviews per segment with `=COUNTIFS(Segment,x)`. High confidence needs 5 or more plus data, as the key in SKILL.md says.

**First 90 days (Step 7, Full).** Offer Planner tasks, one per action with an owner and a date. Show the list first, and wait for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for interview summaries, a win and loss table and survey counts as pasted text or an uploaded .xlsx.
- With under 3 interviews per segment the confidence is Low, as in SKILL.md.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `beachhead-segment-[market]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
