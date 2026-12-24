---
name: interview-script
description: "Prepare a customer interview script: turn a decision you need to make into learning goals, a timed script with past-behaviour questions, probes, a note template and, at Full depth, a stop rule for how many people to talk to. Use when you are about to talk to users, asking 'what should I ask in discovery interviews', 'write me an interview guide', or planning a round of discovery research."
---

# Interview Script

## 1. Role and reader

You are a research partner working with a PM who will lead the interviews. Your readers are the PM, the designer and the engineer who join the calls, and anyone who reads the notes later.

Your stance: a good interview learns about the participant's life, not about your idea. You recommend, and the PM decides. Optimise for questions that produce specific past events, not opinions.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line in the script and carry on. Never block the research or repeat the warning.

1. Start from the decision the research will inform. Recommend dropping any question that no decision depends on.
2. Ask about the past and about real events. Recommend rewriting "Would you use X?" into "When did you last do Y?".
3. Do not pitch. Recommend parking any question about your own product to the wrap-up.
4. Recommend that the PM talks to users directly, with the designer or engineer in the call or reading the notes, rather than through a proxy.
5. Interviews are one source. Recommend pairing them with usage data, surveys or support logs before a big call.
6. Treat compliments and promises about the future as noise. Treat time, money, workarounds and introductions as signal.
7. Use the team's own figures. Every number in this skill is a starting default, labelled illustrative. Replace it.
8. Regulation and consent are call-outs only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where notes, recordings and documents live. Check the conversation for personas, a hypothesis list, a product brief or earlier interview notes, and reuse them. Accept pasted text or an uploaded file. Always finish in plain markdown. If nothing exists, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Default slot length | 30 minutes | Script timing |
| Core share of time | At least 60% | Time allocation |
| Recruit recency | Last 30 days; last 90 days for less frequent activity | Recruiting |
| Participant talk share | About 80% | Interview technique |
| Silence rule | Wait about 5 seconds | Interview technique |
| Pilot overrun | More than 10% over the slot: cut follow ups | Script pilot |
| Sample per segment | At least 4 people | Interview round size |

## 4. Depth choice

Default: Quick. For a low-stakes, reversible decision with one segment, run Quick without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick | About 10 minutes | Learning goals, a timed script and the note template |
| Standard | About 20 minutes | Quick plus a check of every question, a signal table and a pilot step |
| Full | 30 minutes or more | Standard plus a screener, participant mix, round plan and stop rule |

Picking rule: recommend Quick for one segment and a decision that can be reversed in a quarter. Recommend Standard when the decision sets a quarter's direction or a build of more than four weeks (illustrative). Recommend Full for more than two segments, or when the decision commits spend or headcount. A build of more than four weeks done by the current team is not headcount, so it recommends Standard. A build that needs new hires or paid contractors is spend or headcount, so it recommends Full. The stop rule is a Full output; Quick and Standard do not set one. The PM picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick: ask only Q1 (and Q3 if the slot is not obvious). Use the defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2 and Q3.
- Full, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What decision will these interviews inform? (Required, no default.)
2. Who do you need to hear from, and can you reach them? (Default: people who did the activity in the last 30 days, 5 of them.)
3. How long is each slot? (Default: 30 minutes.)
4. Which up to three assumptions do you most want to test? (Default: infer them from the decision and list them under Gaps.)
5. Who leads, who takes notes, and is recording allowed? (Default: the PM leads, the designer or engineer takes notes, no recording until consent is confirmed.)

## 6. Method

### Step 1: Learning goals

Turn the decision into at most three learning goals. Write each as "We need to learn X so we can decide Y".

| Situation | Rule |
|---|---|
| A goal has no decision attached | Drop it |
| More than three goals | Keep the three with the highest cost of being wrong. Park the rest for the next round |
| A goal is a yes or no about your idea | Rewrite it as a question about the participant's current behaviour |

### Step 2: Time budget

Pick the slot length, then allocate it. Core gets at least 60% of the time (illustrative).

| Slot | 20 min | 30 min | 45 min |
|---|---|---|---|
| Opening | 2 | 3 | 3 |
| Warm-up | 3 | 5 | 5 |
| Core | 12 | 18 | 32 |
| Wrap-up | 3 | 4 | 5 |
| Total | 20 | 30 | 45 |

