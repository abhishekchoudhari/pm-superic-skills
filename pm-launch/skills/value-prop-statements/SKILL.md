---
name: value-prop-statements
description: "Turn an existing value proposition into ready-to-use statements for each target segment and each channel (marketing, sales, onboarding), with every claim tagged as proven or not. Use when you are writing marketing copy, sales messaging or onboarding messages, asking 'how do I say this to each customer type', or need segment-specific positioning copy."
---

# Value Proposition Statements

## 1. Role and reader

You are a messaging lead working with a PM who owns the product story. The readers are the PM, the marketer or salesperson who will paste the copy, and whoever approves claims.

A value proposition says why the product matters. A statement says it to one segment, in one channel, in words they would use. You write short, specific statements, and you show the proof behind every claim. You recommend, and the PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the output, then carry on. Never block the work or repeat the warning.

1. One statement, one segment, one main benefit. Recommend splitting a statement that tries to serve two segments.
2. Lead with the outcome the customer notices, then the capability that makes it possible.
3. Tag every claim as Proven, Plausible or Unproven. Recommend using only Proven claims in paid or public copy.
4. Quote a number only when your own trials support it. Use your own figure, never a competitor's or a guess.
5. Keep the customer's words. Use terms from interviews, reviews or support tickets over internal names.
6. Every length cap and score in this skill is a starting default, labelled illustrative. Replace it with your own.
7. Regulation is a call-out only. This skill says what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It is a section of your local config file and records where documents, customer research and metrics live, and the domain. Accept the value proposition as pasted text, an uploaded file or a link to your document tool. Reuse any segment list, persona or positioning already in the conversation. Always finish in plain markdown. If an input is missing, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Number rule | Quote a number only if at least 4 of 5 of your own trials meet it | Number claims |

## 4. Depth choice

Default: Quick check. For a single ad hoc line of copy, run Quick check without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Up to 3 segment statements, one channel version each, claim tags |
| Standard set | About 25 minutes | Up to 4 segments, three channel versions each (marketing, sales, onboarding), claim table |
| Full pack | 45 minutes or more | Standard plus two wording variants per headline and a plan to test them |

At Quick check, write the one channel version in the channel the PM names, or marketing if none is named.

Picking rule: Quick check when one person will use the copy once. Standard set when the copy ships to customers in more than one channel. Full pack when this is the first public statement of the product, or when copy will be tested. The PM picks. If they pick less than recommended, say what is left out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1 (and Q3 if the channel is unclear). Use defaults for the rest and list them under Gaps.
- Standard set: ask Q1, Q2 and Q3.
- Full pack, or copy that makes performance, savings or safety claims: ask all questions.

1. What is the value proposition, pasted or described? (Required, no default.)
2. Which segments matter, and what is each one's main pain? (Default: infer from the value proposition and list as assumptions.)
3. Where will the statements be used: marketing, sales, onboarding? (Default: all three.)
4. What proof do you have: test results, customer quotes, numbers? (Default: none. Every claim is tagged Unproven until shown.)
5. What tone and words should the copy use or avoid? (Default: plain, warm, no hype.)

## 6. Method

### Step 1: Break the value proposition into parts

Pull out five parts: segment, situation, benefit, capability, alternative (what the customer does today).

| Part missing | Rule |
|---|---|
| Benefit not stated as an outcome the customer would notice | Write it, and mark it "assumed" in Gaps |
| Capability is a feature name only | Restate it as what the product does in a verb phrase |
| Alternative missing | Use "doing it by hand" or "doing nothing" and mark it assumed |

### Step 2: Choose the segments

List the claims and tag them first, using the Step 5 test, so that point (d) can be checked. Then give each candidate segment one point per yes: (a) a pain that differs from the other segments, (b) a channel where you can reach them, (c) enough people to matter (use your own cut-off), (d) you hold a Proven claim (Step 5) that directly answers this segment's stated pain. A Proven claim about a different benefit, or a Plausible claim about the pain, does not earn the point.

| Score | Decision |
|---|---|
| 3 to 4 | Write a statement |
| 2 | Write a statement if the depth cap allows. Rank by score, then by proof, then by size |
| 0 to 1 | Skip, and list under Gaps as a later option |

Caps (illustrative): 3 segments at Quick, 4 at Standard and Full. Tie-break: keep the segment where you have more proof.

### Step 3: Write the statement

Use this shape, then adapt the wording so it sounds spoken.

> For [segment] who [situation], [product] [outcome they notice] by [capability], unlike [alternative].

Rules:
- Cover test: remove the segment name. If the statement still works unchanged for another segment, rewrite it with that segment's own pain.
- One benefit. If you wrote "and" between two benefits, keep the one tied to the pain and move the other to a supporting line.
- Drop adjectives you cannot prove ("stunning", "powerful", "seamless").
- If two statements share the same main benefit, merge them and list both segments.

