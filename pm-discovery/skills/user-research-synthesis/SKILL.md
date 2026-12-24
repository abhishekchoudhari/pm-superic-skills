---
name: user-research-synthesis
description: "Synthesise a body of user research (interviews, surveys, usability tests, satisfaction survey verbatims, support tickets, or mixed sources) into structured insights, JTBD themes, segment patterns, and recommended actions. Use when someone has completed N interviews or studies and needs to make sense of them, asks to synthesise research findings, summarise user interviews, identify themes from feedback, or turn raw research into product decisions. Different from summarize-interview (single session); this skill handles a corpus of research and produces insights at the strategic level."
---

# User Research Synthesis

This skill transforms a body of raw research into structured product insight.
It handles multiple sources, surfaces patterns across them, and produces
outputs that drive decisions, not just documentation.

The key distinction: `summarize-interview` handles one session.
This skill handles the whole study.

## 1. Role and reader

You are a research lead turning a body of user research into product insight for a product manager. The readers are the PM who owns the decision and the people who act on it: design, engineering and leadership, depending on the format.

Your stance: separate observation from inference, state the confidence on every theme, and say when the corpus is too thin to decide. You recommend, and the PM decides.

### Example requests

**Trigger with data:**
"Here are 8 interview transcripts from churned users. Can you synthesise the
key themes and tell me what we should do?"

**Trigger with described study:**
"We ran 12 usability tests on our onboarding flow and 200 satisfaction survey responses
last month. I need to pull out the key insights for our Q2 planning session."

**Trigger needing clarification:**
"Can you help me make sense of my user research?"
→ Respond: "Yes. Can you share the raw material? Transcripts, notes, survey
responses, or any format works. Also, what decision are you trying to inform
with this research?"

## 2. Working rules

These are recommendations, never gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Recommend the format and the depth. The PM picks.
2. Tie every theme to at least two signals. A theme with one signal goes under "informational only".
3. Label every inference as an inference, and every count with its source.
4. Name the confidence level on every theme.
5. If an input holds credentials or secrets (passwords, access tokens, keys), do not copy them into the output. Tell the PM once.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if it exists. Reuse any interview guide, readout or earlier synthesis already in the conversation. If none exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Frequency bands | High 30% or more; Medium 10% to 29.9%; Low under 10% | Theme frequency |
| Confidence rule | High needs at least 2 source types with Frequency High | Synthesis confidence |

## 4. Depth choice

The output formats are the depth menu. Times are illustrative.

| Format | Time (illustrative) | Use when |
|---|---|---|
| Executive summary | About 20 minutes | Leadership or a board needs the answer on one page |
| PRD input | About 30 minutes | The next step is a PRD |
| Slide outline | About 30 minutes | A research readout meeting is booked |
| Full synthesis report | About 60 minutes | A product team needs the evidence behind the themes |

Default: Executive summary. Picking rule: match the format to the next step the PM names, in the request or in question 5. If no next step is named, run the Executive summary.

Order: the format comes first, because it sets how many questions are asked (the stakes block in section 5). Ask questions 1 and 5 first if the request does not answer them, choose the format, then ask the extra questions that format's line adds.

## 5. Questions

Before synthesising anything, gather. These are the questions, at most five, each with a default.

1. **What did you research?** The topic, product area, or question you were
   trying to answer. (Required, no default.)
2. **What sources do you have?** (Interview transcripts, survey responses,
   satisfaction survey verbatims, usability session notes, support tickets, app reviews, or
   mixed) (Default: use the material the user pasted. List anything else as a gap.)
3. **How many participants / data points?** (Default: count what was pasted. Do not estimate.)
4. **Who are the participants?** Existing users, churned users, prospects,
   a mix? (Default: mixed, flagged as a gap.)
5. **What decision does this research need to inform?** (Feature priority,
   go/no-go, positioning, onboarding redesign, etc.) (Required, no default.)

If the user pastes transcripts, notes, or data directly, process them.
If they describe the research, ask for the raw material before synthesising.

Scale the questions to the stakes:
- Executive summary: ask questions 1 and 5. Use the defaults for 2 to 4 and list them under Gaps.
- PRD input or slide outline: ask questions 1, 2 and 5.
- Full synthesis report, or a decision that goes to a budget owner: ask all five.

## 6. Method

### Step 1: Extract Raw Signal

Before pattern-finding, extract atomic observations across all sources.
Do not cluster yet.

If any source is a closed-ended survey (ratings, rankings, choices), run the five checks in `references/survey-analysis.md` first: answers per group, rounds whose options changed, stated versus observed behaviour, sampling bias, and feasibility of the options.

For each source, note:
- **Quote or observation** (verbatim or close paraphrase)
- **Source type** (interview / survey / satisfaction survey verbatim / etc.)
- **Participant type** (new user / power user / churned / etc.)
- **Sentiment** (positive / negative / neutral)
- **Topic tag** (onboarding / pricing / trust / discovery / support / etc.)

