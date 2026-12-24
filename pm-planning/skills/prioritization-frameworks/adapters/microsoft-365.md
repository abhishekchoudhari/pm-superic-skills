# Adapter: Microsoft 365 (prioritization-frameworks)

Use this file when your stack profile names Microsoft 365 or one of its apps (Azure Boards, Planner, SharePoint lists, Excel, Forms, Word) for the backlog and the survey data. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read work items from Azure Boards, tasks from Planner, a SharePoint list, or an Excel workbook that holds Forms survey responses. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1 to 8)

**Read the items and the inputs.**

| Where it lives | How to read it |
|---|---|
| Azure Boards | Open items of the project or area the PM names: title, description, state, tags, effort field if the team uses one. |
| Planner | Tasks of the plan: title, bucket, labels, notes. Planner has no effort field, so ask for effort or read it from a label. |
| SharePoint list or Excel | The rows the PM names, with the header row. |
| Forms responses (importance and satisfaction) | Read the response sheet in Excel. Report the number of respondents per need: under 30 (illustrative) is low data. |

Cap the read at a number the PM can review (illustrative: 100 items) and say if the cap is hit. The skill ranks and recommends. It never changes a priority field in a ticket system. If the PM wants the ranking written back, show the list of changes first and wait for a yes.

**Compute in Excel (Steps 3 to 7).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Normalise a rating to 0 to 1 | `=(Raw-ScaleMin)/(ScaleMax-ScaleMin)` |
| Importance gap score | `=Importance*(1-Satisfaction)` |
| Impact x confidence x ease | `=Impact*Confidence*Ease` |
| Reach x impact x confidence / effort | `=IF(Effort=0,"",Reach*Impact*Confidence/Effort)` |
| Weighted matrix (weights in B1:F1, adding to 100) | `=SUMPRODUCT($B$1:$F$1,B2:F2)/100`, and check `=SUM(B1:F1)=100` |
| Cost of delay | `=ValueLostPerWeek/Effort` |
| Rank | `=RANK.EQ(Score,ScoreRange)`, or sort the table by score |
| Tie flag (within 90%) | `=IF(MIN(a,b)>=0.9*MAX(a,b),"Tie","")` |
| Quick win flag | `=IF(Gap<0.25,"Quick win","")` |
| Impact vs effort grid | `=IF(Impact>=MEDIAN(impact_range),IF(Effort>=MEDIAN(effort_range),"Plan","Do first"),IF(Effort>=MEDIAN(effort_range),"Drop","Fill"))` |
| Musts within 60% of capacity | `=IF(SUMIFS(Effort,Tag,"Must")>0.6*Capacity,"Musts above 60%","OK")` |
| Cut line (rows sorted by rank) | running effort `=SUM($E$2:E2)`, then `=IF(F2<=Capacity,"In","Out")` |

## 3. If there is no connector or no access (paste or upload)

- Ask for a pasted table or an uploaded .xlsx or .csv with name, effort, reach and ratings.
- Without ratings, mark every score low data and use judgement bands.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document)

Offer once at the end. Recommend a Word document (.docx) saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx from the markdown, never overwrite an existing file (add the date, for example `prioritization-[scope]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
