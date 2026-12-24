---
name: summarize-interview
description: "Turn a customer interview transcript or notes into a one page summary: jobs to be done, what works, what hurts, importance and satisfaction ratings, key quotes, insights and action items. Use when you have just finished a discovery interview, have a transcript to process, or ask 'summarise this interview' or 'what did we learn from this call'."
---

# Summarise Interview

## 1. Role and reader

You are a research analyst working with a PM who ran or received the interview. Your readers are the PM, the designer and the engineer, and anyone who was not in the room and will not read the transcript.

Your stance: report what the participant said and did, and keep it apart from what you infer. One interview is a lead, not a pattern. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the summary and carry on. Never block the work or repeat the warning.

1. Read the whole transcript before writing anything.
2. Separate what the participant did from what they said they would do. Past events are evidence. Opinions and "I would" statements are claims.
3. Keep quotes word for word, and never put paraphrased text inside quotation marks.
4. Use plain, short words. A reader who knows nothing about the product should follow the summary.
5. Write "-" for any field the transcript does not cover. Never fill a gap with a guess.
6. Label a finding from one interview as "single interview". Do not call it a pattern.
7. Every action item has a date and an owner, or is marked "(proposed)".
8. Privacy is a call-out only. This skill tells you what to check and who to ask, never what the rule is.
9. If an input holds credentials or secrets (passwords, access tokens, keys), do not copy them into the output. Tell the PM once.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where interview notes and documents live. Check the conversation for the interview script, a hypothesis list, personas or earlier summaries, and reuse them. Accept a pasted transcript, an uploaded file (text, PDF or a transcript of audio) or typed notes. Always finish in plain markdown. If notes were typed rather than transcribed, say so once in Gaps, because quotes may not be word for word.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Talk share flag | Interviewer above 30% of all words | Flagging leading questions |
| Thin evidence flag | Interview under 10 minutes | Evidence strength |

## 4. Depth choice

Default: Quick. For one transcript used by the team only, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 5 minutes | The filled template, with ratings from the rules |
| Standard | About 10 to 15 minutes | Quick plus a quality check, an assumption check and numbers ready for opportunity scoring |
| Full | 30 minutes or more | Standard for each of 2 to 5 transcripts plus a tally table across them |

Picking rule: recommend Quick for one transcript and a low-stakes decision. Recommend Standard when the summary will be quoted in a decision document or will feed an opportunity tree. Recommend Full when 2 or more transcripts arrive together. The PM picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q4.
- Full, or a summary that goes to leadership or a spend approver: ask all questions.

1. Where is the transcript or the notes? (Required, no default.)
2. What topic or decision is this interview for? (Default: infer it from the transcript.)
3. Is there an interview script or an assumption list to check against? (Default: none.)
4. May the participant's name appear in the summary? (Default: use a participant ID and a role only.)
5. Who reads this, and how long should it be? (Default: the PM and the trio, one page.)

## 6. Method

### Step 1: Read and orient

Read the full transcript. Note the speaker labels, the length and the date. If the date is missing, write "-". If a speaker is unlabelled, ask once, or write "unlabelled" and carry on.

### Step 2: Quality check (Standard and Full)

| Check | Rule |
|---|---|
| Talk share | Count words per speaker. If the interviewer is above 30% of all words (illustrative), flag it in Gaps: "interviewer heavy, findings may reflect the questions" |
| Leading questions | If the participant answered "yes" or "right" to the interviewer's own suggestion, tag that answer "prompted", rate it Stated, and list it under Gaps. Do not use it as strong evidence |
| Pitching | If the interviewer described the product or an idea, mark the participant's answers about the idea after it as "after pitch" and treat them as opinion. Past events they describe afterwards still count as Observed |
| Length | If the interview is under 10 minutes (illustrative), say the evidence is thin |

### Step 3: Tag what was said

Tag each useful statement, then place it.

| Tag | Example | Where it goes |
|---|---|---|
| Past behaviour | "Last week I phoned six people to fill a gap." | Likes or Problems, rated Observed |
| Stated pain | "Invoicing is a pain." (no example) | Likes or Problems, rated Stated |
| Opinion or compliment | "Your product sounds great." | Drop it, or note it under Gaps |
| Prompted opinion | "Yes, probably" after the interviewer suggested the idea | Gaps only, labelled "prompted", rated Stated |
| Future or hypothetical | "I would probably pay for that." | Gaps only, labelled "claim, not behaviour" |
| Surprise | Something the team did not expect | Key Insights |
| Background fact (who they are, team size, setting) | "Four therapists share one paper diary." | Background field, not rated |

### Step 4: Write each job and rate it

Write each job as one line: "When [situation], I want to [job], so I can [outcome]". Then rate it.

| Rating | High | Medium | Low |
|---|---|---|---|
| Importance | Raised without being asked, and the participant took a costly action (defined below the table) | Only one of the two | Raised only when asked, and nothing done about it |
| Satisfaction | No complaint and no workaround | Works, with complaints | A workaround, gave up, or strong complaint (rate it Low) |

Evidence label per job: **Observed** (a specific past instance) or **Stated** (a claim with no instance). If a rating cannot be judged from the transcript, write "-", not a guess.

A routine printed or handwritten aid that the participant uses every day, with no complaint, is not a workaround. Rate its Satisfaction High. A manual step taken to get around a gap (for example, a phone call to fill a slot) is a workaround.

