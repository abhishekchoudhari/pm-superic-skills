# Adapter: Microsoft 365 (summarize-interview)

Use this file when your stack profile names Microsoft 365 or one of its apps (Teams, OneNote, Loop, Word, SharePoint, OneDrive, Outlook calendar) for the interview transcript and the notes location. It holds the tool steps that SKILL.md leaves out. The method in SKILL.md applies unchanged. Everything here is a recommendation: the PM decides, and a different choice is recorded in one line in the output.

## 1. Connection check

Silently check whether this session has a Microsoft 365 connector that can read a Teams meeting transcript or recap, read a Word, OneNote or Loop page, read one calendar event, and create files in SharePoint or OneDrive. Judge by what the session shows it can do, and describe each step by capability. Do not promise an action the session does not offer. Report the status once, with the other sources:

> Microsoft 365: [connected / not connected]

Reading needs no confirmation. Before creating, changing or sending anything, show the PM what will be written and where, and wait for a yes. With no connector or no access, use section 3. A missing connector never stops the skill.

## 2. Read the transcript and place the summary

**Transcript (Setup and question 1).** If the interview ran as a Teams meeting with transcription on and the PM has access, read the transcript from that meeting. A meeting recap, or a Loop or OneNote page of notes, can be read as extra input: label it as such. Read only the transcripts the PM names.

**Recording only.** If only a recording exists (a video file in SharePoint or OneDrive), do not try to read the video. Ask the PM to open the meeting recap, export the transcript, and paste it or upload it. If the transcript was machine generated, say so once under Gaps, because speaker labels and wording can be wrong, and a quote may not be word for word.

**Date, time and attendees.** If the transcript does not say, offer to read the title, time and attendees of that one calendar event. Do not read other events.

**Earlier material.** If the interview script, hypothesis list or personas are Word, Loop or OneNote pages, read the ones the PM names and reuse them.

**Where the summary goes** (the "Meeting notes location" in the stack profile):

| Location | Action |
|---|---|
| Word document in a SharePoint research library | Save as in section 4. One file per interview, or one file with the tally table for 2 to 5 transcripts. |
| Loop page or OneNote page | Create a page in the workspace or section the PM names. |

> Privacy check: use a participant ID and a role in any shared page, as SKILL.md says, and keep names out of file names. Ask your privacy owner where recordings and transcripts may be stored.

## 3. If there is no connector or no access (paste or upload)

- Ask the PM to paste the transcript, or to upload a .txt, .docx or .vtt file, or to paste typed notes.
- Ask for the date and participants if the transcript lacks them.

Tell the PM once which source was not read and what that does to coverage. Carry on in plain markdown.

## 4. Save the output (Word document or PowerPoint outline)

Offer once at the end. Recommend a Word document (.docx) beside the source files if there are any. The PM picks the format and the place, and the choice is recorded in one line in the output.

**Connector.** If the session can create files in SharePoint or OneDrive, ask for the site and folder (a shared team library for team work, a personal OneDrive folder for drafts). Create the file from the markdown, never overwrite an existing one (put the date in the name, for example `interview-summary-[YYYY-MM-DD].docx`), and return the link.

**Shell.** Write the markdown to a file. If `pandoc` is installed, run `pandoc file.md -o file.docx` (or `-o file.pptx` for a slide outline). Otherwise, if python-docx is installed, save this as `md2docx.py` and run `python3 md2docx.py file.md file.docx`. Bold markers come out as plain text.

```python
import re, sys
from docx import Document
doc = Document()
rows = open(sys.argv[1], encoding="utf-8").read().splitlines()
cut = lambda r: [c.strip() for c in r.strip().strip("|").split("|")]
i = 0
while i < len(rows):
    t = rows[i]
    if t.startswith("#"):
        n = len(t) - len(t.lstrip("#"))
        doc.add_heading(t[n:].strip(), min(n, 4))
    elif t.startswith("|") and i + 1 < len(rows) and set(rows[i + 1].replace("|", "").strip()) <= set("-: "):
        head, i = cut(t), i + 2
        tb = doc.add_table(rows=1, cols=len(head))
        tb.style = "Table Grid"
        for j, h in enumerate(head):
            tb.rows[0].cells[j].text = h
        while i < len(rows) and rows[i].startswith("|"):
            new = tb.add_row().cells
            for j, c in enumerate(cut(rows[i])[:len(head)]):
                new[j].text = c
            i += 1
        continue
    elif re.match(r"\s*[-*] ", t):
        doc.add_paragraph(re.sub(r"^\s*[-*] ", "", t), style="List Bullet")
    elif t.strip():
        doc.add_paragraph(t)
    i += 1
doc.save(sys.argv[2])
```

**Neither.** Give the markdown in chat. The PM pastes it into Word, applies heading styles, and turns each table into a Word table with Insert, Table, Convert Text to Table using the pipe character.
