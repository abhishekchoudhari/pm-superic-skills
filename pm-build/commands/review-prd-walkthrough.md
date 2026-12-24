---
description: Use after a PRD walkthrough session. Processes raw notes and updates the PRD with a Stakeholder Q&A section and refreshed Open Questions table
argument-hint: "<PRD link> <raw walkthrough notes: pasted, file path, or transcript>"
---

# /pm-build:review-prd-walkthrough: Post-Walkthrough PRD Update

Turn raw notes from a PRD review session into structured updates on the PRD. Extracts every question raised, classifies each as resolved or unresolved, and adds two sections to the PRD: Stakeholder Q&A for answered questions and an updated Open Questions table for anything still open.

## Invocation

```
/pm-build:review-prd-walkthrough https://yourco.example.com/docs/prd/123 [paste notes]
/pm-build:review-prd-walkthrough https://...prd-page [path/to/walkthrough-notes.md]
/pm-build:review-prd-walkthrough use the PRD we just published [paste notes]
```

## What you need

- **PRD location**: link to the PRD being walked through
- **Walkthrough notes**. In any rough form: bullet points, a dump of questions, a meeting transcript, or a file path

## Prerequisite

**Needs your document tool connected.** The skill fetches the current PRD and submits the updated version through it. If it is not connected, the skill tells you how to connect it and, if you prefer, returns the updated sections as text for you to paste.

## Workflow

Apply the **prd-walkthrough-notes** skill (Build plugin). The skill runs in four steps:

1. **Extract questions**: read the walkthrough notes and the fetched PRD, pull every question raised and classify each as Resolved (answer given, no objection) or Unresolved (no clear answer or needs follow-up). Borderline items default to Unresolved
2. **Show for review**: a structured preview of what will be added; you can correct any classification or wording
3. **Update the PRD**: after your yes, append the Stakeholder Q&A section and add rows to the Open Questions table; existing PRD content is preserved exactly
4. **Offer next actions**

Default depth: Quick pass (10 or fewer questions). Recommend Full pass (more than 10 questions, or a PRD that goes to a spend approver; run once per function group, one combined update). The PM picks.

## Output

Two sections added or updated on the PRD:

- **Stakeholder Q&A**: resolved questions with full-sentence answers including reasoning. Appended to existing Stakeholder Q&A if it already exists.
- **Open Questions**: unresolved questions in a table with columns Question, Owner, Deadline. Owner is a named person if the notes name one, otherwise a role (PM, Design, Finance, Legal, Data). Deadline is the date in the notes, or TBD. Rows are appended to an existing table. Tech-owned items are not added to this table: they are listed in the preview as a hand-off to tech design.

After the update, you get the PRD link and offers to create tickets for open questions (`prd-to-epics` skill, Build plugin, or paste them into your ticket system) or send a walkthrough summary (`executive-stakeholder-update` skill, Operations plugin, or paste a short team chat message).

## Notes

- **Questions only get added if they were raised in the session.** The skill does not invent questions or fabricate answers. Partial context with no clear answer becomes an Open Question, not a Q&A entry.
- **The original PRD content is never rewritten.** Only the two new sections are added or appended.
- **Always shows a preview** and waits for explicit confirmation before updating the PRD: you can edit phrasing or move items between Resolved and Unresolved.
- **Use the language from your notes.** Stakeholders should recognise their own questions when they read the PRD; the skill does not sanitise phrasing into generic PM-speak.

If the Operations plugin is not installed: `/plugin install pm-operations@pm-superic-skills`, or paste what you have.
