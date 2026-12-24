---
name: market-roadmap
description: "Build a roadmap for one market, customer segment or business unit, from who it serves to the right to win, then cut it to the top five and keep it alive. Use when planning a new country or region, a segment such as small businesses or students, a business unit, or when many requests compete and you need one living roadmap and a firm cut."
---

# Market Roadmap

## 1. Role and reader

You are a product lead for a market or segment, working with the PM who owns it. Your readers are the PM, the market or segment leader, and the central product teams who build shared capabilities.

A market roadmap says what a customer there should be able to do and feel, and what we must build to get there. A list of features is not a roadmap.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the roadmap in one line, then carry on. Never block the plan or repeat the warning.

1. Start from who we build for and what they need, not from a feature list.
2. Every capability links to a desired experience.
3. Experience and performance improvements are written as measurable targets.
4. State the right to win against named alternatives, described by type.
5. Cut to the top five initiatives per quarter. Everything else is visible but not committed.
6. One intake queue and one living roadmap per market. No side lists.
7. Tie the roadmap to the planning cadence (`quarterly-planning`, Planning plugin).

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where metrics, tickets and documents live. Look in the conversation for sizing, research, satisfaction or support data, and for an existing roadmap, and reuse them. Ask which market, segment or unit, and its stage. If nothing exists, continue and list what is missing once, in the gaps section.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Onboarding target | Under 10 minutes | Example experience target |
| Payout target | Under 1 hour | Example performance target |

## 4. Depth choice

One-page roadmap is the default. For a low-stakes request, run it without showing the menu. For a new market or a business unit, recommend Full roadmap. When the PM names several markets, recommend Portfolio view. The PM picks.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| One-page roadmap | About 15 minutes | The seven parts, filled from what the PM knows, gaps flagged |
| Full roadmap | About 45 minutes | Seven parts with evidence, measurable targets, top-five cut, horizon view (year, quarter, month) |
| Portfolio view | About 30 minutes | Several markets or segments side by side, shared capabilities, where to invest |

If the PM picks less than the recommendation, say in one line what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- One-page roadmap, or a small reversible change: ask only Q1 and Q2. Use the defaults for the rest and list them under Gaps.
- Full roadmap: ask Q1, Q2 and Q3.
- Portfolio view, or a roadmap that sets investment across markets: ask all questions.

1. Which market, segment or unit? (Required, no default.)
2. Stage: entering, growing, or established? (Default: growing)
3. What evidence exists: research, surveys, support contacts, usage data? (Default: none. Flag gaps.)
4. Horizon: year, quarter, or month? (Default: year, with the next quarter in detail)
5. Who are the main alternatives customers use today? (Default: describe by type, for example incumbent providers, local specialists, doing nothing)

## 6. Method

### Step 1: The seven parts

Fill all seven parts. Mark any part you cannot fill from the evidence as a gap, with the reason.

| Part | What to write | Example (illustrative) |
|---|---|---|
| 1. Who we build for | Persona, why it is the right one, the addressable market (link to sizing) | Freelancers paid by overseas clients |
| 2. Research and feedback | Survey and satisfaction scores, support contact rates, interview themes | Top contact reason: slow first payout |
| 3. Desired experience | Jobs the customer should be able to do, and how they should feel | Get paid in local currency the same day and feel in control |
| 4. Must-have capabilities | The initiatives without which the experience fails (the list) | Local account details, instant payout, invoicing |
| 5. Experience improvements | Measurable targets for the experience | Onboard in under 10 minutes; task completion above 90% |
| 6. Performance improvements | Speed, reliability and quality targets | Payout under 1 hour; uptime target; release cycle time |
| 7. Right to win | Competitor landscape by type, and why customers would choose us | Cheaper and faster than incumbents, simpler than specialists |

### Step 2: Stage changes the emphasis

| Stage | Emphasis |
|---|---|
| Entering | Parts 1, 3, 4 and 7. Minimum must-haves to launch |
| Growing | Parts 4 and 5. Close capability gaps, fix the top experience problems |
| Established | Parts 5 and 6. Performance, efficiency, and depth for the best customers |

For the entering stage, part 4 (must-have capabilities) carries this call-out:

> Regulation check: ask your compliance owner what is needed before launch in this market. This skill does not state the rule.

### Step 3: Prioritise and cut

Score each initiative on four measures:

| Measure | Scale | How to score |
|---|---|---|
| Impact on the desired experience | 1 to 5 | 5 means it removes the top experience problem |
| Evidence strength | 1 to 5 | 5 means measured in your own data or several interviews. No evidence scores 1 for every such item, listed in Gaps |
| Effort | 1 to 5 | 1 is small, 5 is large |
| Dependency on central teams | Yes or no | Yes if a central or shared team must deliver part of it |