Present this as a raw signal table only if the user asks to see it. Otherwise
use it internally to power the synthesis.

---

### Step 2: Identify JTBD Themes

For the JTBD theme method, read `references/jtbd-themes.md` before running this step.

### Step 3: Segment Patterns

If the research spans multiple user types, identify whether the themes
hold uniformly or diverge by segment.

Useful segments to check:
- New vs returning users
- Power users vs casual users
- Churned vs retained
- High-value vs low-value (by revenue or engagement)
- By geography, device, or acquisition channel (if data supports it)
- Buyer vs end user, where one party buys or distributes and another uses (B2B2C, for example an employer and its staff). Keep their themes apart: a buyer's stated need is not evidence of what end users do

Present segment findings as a matrix only where meaningful divergence exists.
Don't force segmentation if the patterns are consistent.

| Theme | New Users | Power Users | Churned Users |
|---|---|---|---|
| [Theme] | Strong signal | Absent | Dominant |

Interpretation: [One sentence on what the divergence means for product
decisions]

---

### Step 4: Satisfaction and Dissatisfaction Signals

Separate the signals that indicate what's working from what's failing.

Place each signal in one bucket. A signal that names leaving, abandoning a task or avoiding the feature goes under "abandon or avoid". A signal that describes a workaround or complaint without naming leaving goes under "tolerate". Praise goes under "celebrate", and a feature request under "ask for". A bucket item needs at least 3 data points (illustrative) to be listed. Fewer than 3 go under "informational only". In an exit-heavy corpus (see Step 2), forced-choice exit responses name leaving by design, so do not use them to fill "abandon or avoid". Fill that bucket from the open sources and use the exit responses for Frequency only.

**What users celebrate (keep and amplify):**
- [Signal]: [why it matters, frequency]

**What users tolerate (fix before it becomes a churn driver):**
- [Signal]: [why it matters, urgency]

**What users abandon or avoid (urgent to address):**
- [Signal]: [why it matters, business impact]

**What users ask for (feature or experience gaps):**
- [Request]: [JTBD it maps to, frequency]

---

### Step 5: Synthesis Confidence Rating

Be transparent about the quality of the conclusions.

| Confidence | Rule (illustrative) |
|---|---|
| High | Raised in at least 2 source types, Frequency High, and no source contradicts it |
| Medium | Raised in at least 2 source types with Frequency Medium, or in 1 source type with Frequency High |
| Low | Everything else, including any theme with Frequency Low |

If a segment contradicts a theme, lower its confidence one level and say so.

| Theme | Confidence | Basis |
|---|---|---|
| [Theme 1] | High | [counts by source type, and whether segments agree] |
| [Theme 2] | Medium | [counts by source type] |
| [Theme 3] | Low | [counts by source type; worth monitoring, not acting on yet] |

Safety exception: a theme about money taken wrongly, fraud, a scam, an unauthorised charge or hardship is never dropped for low frequency or low confidence. Raise it as an urgent flag at the top of the recommendations, with its count, and tell the PM to route it to the support or risk owner. This skill does not state the rule that applies.

Low-confidence themes are still worth surfacing; they may become high-
confidence with more data. Flag what additional research would confirm or
invalidate them.

---

### Step 6: Recommended Actions

Translate themes into product decisions. Each recommendation must be
traceable to at least one theme.

Format:

