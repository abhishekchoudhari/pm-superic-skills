# Adapter: Microsoft 365 (competitive-battlecard)

Use this file when your stack profile names Microsoft 365 or one of its apps (OneNote, Loop, Word, Excel, SharePoint, Teams, Outlook, PowerPoint) for deal notes, win and loss data and the finished card. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read OneNote, Loop, Word and Excel files in SharePoint or OneDrive, and read a SharePoint list. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Steps 1, 8 and 9)

**Read the evidence (Setup, Step 1).** Deal notes and call notes come from the OneNote, Loop or Word pages the PM names. Closed deals come from an Excel export or a SharePoint list: competitor, segment, outcome, reason, date. Read only what the PM names. Deal notes can hold customer names: use segments and roles on the card. Public facts (the competitor's own pages, filings, reviews) come from web search or from pasted text. Label every claim Confirmed, Reported or Guess, as SKILL.md says, and name the source and date.

**Win and loss patterns in Excel (Step 8).** Formulas use English function names and commas; if the PM's regional settings use semicolons, swap them. Keep each illustrative default in its own labelled cell so the PM can replace it.

| Item | Formula |
|---|---|
| Closed deals in the group | `=COUNTIFS(Competitor,x,Segment,y)` |
| Win rate | `=IFERROR(COUNTIFS(Competitor,x,Segment,y,Outcome,"Won")/COUNTIFS(Competitor,x,Segment,y),"")` |
| Label (10 deals is illustrative) | `=IF(n>=10,"Pattern",IF(n>0,"Hypothesis","No deal data yet"))` |

Show the count beside every rate. Reasons for wins and losses come from the notes, or are labelled hypotheses.

**Freshness (Step 9).** The card carries its owner, date and review date. A 90 day review (illustrative) can be an Outlook calendar entry for the owner. Propose it, and create it only after a yes.

**Share.** Posting the card to a Teams channel or a SharePoint library the sales team reads is publishing. Show the final card and the destination, and wait for a yes. A card for one deal stays out of shared spaces unless the PM says so.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste deal notes and a closed-deal table (competitor, segment, outcome, reason), or upload an .xlsx.
- With no deal data, the card says so under Gaps, as SKILL.md says.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) for the full output, and a PowerPoint outline (.pptx) if the PM needs slides, saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx or .pptx from the markdown, never overwrite an existing file (add the date, for example `battlecard-[competitor]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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

A one-page card also suits one PowerPoint slide: sections as boxes, objections as a two column table.
