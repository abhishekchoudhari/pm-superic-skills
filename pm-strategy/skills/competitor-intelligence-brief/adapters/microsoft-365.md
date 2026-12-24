# Adapter: Microsoft 365 (competitor-intelligence-brief)

Use this file when your stack profile names Microsoft 365 or one of its apps (Word, Loop, Excel, PowerPoint, Teams, Outlook, Power Automate, SharePoint) for the standing configuration, the brief and its delivery. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read and create Word, Loop and PowerPoint files in SharePoint or OneDrive, read an Excel workbook, and post to a Teams channel. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading is fine without asking. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. If there is no connector, or the account has no access, use the paste or upload route in section 3. A missing connector never stops the skill.

## 2. Tool steps (SKILL.md Setup, section 5 and the output formats)

**Standing configuration (Setup, section 5).** Keep it as one short Loop page, one Word document or one Excel sheet in the team library: competitors, product context, cadence, signal focus, audience. Read it at the start of each run and skip the questions it answers. Changing it, or creating it the first time, waits for the PM's yes. Show the content first.

**Sources.** Competitor pages, release notes and job listings come from web search, or from text the PM pastes. Label pasted items Reported and name the source type. A Teams or Outlook message from sales is Reported (internal). Read only the thread or channel the PM names. Record which sources were checked and which were not.

**Formats.**

| Format | Where it goes |
|---|---|
| Full brief or quick scan | A Word document in the shared library (section 4), or a Loop page for a living brief |
| Slide outline | PowerPoint: one slide per line of the outline, in the order of the template. Use section 4 |
| Team chat summary | Show the text in chat. Posting it to a Teams channel is a send: wait for a yes, with the channel the PM names |

**Cadence.** A weekly or monthly brief can be a recurring Outlook calendar entry for the owner, or a scheduled flow that reminds the owner to run the skill. The flow does not research or post by itself. Propose the schedule. Creating a calendar series or a flow changes a live system, so wait for a yes.

**Watch list.** Keep the watch list for the next period in the configuration page, with the date of each item. Updating it waits for a yes.

## 3. If there is no connector or no access (paste or upload)

- Ask for the competitor list and cadence in chat, and for pasted pricing pages, release notes or job listings for the period.
- Say in the brief that no connector was used, as SKILL.md says for a missing search.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) for the full output, and a PowerPoint outline (.pptx) if the PM needs slides, saved beside the source files if there are any. The PM picks the format and the location, and the choice is recorded in one line in the output.

- **Connector:** if the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library is the usual home; a personal OneDrive folder suits drafts). Create the .docx or .pptx from the markdown, never overwrite an existing file (add the date, for example `competitor-brief-[period]-[YYYY-MM-DD].docx`), and return the link with a one-line note of what was written.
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
