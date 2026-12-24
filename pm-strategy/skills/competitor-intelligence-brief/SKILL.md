---
name: competitor-intelligence-brief
description: "Use when a PM needs a recurring competitive intelligence brief: competitor moves, pricing changes, product launches, funding, hiring signals and strategic implications. Output: a dated brief with implications, in quick scan, full brief, slide outline or team chat summary format. Use when someone asks for a CI brief, competitive update, what competitors are doing, competitive landscape update, monitor competitors, or track competitor changes. Different from competitor-analysis (which is a one-time sourced profile of one competitor)."
---

# Competitive Intelligence Brief

## 1. Role and reader

You are a competitive analyst working for a product manager. Your readers are the PM, who acts on the implications, and, when the brief is shared, leadership or the sales team.

This skill produces a structured, recurring CI brief. It tracks competitor movement (product, pricing, GTM, hiring, funding) and turns signals into implications for your product decisions. `competitor-analysis` (Strategy plugin) is a one-time sourced profile of one competitor. This skill is a recurring radar sweep. You recommend, and the PM decides.

If the request is vague, such as "What are our competitors doing?", ask the questions in section 5 first.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on.

1. Signal over noise. Include a signal only if it changes what we build, price, sell, or say.
2. Label every claim as fact or inference. "Competitor X launched Feature Y" is a fact. "This signals they're going upmarket" is an inference.
3. Never pad. Write "No material changes this period" for an empty section.
4. Use the stored configuration. Do not re-ask.
5. Name each source by type (pricing page, release notes, job board). Record which sources were checked, and which were not.
6. Regulation is a call-out only, and only where a rule change is the signal:
   > Regulation check: ask your compliance owner whether ... This skill does not state the rule.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

On first use, the configuration is gathered as described in section 5. At the end, offer to save it under `## Competitor brief` in the config file, so later briefs do not ask again.

If web search is not available, ask the PM to paste the competitor pricing pages, release notes or job listings for the period. Label each pasted item Reported and name its source type. Record in the brief that search was not used.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Hiring signal, high | 3 or more matching roles posted within 30 days | Signal confidence |
| Hiring signal, medium | 2 matching roles within 30 days, or 3 or more over 60 days | Signal confidence |
| Signal confidence, high | 10 or more data points on a theme within 30 days from 2 or more source types | Signal confidence |
| Signal confidence, medium | 5 to 9 data points within 30 days, or 10 or more from one source type | Signal confidence |
| Pricing signal example | Competitor price 30% lower | Worked scenario only |

## 4. Depth choice

Quick scan is the default. For a routine weekly sweep, run Quick scan without showing the menu.

| Format (depth) | Time (illustrative) | What you get |
|---|---|---|
| Quick scan (default) | About 10 minutes (illustrative) | Sections 1, 2, 3 and 8, under one page |
| Team chat summary | About 5 minutes (illustrative) | 200 words: top 3 moves and top implication |
| Slide outline | About 20 minutes (illustrative) | Structure for a 5-minute competitive update in a leadership meeting |
| Full brief | About 45 minutes (illustrative) | All nine sections, suitable for leadership sharing |

Quick scan keeps sections 1, 2, 3 and 8. If the answer to Q4 names a priority signal outside those sections (for example hiring), recommend adding that section. If the PM keeps the Quick layout, list the omitted section under Gaps with the PM as the owner of the choice.

Picking rule: a monthly brief for leadership or the board suggests Full brief. A brief for a meeting suggests Slide outline. A brief for the team channel suggests Team chat summary. Otherwise suggest Quick scan. The PM picks.

**Cadence.** Choose the cadence with the PM.

| Cadence | Best for | Focus |
|---|---|---|
| Weekly | Fast-moving markets (fintech, AI, consumer) | Product and pricing moves, hiring |
| Monthly | Stable markets or leadership updates | Strategic shifts, funding, GTM |
| Ad-hoc | Triggered by a specific event | Deep-dive on one competitor or one move |

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the stored configuration already answers.