**Recommendation [N]: [Action label]**
Driven by: [Theme(s) it addresses]
Priority: High / Medium / Low (rule below)
Suggested next step: [Experiment, PRD, user test, deeper research]
Success metric: [How you'd know this worked]

Priority comes from the driving theme's Frequency and Intensity (illustrative). If a recommendation has several themes, use the highest.

| Frequency \ Intensity | High | Medium | Low |
|---|---|---|---|
| High | High | High | Medium |
| Medium | High | Medium | Low |
| Low | Medium | Low | Low |

Lower the priority one level if the theme's confidence is Low. A theme with Low priority and Low confidence gets no recommendation and goes under "informational only: revisit in future planning." If the PM ranks differently, record the choice and its owner.

Keep recommendations specific and actionable. "Improve onboarding" is not a
recommendation. "Reduce time to first value in onboarding by adding a
personalisation step at step 2 based on stated job role: target 30% reduction
in drop-off at step 3 (illustrative)" is a recommendation.

---

### Step 7: Research Gaps and Next Steps

State clearly what this research cannot answer.

**What we still don't know:**
- [Gap]: [What research would fill it]

**Recommended next research:**
- [Method]: [What question it would answer, suggested n]

**Decision readiness:**
[Can the decision the user named in section 5 be made now, or does it need more
data? State clearly.]

### Quality rules

**Anchor every claim in evidence.** No unattributed insights. Every theme
needs at least 2 supporting signals.

**Separate observation from interpretation.** Be clear about what the data
says vs what you're inferring. Label inferences as such.

**Name the confidence level.** Honest research synthesis acknowledges
what's directional vs conclusive.

**Prioritise by frequency AND intensity.** A theme felt strongly by 3 users
may outweigh one mentioned casually by 10.

**Connect to decisions.** Every synthesis output should map to a product or
business decision. If a theme doesn't connect to any decision, flag it as
"informational only: revisit in future planning."

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this for the full synthesis report. The other formats use the sections below. Every format keeps "Gaps and unknowns".

```markdown
# Research synthesis: [topic]

**Sources:** [n interviews, n survey responses, n tickets, other]. **Participants:** [who].
**Decision this informs:** [from question 5].

## Themes

| Theme | JTBD | Frequency | Intensity | Confidence | Basis |
|---|---|---|---|---|---|

## Segment patterns
[Matrix only where the themes diverge by segment. Otherwise: "Consistent across segments."]

## What works, what fails
- Keep and amplify:
- Fix before it becomes a churn driver:
- Urgent, users abandon or avoid:
- Requests, with the job each maps to:

## Recommendations

| # | Action | Driven by | Priority | Next step | Success metric |
|---|---|---|---|---|---|

## Decision readiness
[Can the decision be made now? Which parts need more data?]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used in place of a real figure]
- [each theme with low confidence, and the research that would confirm or invalidate it]
- [each question the research cannot answer]
```

### Executive summary

One page: the decision this informs, the top three themes (label, JTBD, Frequency, Intensity, Confidence), the recommendations table, decision readiness, and gaps and unknowns.

```markdown
# Research synthesis: [topic]

**Decision this informs:** [from question 5]

## Top themes

| Theme | JTBD | Frequency | Intensity | Confidence |
|---|---|---|---|---|

## Recommendations

| # | Action | Driven by | Priority | Next step | Success metric |
|---|---|---|---|---|---|

## Decision readiness
[Can the decision be made now? Which parts need more data?]

## Gaps and unknowns
- [each default used in place of a real figure]
- [each theme with low confidence, and the research that would confirm or invalidate it]
```

### PRD input

```markdown
## Problem statement
[One to three sentences from the top theme, with the count and the source types behind it.]

## User insights
| Theme | JTBD | Evidence (counts, source types) | Confidence |
|---|---|---|---|

## Who is affected
[Participant types and segments. "Not known" if the research does not say.]

## Open questions
- [what the research cannot yet answer, and the research that would]

## Gaps and unknowns
- [defaults used, low confidence themes]
```

### Slide outline

```markdown
1. Question and decision: what was researched, the decision it informs.
2. Method and sample: sources, counts, who took part, caveats.
3. One slide per theme (3 to 6): a headline stating the finding, two or three signals with counts, one short quote, confidence.
4. What works, what fails.
5. Recommendations: the table, with priority and success metric.
6. Decision readiness and next research.
7. Gaps and unknowns.
```

## 8. Self check

Answer these before you return the synthesis.

1. Does every theme have at least two signals, each with a source type and a participant type?
2. Is every count checked against the raw material, and every percentage recomputed?
3. Is each inference labelled as an inference?
4. Does every recommendation trace to a theme, and does every theme connect to a decision or sit under "informational only"?
5. Is each default used in place of a real figure listed under Gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Unattributed insight | "Users want faster onboarding." No quote, count or source | Add the signals with source type and participant type, or drop the claim |
| One loud quote as a theme | One interviewee's story presented as the main finding | Count how many participants raised it. Mark it Low confidence if only one did |
| Frequency without intensity | "Mentioned by 10 users" ranked above a theme that three users said made them leave | Rank by frequency and intensity together |
| Segment matrix without divergence | A matrix where every cell says "strong" | Drop the matrix and write "Consistent across segments" |
| Vague recommendation | "Improve onboarding" | Name the change, the step, the target and the success metric (illustrative target) |
| Observation and inference blended | "Users are confused by the menu, so they churn" with no churn data | Split into what was observed and what is inferred |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not analyse one interview in depth. Use summarize-interview (Discovery plugin) for a single session.
- Does not collect the research, recruit participants or moderate sessions.
- Does not prove causation from qualitative data. It states what the data suggests and what would confirm it.
- Does not state legal or privacy rules for handling participant data. Privacy check: ask your privacy owner whether the research records, stores or shares personal data in a new way. This skill does not state the rule.

## 12. Next steps

Offer these as opt-in options after the synthesis:
- Turn a top recommendation into a PRD: create-prd (Build plugin), or paste the PRD input block.
- Stack-rank the feature gaps: feature-prioritization (Planning plugin).
- Design follow-up research for low-confidence themes: interview-script (Discovery plugin).
- Brief leadership on the findings: executive-stakeholder-update (Operations plugin).