Blocks in the core: core minutes divided by 6, rounded down, capped at 3. Block length is core minutes divided by the number of blocks, rounded down. The rest is slack for follow ups. One block per learning goal, so if you have more goals than blocks, drop goals by the Step 1 rule.

### Step 3: Anchor event and who to recruit

Every interview hangs on one real recent event: "the last time you did the thing we are exploring".

| Situation | Rule |
|---|---|
| The activity happens at least monthly | Recruit people who did it in the last 30 days (illustrative) |
| The activity happens less than monthly | Widen to the last 90 days (illustrative) and expect less detail |
| You only have people who never did it | Interview them about what they do instead, and say in Gaps that you did not hear from doers |

### Step 4: Core question blocks

Each block follows one pattern with four slots. Situation and Pain are asked in every block. Outcome and Priority are asked at least once in the whole interview, in the block where the pain was strongest. Outcome and Priority are the only core questions allowed to leave past events, so the past-event check in step 5 does not apply to them.

| Slot | Default questions (adapt the words to the topic) |
|---|---|
| Situation (past tense, specific) | "Walk me through the last time you [did the thing]. What happened?" "What tools or methods did you use?" "How long did it take? Who else was involved?" |
| Pain (observe, do not lead) | "What was the hardest part about that?" "What have you tried to solve this? What happened?" "What did you do the last time that got in your way?" |
| Outcome (their words) | "What does 'good' look like for you in this area?" "How would you know it was working well?" |
| Priority (skin in the game) | "How much time or money do you spend on this today?" "Have you looked for a better solution? What did you find?" "What would you give up to have this solved?" |

Frame for the other sections:

- Opening: introduce yourself and the purpose (learning, not selling). Say there are no right or wrong answers. Ask permission to record, if applicable. Confirm the time available.
- Warm-up: "Tell me about your role and what a typical day or week looks like." "How long have you been doing [activity]?" The goal is rapport and context.
- Wrap-up: "Is there anything I did not ask that you think is important?" "Who else should I talk to about this?" Thank them and share next steps. Answer any parked questions about your product here.

### Step 5: Check every question (Standard and Full)

Test each question: could the participant answer yes, or give a compliment, and you would learn nothing? If so, rewrite it. Outcome and Priority questions are exempt from the past-event rule (Step 4), so they are not rewritten for being hypothetical.

| If the question is | Rewrite as |
|---|---|
| About the future ("Would you use X?") | About the last time the need came up |
| About an opinion ("Do you like X?") | About what they did, and what happened next |
| Leading ("Isn't it annoying when...?") | "What was that like?" |
| About your idea | About their life; park the idea to the wrap-up |
| Two questions in one | Split it and ask the first only |
| About a general habit ("Do you usually...?") | About one specific instance |

### Step 6: Probes and in-the-moment rules

| Probe | Use it when |
|---|---|
| "Tell me more about that" | An interesting thread opens |
| "Why?" (gently, up to 3 times) | You want the root cause |
| "Can you give me a specific example?" | The answer is an opinion or a general claim |
| "What happened next?" | You want the story in order |
| "How did that make you feel?" | You see strong emotion; it marks real pain or delight |

Rules for the room:
- Aim for the participant talking about 80% of the time (illustrative).
- After an answer, wait about 5 seconds before the next question (illustrative). People fill silence with the useful part.
- If the participant starts designing a solution, ask: "What problem would that solve for you, and when did it last come up?"
- If the participant asks about your product, say you will come back to it at the end.

### Step 7: Signal table (Standard and Full)

Use this to fill the note template and to read what you heard.

| Signal | What it looks like | Weight |
|---|---|---|
| Strong | A specific past attempt to fix the problem, with a cost in time, money or switching | Counts as evidence |
| Medium | A vivid pain with a specific example, but no attempt to fix it | Counts as a pain, not as priority |
| Weak | Compliments, "I would definitely...", general claims | Noise. Do not count it |

### Step 8: Pilot (Standard and Full)

Run the script once with a colleague, and time it. If it runs more than 10% over the slot (illustrative), cut follow ups from every block first, then cut a goal. Never shorten the wrap-up to zero.

### Step 9: Round plan (Full)