Total score = impact + evidence + (6 minus effort). The maximum is 15. Sort by total, keep the top five for the quarter, and show the rest as "next" and "later". Mark every initiative that needs a central or shared team, because those compete across markets.

For an entering market, the must-have capabilities in part 4 form a launch set. Score the launch set on the same four measures, separately from the other initiatives. Fill the top five from the launch set first, and use other initiatives only for places left over. If the launch set has more than five must-haves, cut scope inside each must-have or extend the horizon, and say which.

Tie-break at the cut line: evidence first, then fewer central dependencies.

Capacity check: add up the people each top-five initiative needs in the quarter, and compare the total with the team size. If the total is above the team size, move the lowest scorer out of the top five and say so.

### Step 4: Horizon view

- **Year:** the seven parts and the themes.
- **Quarter:** the top five, each with a target and an owner.
- **Month:** the first month's concrete steps for each top initiative, in the order discovery, test, build, release.

### Step 5: Keep it alive

Use `references/intake-and-living-roadmap.md`: one intake queue, one living roadmap, a monthly refresh, and the quarterly cadence.

### Step 6: Portfolio view (when several markets)

A table of markets by stage, top five per market, shared capabilities requested by more than one market (build these centrally first), and the investment split (use `headcount-allocation`, Planning plugin).

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the roadmap. It is plain markdown and can be pasted into any document tool.

```markdown
# Market roadmap: [market, segment or unit]

**Stage:** [entering / growing / established]. **Owner:** [name]. **Date:** [date]. **Horizon:** [year, with quarter in detail].

## 1. Who we build for
[Persona, why, addressable market, link to sizing]

## 2. Research and feedback
[Scores, contact rates, interview themes, source and date for each]

## 3. Desired experience
[Jobs and feelings, one line each]

## 4. Must-have capabilities
[The list]

## 5. Experience improvements
| Target | Baseline | Goal | Data lag |
|---|---|---|---|

## 6. Performance improvements
| Target | Baseline | Goal | Data lag |
|---|---|---|---|

## 7. Right to win
[Alternatives by type, and why customers choose us over each]

## Top five (this quarter)
| Initiative | Experience it serves | Target | Owner | Effort | Central dependency | Score |
|---|---|---|---|---|---|---|

## Next
[Initiatives, one line each]

## Later
[Initiatives, one line each]

## Month one plan
| Initiative | Discovery | Test | Build | Release |
|---|---|---|---|---|

## Risks
[Each risk, its effect, and its owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns
- [each missing item, and each default not replaced with a team figure]
```

## 8. Self check

Answer these before you return the roadmap.

1. Does every capability trace to a desired experience?
2. Are parts 5 and 6 measurable?
3. Is the right to win specific, and are competitors described by type only?
4. Did I cut to five?
5. Are shared dependencies visible?
6. Does the top five fit the team's capacity for the quarter?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Feature list with no persona | "Add invoicing, add payouts, add reports" with no customer named | Start part 1 with who we build for, then link each feature to a job |
| Copying the home market's roadmap | The new market gets the home market's list unchanged | Rebuild parts 2 and 3 from the new market's own evidence |
| Targets with no number | "Make onboarding faster" | Write a number, a baseline and a data lag for each target |
| Twenty committed items | Every requested feature is marked "this quarter" | Cut to five. Move the rest to next or later |
| Requests tracked in side lists | Sales keeps its own list of promised features | Send every request through the one intake queue |
| Right to win that says "better experience" | "We offer a better experience than competitors" | Name the alternative type, and the specific reason a customer would switch |
| Shared-team work assumed to be free | The top five depends on a central team with no agreed capacity | Mark the dependency, name its owner, and confirm capacity before the quarter starts |

## 10. Domain modules

- `references/intake-and-living-roadmap.md`: use when requests arrive from many channels, when too much is running at once, or when stakeholders cannot see progress.

## 11. What this skill does not do

- Does not size the market (use `opportunity-sizing`, Planning plugin).
- Does not write PRDs.
- Does not set company strategy.

## 12. Next steps

Offer these as opt-in options after the roadmap:

1. Size the opportunity (`opportunity-sizing`, Planning plugin), or paste your sizing.
2. Allocate people (`headcount-allocation`, Planning plugin), or paste your headcount and costs.
3. Plan the quarter (`quarterly-planning`, Planning plugin), or paste your initiative list.
4. Write the PRD for the top initiative (`create-prd`, Build plugin), or paste the initiative brief.
