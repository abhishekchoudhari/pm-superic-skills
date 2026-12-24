# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The one in eight acceptance rate and the 10% pilot overrun are illustrative. Replace them with the team's own figures.

Archetype: a group trip planning app. The team must choose between shared expense splitting and itinerary voting for next quarter.

## 1. The prompt

> I need to talk to people who plan group trips. We have to decide next quarter whether to build shared expense splitting or itinerary voting. Can you write the interview script?

## 2. Depth chosen

Picking rule from section 4: the decision sets a quarter's direction and commits a build of more than four weeks, so the agent recommends **Standard**. The build is done by the current team with no new hires or paid contractors, so it is not headcount and does not trigger Full. It is one segment, so Full is not needed. The PM accepts Standard.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What decision will these interviews inform? | Build expense splitting or itinerary voting first next quarter. |
| 2 | Who do you need to hear from, and can you reach them? | Trip organisers who planned a trip for 3 or more people. We can message 40 organisers in the app. |
| 3 | How long is each slot? | 30 minutes. |
| 4 | Which up to three assumptions do you most want to test? | (not asked at this depth; default used) The agent infers two from the decision and lists them under Gaps. |
| 5 | Who leads, who takes notes, and is recording allowed? | (not asked at this depth; default used) The PM leads, the designer takes notes, no recording until consent is confirmed. |

## 4. The method applied

**Step 1: Learning goals.** Three goals, each tied to the decision. No goal is a yes or no about the idea.

1. We need to learn how groups settle who owes what, so we can decide whether expense splitting is worth building first.
2. We need to learn how groups choose where to go and what to do, so we can decide whether itinerary voting is worth building first.
3. We need to learn what groups have already tried or paid for, so we can tell which problem has a real cost attached.

**Step 2: Time budget.** A 30 minute slot: opening 3, warm-up 5, core 18, wrap-up 4. Check: 3 + 5 + 18 + 4 = 30. Core share: 18 / 30 = 60%, which meets the 60% default. Blocks: 18 / 6 = 3 blocks, so one per goal. Block length: 18 / 3 = 6 minutes, no slack.

**Step 3: Anchor event.** Planning a group trip happens less than monthly, so the window is the last 90 days, not 30. Anchor: "the last trip you organised for 3 or more people". Recruiting: 40 organisers messaged, with an expected one in eight accepting (illustrative). 40 / 8 = 5 interviews, which matches the default of 5.

**Step 4: Core blocks.** Situation and Pain are in every block. Block 3 is the Priority block by design, and holds the Outcome question. If the pain turns out stronger in block 1 or 2, the lead moves the Outcome question there.

**Step 5: Question check.** Three draft questions failed the test and were rewritten.

| Draft question | Why it failed | Rewrite |
|---|---|---|
| "Would you split costs in the app?" | About the future | "How did you split costs on your last trip?" |
| "Do you usually argue about where to go?" | General habit | "Tell me about the last time the group had to choose a destination." |
| "Isn't it annoying to chase people for money?" | Leading | "What happened when you asked people to pay you back?" |

**Step 6: Probes.** Block 1 uses "What happened next?" after the first payment. Block 2 uses "Can you give me a specific example?" when the answer is general. Block 3 uses "Why?" up to 3 times on the main workaround. Blocks 2 and 3 also ask "What happened next?" after the answer.

**Step 7: Signal table.** Used to fill the "Signal" field of each note. A participant who built a shared spreadsheet and paid for a premium note tool is Strong. A participant who says "that would be so handy" is Weak.

**Step 8: Pilot.** The pilot with a colleague ran 3 + 5 + 24 + 4 = 36 minutes, with each block taking 8 minutes instead of 6. The overrun is (36 - 30) / 30 = 20%, which is above the 10% default, so the agent cuts follow ups. Removing two follow ups per block saves about 2 minutes a block, 3 x 2 = 6 minutes. New total: 36 - 6 = 30 minutes. The wrap-up stays at 4.

## 5. The filled script

```markdown
# Interview script: planning and paying for group trips

**Decision this informs:** Build expense splitting or itinerary voting first next quarter.

**Learning goals:**
1. We need to learn how groups settle who owes what, so we can decide whether expense splitting is worth building first.
2. We need to learn how groups choose where to go and what to do, so we can decide whether itinerary voting is worth building first.
3. We need to learn what groups have already tried or paid for, so we can tell which problem has a real cost attached.

**Participants:** organisers who planned a trip for 3 or more people in the last 90 days. 40 invited, 5 expected. No screener (Standard).

**Slot:** 30 minutes. **Lead:** the PM. **Notes:** the designer. **Recording:** only after consent is confirmed.

## Opening (3 min)

- "I am here to learn how trips get organised. I am not selling anything, and there are no right or wrong answers."
- Ask permission to record. Confirm the 30 minutes.

## Warm-up (5 min)

- "Tell me about the last trip you organised for a group. Who came?"
- "How many trips like that have you organised in the last year?"

## Core (18 min)

### Block 1: settling who owes what (6 min)

- Situation: "How did you split costs on your last trip? What happened from the first payment to the last?"
- Pain: "What was the hardest part? What happened when you asked people to pay you back?"
- Probe: "What happened next?"

### Block 2: choosing where to go and what to do (6 min)

- Situation: "Tell me about the last time the group had to choose a destination. Who was involved, and how did you decide?"
- Pain: "What was the hardest part about getting everyone to agree?"
- Probe: "Can you give me a specific example?"
- Follow up: "What happened next?"

### Block 3: what they tried or paid for (6 min)

- Situation: "What tools did you use on that trip, and what did each one do for you?"
- Pain: "What have you tried to fix the hardest part? What happened?"
- Outcome: "What does 'good' look like when a group trip is organised well?"
- Priority: "How much time or money did you spend on this? What would you give up to have it solved?"
- Probe: "Why?" (up to 3 times)
- Follow up: "What happened next?"

## Wrap-up (4 min)

- "Is there anything I did not ask that you think is important?"
- "Who else organises trips that I should talk to?"
- Thank them. Answer any parked questions about our product.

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

> Regulation check: ask your compliance owner whether recording participants, paying an incentive or storing their details needs approval in each market where you recruit. This skill does not state the rule.

> Privacy check: ask your privacy owner what consent wording to read at the start, and where recordings and notes may be stored.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Default slot length | 30 minutes | Yours |
| Core share of time | At least 60% | Placeholder ⚠ |
| Recruit recency | Last 90 days | Placeholder ⚠ |
| Pilot overrun | More than 10% over the slot | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Assumption 1 (defaulted, not asked): money arguments are the main pain. Assumption 2: groups already keep a shared note for plans. Neither is confirmed.
- The one in eight acceptance rate is illustrative. If fewer than 5 accept, widen the invite beyond 40.
- No lapsed users or non-users in the plan (Full depth would add one).
- The pilot used one colleague, not a real organiser.
- The consent wording and storage rules are not confirmed.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, one conversation:** "I have a 20 minute call tomorrow with a customer who cancelled last week. Write me a script to learn why."
2. **Full, two segments:** "We run a marketplace for local tutors. We need to decide whether to invest in a scheduling tool for tutors or a progress report for parents. Plan the full research round, including who to recruit and when to stop."
3. **Fix an existing list:** "Here are my draft questions for a research call on how people track their medicines: Would you use a reminder app? Do you usually forget doses? Isn't it hard to keep track? Please fix them."