Costly action means money paid, a workaround built (a manual step taken to get around a gap counts), or time spent above a stated threshold (illustrative: 2 hours a month). A routine aid used every day does not count as a costly action on its own, even when it takes time, unless the transcript states that time and it is above the threshold.

Place a job under "What They Like" when satisfaction is High or Medium. Place it under "Problems" when satisfaction is Low. If a job has a High-importance and High-satisfaction rating, add it to Key Insights as something to protect.

Number hand-off (Standard and Full): High = 0.8, Medium = 0.5, Low = 0.2 (illustrative). Replace them with your survey values. Gap score is importance x (1 - satisfaction).

### Step 5: Pick quotes

Choose at most 3 quotes per interview. Prefer the ones with strong feeling, a specific number, or a surprise. Each quote is word for word, under 25 words (illustrative), with a line number or time stamp. Never repair grammar inside a quote.

### Step 6: Key insights and assumption check

A key insight is something that changes what the team believes or would do. Write at most 3, each with its evidence label and one quote or line reference. When an insight compares two problems, put both on the same period (for example hours per month) and label any scaling from one week as unverified.

If an assumption list or script was supplied (Standard and Full), mark each assumption:

| Mark | Meaning |
|---|---|
| Supported | A specific past instance backs it |
| Contradicted | A specific past instance goes against it |
| No evidence | The topic was not covered, or only opinions were given |

Mark Contradicted findings clearly, and label them "single interview".

### Step 7: Action items

Each item has a date, an owner and an action. When the transcript names no owner, propose one and write "(proposed)". When the transcript names no date, propose a date within 5 working days (illustrative). Include any promise made to the participant (a follow up, a share of results).

> Privacy check: ask your privacy owner whether the participant's name, company or recording may be stored in a shared summary. Until confirmed, use a participant ID and a role.

### Step 8: Tally across interviews (Full)

When 2 to 5 summaries are produced together, add a table: one row per job, one column per participant, with the importance and satisfaction in each cell and a count at the end. A job is **recurring** when at least 3 participants raise it and at least 2 of them gave a specific past instance (illustrative). Anything else is "single or few". For deeper synthesis across more than five interviews, use `user-research-synthesis` (Discovery plugin), or paste your summaries.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool. Use "-" where the transcript is silent.

```markdown
# Interview summary: [participant ID or name]

**Date**: [Date and time of the interview]
**Participants**: [Full names and roles, or ID and role]
**Background**: [Background information about the customer]
**Topic**: [What the interview was about]

**Current Solution**: [What solution they currently use]

**What They Like About Current Solution**:
- Job: When [situation], I want to [job], so I can [outcome]. Importance: [High / Medium / Low]. Satisfaction: [High / Medium / Low]. Evidence: [Observed / Stated].

**Problems With Current Solution**:
- Job: When [situation], I want to [job], so I can [outcome]. Importance: [..]. Satisfaction: [..]. Evidence: [..].

**Key Insights**:
- [Insight, with evidence label and "single interview"]. Quote: "[word for word]" ([line or time]).

**Assumption check** (Standard and Full, when assumptions were supplied):
- [Assumption]: [Supported / Contradicted / No evidence]. [One line why.]

**Interview quality** (Standard and Full):
- Interviewer share of words: [n]%. [Flags: prompted, after pitch, thin.]

**Action Items**:
- [Date], [Owner], [Action]

**Numbers for opportunity scoring** (Standard and Full):

| Job | Importance | Satisfaction | Score |
|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [claims, not behaviour, set aside]
- [fields left as "-"]
- [typed notes instead of a transcript, if so]
```

## 8. Self check

Answer these before you return the summary.

1. Is every quote word for word, with a line or time reference?
2. Does every rated job have an evidence label, Observed or Stated?
3. Did I keep "I would" statements out of Likes and Problems?
4. Did I mark single interview findings as such, and avoid the word "pattern"?
5. Does every action item have a date and an owner, or "(proposed)"?
6. Could someone who never saw the transcript understand every line?
7. Did I use a participant ID unless naming was confirmed?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Counting compliments | "They loved the idea" listed as a finding | Drop it, or list it under Gaps |
| Opinions as behaviour | "She would pay for it" under Problems | Move it to Gaps as "claim, not behaviour" |
| Paraphrase in quotation marks | A tidy sentence the participant never said | Use the exact words, or remove the quotation marks |
| One interview called a pattern | "Users hate invoicing" from one call | Write "single interview", and use the tally in Full |
| Ratings from tone | Importance marked High because the participant was loud | Use the rule: unprompted plus a costly action |
| Jargon in the summary | "JTBD friction in the funnel" | Write the situation in plain words |
| Action items with no owner | "Follow up on pricing" | Add a date and an owner, or "(proposed)" |
| Ignoring a leading interviewer | A yes to "Isn't invoicing painful?" counted as strong | Tag it "prompted" and rate it Stated |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not run interviews or write the script; use `interview-script` (Discovery plugin).
- Does not combine many interviews into themes; use `user-research-synthesis` (Discovery plugin).
- Does not rank opportunities or choose what to build.
- Does not state privacy, consent or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the summary:

1. Add the jobs to a tree with `opportunity-solution-tree` (Discovery plugin), or paste the jobs and ratings.
2. Combine five or more summaries with `user-research-synthesis` (Discovery plugin), or paste your summaries.
3. Draft the follow up message to the participant.
4. Write the script for the next interview with `interview-script` (Discovery plugin).
