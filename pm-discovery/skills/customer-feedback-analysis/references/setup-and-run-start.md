# First-run setup and run-start scripts

Use this on a first run (no `## Customer feedback` section in the config file), when checking source connectivity, and when a previous run matches the topic. Wording below can be adapted.

## First run

Do not run a separate setup interview. Fold the setup into the one batch in section 5, so a first run asks at most five questions in total. Tell the user:

> "A few questions in one batch. Say 'use defaults' to skip them. At the end I can remember your answers for next time."
>
> Questions about your product (asked only if the config, the request or the upload does not already answer them):
> 1. Brand or product name, and domain? (e.g. fintech, ecommerce, b2b-saas, marketplace. Default: the product name in the stack profile, and "general".)
> 2. Feedback sources? List ticket project keys, chat channels with a one-word role each, and any survey export. (Default: none, and each missing source is skipped and listed under Gaps.)
> 3. Paste a 1-2 paragraph description of your product, users and core flows. (Default: none, and the analyst notes the missing context under Gaps.)
>
> Then the two run questions from section 5: focus (Q1) and time window (Q2).

Use these defaults without asking, and list them under Gaps: no ticket filter (include all tickets in the named projects), the default feedback taxonomy and priority order, and no financial services reference unless the domain is financial services (then load it, see section 10). The PM can ask to customise any of them later.

At the end of the run, offer to save the answers in the `## Customer feedback` section of the config file, in the layout in `config-section.md`. Never delay the analysis for it.

## Connectivity check

Check each source named in the stack profile. Report status to the user:

> **Data source connectivity**
> - Ticket system: [Connected / Not connected]
> - Team chat: [Connected / Not connected]
> - Survey export: manual upload required (always)

At least one data source is needed: a live connection or a manual upload, from the ticket system or team chat. If neither is available, return the method and name the sources needed:

> "I recommend at least one data source. Please connect your ticket system, connect your team chat, or provide exported files for either one. With none, I can only give you the method and the list of sources to gather."

The survey export is optional but recommended. The analysis notes its absence.

## Previous run prompt

If a matching previous run exists, show the PM:

> "A previous analysis on **[topic]** was run on **[date]**, covering **[time window]**.
> Report link: [URL, or the local file path]
>
> Options:
> 1. **Incremental update**: analyse only new data since the last run and show what changed
> 2. **Full rerun**: reanalyse the full time window from scratch
> 3. **Cancel**: use the existing report"

Record the choice in the report header.