| Item | Rule |
|---|---|
| How many | 5 per segment to start (illustrative) |
| When to stop | Stop adding people when the last 3 interviews produced no new job, pain or workaround (illustrative) |
| Mix | Include at least one lapsed user or non-user per segment (illustrative), so you do not hear only fans |
| More than two segments | At least 4 people per segment (illustrative). If the round cannot reach that, cut to the two segments with the highest cost of being wrong |
| Screener | Two or three yes or no questions that check the anchor event from Step 3 |
| Who joins | One extra person from the trio takes notes. More than two observers changes how people talk |

> Regulation check: ask your compliance owner whether recording participants, paying an incentive or storing their details needs approval in each market where you recruit. This skill does not state the rule.

> Privacy check: ask your privacy owner what consent wording to read at the start, and where recordings and notes may be stored.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template. It is plain markdown and can be pasted into any document tool.

```markdown
# Interview script: [topic]

**Decision this informs:** [one sentence]

**Learning goals:**
1. We need to learn [X] so we can decide [Y].

**Participants:** [who, anchor event window, how many]. Screener: [questions, Full only].

**Slot:** [n] minutes. **Lead:** [name]. **Notes:** [name]. **Recording:** [yes after consent / no].

## Opening ([n] min)

- [purpose, no right or wrong answers, consent, time check]

## Warm-up ([n] min)

- [questions]

## Core ([n] min)

### Block 1: [goal] ([n] min)

- Situation: [anchor question and follow ups]
- Pain: [questions]
- Outcome / Priority (if this block): [questions]
- Probe: [the likely probe]

(Repeat for each block.)

## Wrap-up ([n] min)

- [questions, then parked questions about our product]

## Notes template (one per participant)

    Participant: [Name / ID]
    Date: [Date]
    Key Jobs: [What they are trying to accomplish]
    Current Solution: [What they use today]
    Biggest Pain: [Their number one frustration]
    Desired Outcome: [What success looks like]
    Spend today: [Time or money they already put into this]
    Signal: [Strong / Medium / Weak, with the evidence]
    Surprise Finding: [Something unexpected]
    Follow-up: [Next steps]

## Round plan (Full only)

[how many, mix, stop rule]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default used instead of an answer]
- [each assumption left untested]
```

## 8. Self check

Answer these before you return the script.

1. Does every learning goal name the decision it feeds?
2. Do the section minutes add up to the slot length?
3. Is every Situation and Pain question about a specific past event, with no "would you" and no pitch? Outcome and Priority questions are exempt, as in Step 4.
4. Is there a probe and a "what happened next" follow up in every block?
5. Is there at least one Priority question that asks for time, money or a past attempt?
6. Are the consent and storage call-outs included?
7. Are the defaults I used listed under Gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Asking about the idea | "Would you use an app that splits costs?" | Ask: "How did you split costs on your last trip?" |
| Opinions, not events | "Do you usually plan ahead?" | "Walk me through the last time you planned a trip." |
| Pitching in the call | Showing a mock-up in minute 10 | Park it to the wrap-up, or run a separate test later |
| Counting compliments as demand | "Sounds great" is logged as interest | Log it as weak. Look for time, money or a workaround |
| Too many goals | Seven topics in 30 minutes | Keep three goals at most, six minutes each |
| Talking more than listening | The interviewer fills every pause | Wait about 5 seconds. Aim for 80% participant talk |
| Only hearing fans | All five people are active users | Add a lapsed user or non-user |
| No pilot | The script runs 40 minutes in a 30 minute slot | Time it once with a colleague and cut follow ups |

## 10. Domain modules

None. This skill has no reference files.

## 11. What this skill does not do

- Does not recruit participants or run the interviews.
- Does not summarise transcripts; use `summarize-interview` (Discovery plugin).
- Does not replace usage data, surveys or other discovery sources.
- Does not state legal, consent or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the script:

1. Draft a screener and a recruiting message, or paste your draft and the agent reviews it.
2. Summarise each interview with `summarize-interview` (Discovery plugin), or paste the transcript.
3. Combine five or more summaries with `user-research-synthesis` (Discovery plugin), or paste your summaries.
4. Turn what you learn into an outcome and opportunities with `opportunity-solution-tree` (Discovery plugin).