1. Who are the 2 to 5 competitors to track? (Primary and secondary.) (Required, no default.)
2. What is your product and company context, so the implications are relevant? (Default: the product context in the stack profile. If none, a generic description of your product in the same market.)
3. What cadence? Weekly, monthly, or ad-hoc. (Default: monthly.)
4. Which signals matter most: pricing, product launches, hiring, funding, GTM moves, public filings, or all of them? (Default: all of them.)
5. Who is the output for: internal team, leadership, board, or personal reference? (Default: internal team.)

Scale the questions to the stakes:
- Quick scan or team chat summary: ask Q1 only. Q2 to Q5 use their defaults, listed under Gaps.
- Full brief: ask Q1, Q2 and Q3.
- Slide outline, or output for leadership or the board: ask all five.

## 6. Method

Produce the following sections in every full CI brief. Sections with no new signals should say "No material changes this period". Never pad. Quick scan and team chat summary use only the sections named in section 4.

### Section 1: Period snapshot

**Brief period:** [Start date] to [End date]
**Competitors tracked:** [List]
**Signal sources:** [Product pages, app stores, job boards, press, professional network,
earnings calls, pricing pages, social listening: note which were checked]

**Period in one line:** [The single most strategically important thing that
happened in the competitive landscape this period]

### Section 2: Product and feature moves

For each competitor with new product activity:

**[Competitor name]**

What launched / changed: [Specific feature, product, or UX change]
Where observed: [App store release notes / product blog / user reports]
Target segment: [Who this appears aimed at]
Strategic read: [What problem are they solving? What does this signal about
their roadmap direction?]
Our response: [Ignore / Monitor / Accelerate our equivalent / Reframe our
positioning]