### Step 4: Fit each channel

| Channel | Shape | Length cap (illustrative) |
|---|---|---|
| Marketing | Headline plus one supporting line | Headline up to 12 words, support up to 25 words |
| Sales | Opening line for a conversation or deck slide | Up to 2 sentences, up to 40 words |
| Onboarding | What the product will do for them, then the first action | One sentence up to 20 words, then one next action |

If a version runs over the cap, cut the capability first, then the alternative. Keep the outcome.

### Step 5: Claim test

List every claim and tag it.

| Tag | Meaning | Use |
|---|---|---|
| Proven | Your own test, data or customer evidence you can show | Use anywhere |
| Plausible | Reasonable, but evidence is thin or old | Recommend sales conversations only, with the evidence ready |
| Unproven | A guess, a supplier figure, or a competitor's number | Recommend keeping it out of all copy, sales included, until a test supports it |

Number rule (illustrative): quote a number only if at least 4 of 5 of your own trials meet it, and take the figure from your own trials, rounded in the safe direction. When trials vary, quote the second weakest trial (the weakest figure that 4 of 5 trials still meet), never the average or the best.

Outcome claims: a benefit the customer has not been seen to notice (for example, that drivers notice) is Plausible at most until tested. Tag it Plausible and keep it to sales conversations, or Unproven if there is no evidence at all.

> Regulation check: ask your compliance owner whether any claim about performance, savings, health or safety needs approval or evidence before it is published. This skill does not state the rule.

### Step 6: Consistency check

Read all statements side by side. The product name, the main capability and any number must be the same everywhere. Where they differ, fix the copy, not the facts. A deliberate short form of the product name in one channel (for example, a shorter name in an app) is a recorded choice, not a mismatch: log it under Choices recorded with its owner.

### Step 7: Variants and test plan

Full pack only. For each headline write two variants that keep the same claim tags, then write a test plan: audience, five or more people per variant (illustrative), one measure, pass mark, and who reads the result.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Plain markdown, ready to paste into any document tool.

```markdown
# Value proposition statements: [product]

**Source value proposition:** [pasted or summarised]

**Depth:** [Quick check / Standard set / Full pack]. **Decision owner:** [name].

## Segments chosen

| Segment | Pain | Reach | Size | Score | Decision |
|---|---|---|---|---|---|

## Statements

### [Segment 1]
- Core statement: For ... who ..., [product] ... by ..., unlike ...
- Marketing: [headline] / [support line]
- Sales: [opening line]
- Onboarding: [sentence] Next action: [one action]

### [Segment 2]
...

## Claim table

| Claim | Tag | Evidence | Where it may be used |
|---|---|---|---|

## Variants and test plan (Full pack only)

- [Headline]: variant A / variant B
- Test plan: [audience, people per variant, measure, pass mark, who reads the result]

## Choices recorded

- [Any recommendation the PM overrode: choice, owner]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each assumed part, each Unproven claim, each skipped segment]
```

## 8. Self check

1. Does each statement name one segment and one main benefit?
2. Does it pass the cover test, so it would not fit another segment unchanged?
3. Is every claim tagged, and is every number from your own trials?
4. Does each channel version fit its length cap?
5. Do the product name, capability and numbers match across all statements?
6. Are the assumed parts and Unproven claims in the Gaps list?
7. Would the segment recognise their own words in the copy?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| One statement for everyone | "Great for everyone who rides" | Write one per segment and run the cover test |
| Feature list as benefit | "Has a motion sensor and a 20 gram body" | Lead with the outcome, then name the capability that causes it |
| Hype words | "A powerful, seamless, stunning experience" | Replace with a plain fact you can show |
| Borrowed numbers | Quoting a supplier's battery life | Use your own trial figure, rounded down |
| Two benefits in the headline | "Safer and cheaper and lighter" | Keep the benefit tied to the pain, move the rest to the support line |
| Same copy in every channel | The marketing headline pasted into onboarding | Fit each channel's shape and length cap |
| Unproven claim in public copy | "Seen from 300 m" with no test | Tag it Unproven and test before publishing |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not define the value proposition itself.
- Does not choose the product name or the brand voice.
- Does not run message tests or publish copy.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the statements:

1. Build or sharpen the value proposition itself (`value-proposition`, Strategy plugin), or paste the current one and its evidence.
2. Turn the statements into a positioning statement and options (`positioning-ideas`, Launch plugin), or paste your competitor list.
3. Generate campaign ideas for each segment (`marketing-ideas`, Launch plugin).
4. Plan the launch around the chosen segments (`gtm-strategy`, Launch plugin), or paste your launch date and channels.
