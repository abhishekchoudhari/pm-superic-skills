---
description: Use when you are writing a PRD or checking what the team already knows about a topic. Searches your team's research library and returns sourced findings as a quick reference or a PRD evidence block.
argument-hint: "<topic, question, or product area>"
---

# /pm-strategy:lookup-research

Search your team's document research library and get back findings you can use immediately: in a quick reference list or formatted as a PRD evidence block.

## Invocation

```
/pm-strategy:lookup-research onboarding drop-off
/pm-strategy:lookup-research checkout abandonment, for a PRD
/pm-strategy:lookup-research what do we know about payment failures?
/pm-strategy:lookup-research homescreen redesign
```

## Workflow

Apply the **research-lookup** skill (Strategy plugin) to:

1. Take the library from the config file if one is listed, or from a pasted list of study names and report text. Never ask for a connection first.
2. Use the library saved in the config file if there is one. If you name a new one, the skill offers to remember it
3. Scan all libraries by study name against your topic (metadata only), score Strong, Possible or No match, and tell the user what was found before reading
4. Rank by match score (method fit first for a "how many" or "why" question), then stated sample size, then recency; flag studies older than 24 months as dated (illustrative). Read at most six reports per run (illustrative); if more than five match, list them and ask which to read, defaulting to the top three. Show studies that disagree side by side with date, method and N.
5. Navigate to each relevant study's report (handles both structured and flat folder styles)
6. Extract key findings, data points, and quotes
7. Output as a Quick lookup (default) or a PRD evidence block. Write N=unknown when the report does not state the sample size.

## Setup

None needed. Name a library or paste the studies. The skill offers to remember the library, so the next run finds it. It never writes to the library itself.

## Notes

- **Works best with the document library connector**: connect it if you can, or paste the documents
- Folder links stay in your own config file: do not commit them to a public repository
- Supports multiple libraries, structured and flat folder layouts, native document and office formats
- Only reads final reports: not raw data, transcripts, or discussion guides
- Add "for a PRD" to your query to get output formatted for direct paste into a PRD's Problem Statement or User Insights section
- Pair with `/pm-discovery:summarize-research` if you want to synthesise findings from multiple studies into themes

If that plugin is not installed: `/plugin install pm-discovery@pm-superic-skills`, or paste what you have.