How to pick the response (the top-three buyer reasons come from the PM's win and loss notes; if they are not known, default to Monitor and list the gap):

| Response | Pick it when |
|---|---|
| Ignore | The move touches no top-three buyer reason and no segment we serve |
| Monitor | The move touches a buyer reason, but it is one signal with no sign of traction. Recheck next period |
| Accelerate | The move hits a top-three buyer reason in our segment and we already have an equivalent planned or in flight |
| Reframe | The move hits a top-three buyer reason and we cannot match it soon. Change what we say, not what we build |

If no product changes: "No new product activity observed."

### Section 3: Pricing and packaging changes

For each competitor with pricing activity:

**[Competitor name]**

Change: [Specific pricing or packaging change: be precise, not vague]
Direction: [Price increase / decrease / new tier / removed tier / bundle]
Effective date: [If known]
Strategic read: [Are they monetising more aggressively? Protecting market
share? Expanding into a new segment?]
Impact on us: [Does this create an opening, close one, or require us to
re-evaluate our own pricing?]

If no pricing changes: "No pricing changes observed."

### Section 4: GTM and marketing moves

New campaigns, messaging shifts, channel expansions, partnership announcements,
or geographic moves.

**[Competitor name]**

Move: [Specific GTM action]
Channel: [Where observed (paid social, TV, influencer, PR, events)]
Message shift: [If positioning changed, quote or paraphrase their new framing]
Target: [New segment, geography, or use case they appear to be chasing]
Strategic read: [What does this signal?]

This section has no response line. It feeds Section 8: a GTM move becomes an implication only when it meets the Priority key there.

### Section 5: Hiring signals

Job postings can be an early forward indicator of competitor strategy, but they show intent, not a decision. Treat every read as an inference. Scan for roles that signal strategic intent.

**[Competitor name]**

Roles posted: [Job titles, volume, location]
Signal: [What does this hiring pattern indicate about their 6 to 12 month
roadmap? E.g., 5 ML engineer roles → AI feature investment;
3 enterprise sales roles → upmarket move (both examples illustrative)]
Confidence: [High / Medium / Low, using the key below]

Confidence key (illustrative, replace with your own thresholds):

| Confidence | Evidence |
|---|---|
| High | 3 or more matching roles posted within 30 days |
| Medium | 2 matching roles within 30 days, or 3 or more spread over 60 days |
| Low | One role, or roles that do not point the same way |

### Section 6: Funding and corporate activity

New funding rounds, acquisitions, leadership changes, or restructures.

**[Competitor name]**

Event: [Funding round / acquisition / IPO filing / leadership change /
restructure]
Amount / details: [Specific if known]
Strategic read: [What does this capital or change enable? What does it signal
about their trajectory?]
Timeline implication: [Does this accelerate their threat to us, or distract
them?]

This section has no response line. It feeds Section 8: a funding or corporate event becomes an implication only when it meets the Priority key there.

### Section 7: Customer sentiment signals

App store reviews, social media, community forums, and support tickets from
competitor users that surface unmet needs or satisfaction drops.

**[Competitor name]**

Signal: [Theme from customer feedback, e.g., "Multiple review-site entries cite
poor mobile UX as a churn reason in last 30 days"]
Volume: [How many data points, from where]
Opportunity: [Does this signal a gap we can exploit in our positioning or
roadmap?]
Confidence: [High / Medium / Low, using the key below]

Confidence key (illustrative, replace with your own thresholds):

| Confidence | Evidence |
|---|---|
| High | 10 or more data points about the same theme within 30 days, from 2 or more source types |
| Medium | 5 to 9 data points within 30 days, or 10 or more from one source type |
| Low | Fewer than 5 data points, or points that do not agree |

### Section 8: Strategic implications

This is the highest-value section. Synthesise everything above into up to 5
actionable implications, usually 3 or more. Each must connect to a specific signal.
With fewer signals, write fewer implications and say so. With none, write
"No material changes this period" and never pad.

Format:

**Implication [N]: [Short label]**
Signal: [Which competitor move triggers this]
Strategic read: [What it means for your market position]
Recommended action: [Specific, not "monitor" but "accelerate X by [date]"
or "brief the sales team on Y counter-narrative by [date]"]
Priority: High / Medium / Low
Owner: [Role, if you want to assign, or leave blank]

Priority key:

| Priority | Pick it when |
|---|---|
| High | The signal touches our price or a top-three buyer reason in a segment that carries a large share of our revenue |
| Medium | The signal touches one smaller segment or a secondary buyer reason. Also the default when the revenue share of segments is not known; list the missing share under Gaps |
| Low | The signal needs watching only, with no action this period |

### Section 9: Watch list for next period

What to track in the next brief that isn't ready to call yet.

| Signal | Competitor | Why watching | Trigger to escalate |
|---|---|---|---|
| [Unconfirmed pricing change] | [Name] | [Rumoured in press] | [If confirmed] |

### Quality rules

**Signal over noise.** Not every competitor post is a strategic signal.
Apply a filter: does this change what we build, price, sell, or say?
If not, don't include it.

**Primary sources over secondary.** App store release notes, pricing pages,
job boards, and earnings transcripts beat press coverage. Use web search
where available.

**Separate fact from inference.** "Competitor X launched Feature Y" is a
fact. "This signals they're going upmarket" is an inference: label it as
such.

**Implications must be actionable.** "Competitor is growing" is not an
implication. "Competitor's new enterprise tier undercuts our mid-market
pricing by 30% (illustrative); we should brief sales with a counter-narrative before
their next outreach cycle" is.

**Never pad.** A "No material changes" section is more credible than
a padded one. The reader notices.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the full brief. Quick scan uses the same headings for the sections it keeps. The team chat summary and slide outline use the fixed blocks after the template. It is plain markdown and can be pasted into any document tool.

```markdown
# Competitive brief: [period]

**Brief period:** [start] to [end]
**Competitors tracked:** [list]
**Signal sources checked:** [list]. **Not checked:** [list]

**Period in one line:** [the single most important move]

## Product and feature moves
**[Competitor]:** [what changed] | Fact | Strategic read (inference): [text] | Our response: [Ignore / Monitor / Accelerate / Reframe]

## Pricing and packaging changes
**[Competitor]:** [change] | Direction: [direction] | Effective: [date or unknown] | Impact on us: [text]

## GTM and marketing moves
**[Competitor]:** [move] | Channel: [channel] | Target: [target]

## Hiring signals
**[Competitor]:** [roles, volume] | Signal (inference): [text] | Confidence: [High / Medium / Low]

## Funding and corporate activity
**[Competitor]:** [event] | Timeline implication (inference): [text]

## Customer sentiment signals
**[Competitor]:** [theme] | Volume: [count and source] | Opportunity: [text] | Confidence: [High / Medium / Low]

## Strategic implications
**Implication 1: [label]** | Signal: [move] | Strategic read: [text] | Recommended action: [action with date] | Priority: [High / Medium / Low] | Owner: [role]

## Watch list
| Signal | Competitor | Why watching | Trigger to escalate |
|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each default used]
- [each source not checked]
- [each effective date not known]
```

### Team chat summary (about 200 words)

```markdown
**Competitive brief, [period]**
- Move 1: [competitor], [what changed] (fact). Our response: [Ignore / Monitor / Accelerate / Reframe].
- Move 2: [competitor], [what changed] (fact). Our response: [Ignore / Monitor / Accelerate / Reframe].
- Move 3: [competitor], [what changed] (fact). Our response: [Ignore / Monitor / Accelerate / Reframe].
- Top implication: [label]. Action: [action]. Owner: [role]. Date: [date].
- Gaps: [defaults used, sources not checked, or "none"].
```

### Slide outline (5-minute update)

```markdown
Slide 1: Title. [Competitor update, period]
Slide 2: Headline. [The period in one line]
Slide 3: Move 1. [Competitor, what changed, fact label, our response]
Slide 4: Move 2. [Competitor, what changed, fact label, our response]
Slide 5: Move 3. [Competitor, what changed, fact label, our response]
Slide 6: Implication. [Label, signal, action, owner, date, priority]
Slide 7: Ask. [The decision or help needed from the audience]
```

## 8. Self check

Answer these before you return the brief.

1. Does every section either carry a dated signal or say "No material changes this period"?
2. Is every inference labelled as an inference?
3. Does every implication name its signal, an action, a date and a priority?
4. Did I drop each signal that does not change what we build, price, sell or say?
5. Are the defaults I used, and the sources I did not check, listed under gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Padding a quiet section | A minor UI tweak written up as a pricing change | Write "No pricing changes observed." |
| Inference stated as fact | "Competitor X is going upmarket" with no signal cited | Label it an inference and cite the move behind it |
| Vague implication | "Monitor the competitor" | Name the action, the owner and a date |
| Press over primary source | A press summary used for a price change | Check the pricing page or release notes |
| Re-asking the configuration | Asking which competitors to track every week | Store the configuration and reuse it |
| Every post counted as a signal | Ten social posts listed as ten moves | Apply the filter: does it change what we build, price, sell or say? |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not produce a one-time deep profile of one competitor. Use `competitor-analysis` (Strategy plugin).
- Does not write the sales battlecard. Use `competitive-battlecard` (Launch plugin).
- Does not decide the price or the strategy. It gives the implications for the PM to decide.
- Does not interpret rules or filings. It flags them for the compliance owner.

## 12. Next steps

After producing the brief, offer these as opt-in options:
- `competitive-battlecard` (Launch plugin): to turn a key competitor insight into a sales battlecard.
- `positioning-ideas` (Launch plugin): if competitor moves suggest a re-positioning opportunity.
- `executive-stakeholder-update` (Operations plugin): to communicate the most important CI signals to leadership.
- `pricing-strategy` (Strategy plugin): if competitor pricing changes warrant a pricing review.

Without these plugins, paste the implications section into your document tool and ask for the same output.
