# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every threshold is illustrative. Replace it with the team's own figure.

Archetype: health. A subscription online physiotherapy programme for adults with lower back pain, with one month of visitors followed for 60 days.

## 1. The prompt

> Map the customer journey for our back pain programme. Sign-ups are fine but too many people stop in the first two months. I have funnel counts, 15 interview notes and 40 support tickets. We want to pick two fixes for next sprint.

## 2. Depth offered and chosen

A funnel and transcripts are available and a fix is being planned, so the picking rule in section 4 recommends Standard. Deep is for several personas or a full redesign. The agent shows the menu:

- Quick, about 10 minutes: one line per stage.
- Standard, about 30 to 45 minutes: full table, critical moments, ranked improvements.
- Deep, about 90 minutes: Standard per persona plus current against target state and a research plan.

The PM chooses **Standard**.

## 3. The questions

At Standard depth the agent asks Q1 to Q3.

| # | Question | PM's answer |
|---|---|---|
| 1 | Which product, persona and job? | The programme. An adult with chronic lower back pain whose job is to reduce pain enough to keep working without clinic visits. |
| 2 | What data? | Funnel counts for one month of visitors tracked for 60 days, 15 interviews, 40 support tickets. |
| 3 | Which stages exist? | Awareness, consideration, acquisition (sign-up), onboarding (first session), engagement (weeks 3 to 8), retention, advocacy. |
| 4 | Which stage worries you most? | (not asked at this depth; default used: let the data show it) |
| 5 | Cohort size and period? | (not asked at this depth; read from the funnel file: 20,000 visitors in one month, tracked 60 days) |

## 4. Method applied

### Step 3: The funnel

Each stage's "reaching next" equals the next stage's "entering".

| Stage | Entering | Reaching next stage (gate) | Users lost | Loss rate |
|---|---|---|---|---|
| Awareness | 20,000 | 6,000 (view a plan) | 14,000 | 14,000 / 20,000 = 70% |
| Consideration | 6,000 | 1,200 (start sign-up) | 4,800 | 4,800 / 6,000 = 80% |
| Acquisition | 1,200 | 840 (complete first session) | 360 | 360 / 1,200 = 30% |
| Onboarding | 840 | 504 (4 sessions in 14 days) | 336 | 336 / 840 = 40% |
| Engagement | 504 | 252 (still paying at day 60) | 252 | 252 / 504 = 50% |
| Retention | 252 | 63 (recommend someone) | not a loss | 63 / 252 = 25% recommend |

Checks: 20,000 - 14,000 = 6,000. 6,000 - 4,800 = 1,200. 1,200 - 360 = 840. 840 - 336 = 504. 504 - 252 = 252. 252 x 25% = 63.

Rules applied:
- Ranking starts at Acquisition, the first committed stage. Awareness and Consideration counts are traffic.
- Loss rate of 40% or more is a churn trigger, applied to ranked stages only: Onboarding (40%) and Engagement (50%). Awareness (70%) and Consideration (80%) are traffic stages, so they are not flagged.
- The most users lost among ranked stages is Acquisition (360).
- The step into Advocacy is a conversion (25% recommend), so it is not ranked.

### Step 4: Critical moments

Two aha moment candidates were tested on the 840 people who entered Onboarding, earliest first. The booking action was possible for all 840, who all completed the first session. The pain-rating action can only happen after session 3, so its comparison uses only the 600 who reached session 3 (illustrative count, to confirm from the session log). The 240 who never reached session 3 are removed from the "did not" group.

| Candidate action | Group | People | Paying at day 60 | Rate |
|---|---|---|---|---|
| Books a second session within 7 days | Did | 420 | 126 | 126 / 420 = 30% |
| Books a second session within 7 days | Did not | 420 | 126 | 126 / 420 = 30% |
| Logs a pain rating after session 3 | Did | 360 | 216 | 216 / 360 = 60% |
| Logs a pain rating after session 3 | Did not, reached session 3 | 240 | 36 | 36 / 240 = 15% |

Excluded: 240 who never reached session 3, of whom none were paying at day 60.

420 + 420 = 840 and 126 + 126 = 252. 360 + 240 = 600 reached session 3, and 600 + 240 = 840. 216 + 36 = 252 paying among those who reached session 3, plus 0 among those who never did, makes 252. Booking a second session gives a ratio of 30 / 30 = 1.0, below the 1.5 line, so it is not the aha moment. Logging a pain rating gives 60 / 15 = 4.0, above the line, and it is the earliest action that clears it, so it is the aha moment. It is a correlation, listed as a gap.

Moment of truth: the sign-up form. Inside Acquisition, the person decides whether a long history form is worth filling in before any value. It comes before the gate "complete first session" (840 of 1,200), which is the Acquisition leak (360 lost, 30%), the biggest leak among the ranked stages.

### Step 5: Rank the improvements

| Rank | Opportunity | Stage | Users lost | Loss rate | Effort (guess) | Tier |
|---|---|---|---|---|---|---|
| 1 | Shorten the sign-up form, ask history after the first session | Acquisition | 360 | 30% | 2 weeks | Quick win (2 weeks or less, loss 30% or more) |
| 2 | Pre-session checklist and 3 minute equipment video | Onboarding | 336 | 40% | 1 week | Quick win |
| 3 | Prompt to log a pain rating after session 3 | Onboarding | 336 | 40% | 1 week | Quick win |
| 4 | Short 10 minute sessions for the first two weeks | Onboarding | 336 | 40% | 3 weeks | Strategic (over 2 weeks) |
| 5 | Progress chart of pain rating and next milestone | Engagement | 252 | 50% | 6 weeks | Strategic |
| 6 | Recommendation prompt at day 60 | Retention | not a loss | n/a | 1 week | Backlog |

Order: by users lost (360, then 336, then 252). Ranks 2 to 4 share a stage, so the lower effort goes first (1 week before 3 weeks). Ranks 2 and 3 tie on effort. Rank 2's pain (the unprepared first session) scores -2 from ticket evidence. Rank 3's pain sits in the same stage and takes the same -2, from interviews (5 of 15 said they forgot to log a rating). The emotion scores are equal, so the pain with more source mentions goes first: 14 tickets against 5 interviews, so rank 2 stays first.

## 5. The filled map

```markdown
# Customer journey map: online back pain programme, adult with chronic lower back pain

**Persona and job to be done:** an adult with chronic lower back pain who wants to reduce pain enough to keep working without clinic visits.
**Data:** funnel counts for 20,000 visitors in one month, tracked 60 days; 15 interviews; 40 support tickets.
**Depth:** Standard.

## Journey map

| Stage | Touchpoint | User action | Thoughts | Emotion (-2 to +2) | Evidence | Pain point | Opportunity |
|---|---|---|---|---|---|---|---|
| Awareness | Search, a friend's tip | Looks up back pain exercises | "Is online care real?" | 0 | Interviews (6 of 15 mention doubt) | Doubt that remote care works | Show outcomes on the landing page |
| Consideration | Plan page | Compares with a clinic visit | "Will this cost less than a clinic?" | -1 | Interviews | Price comes late | Show price before sign-up |
| Acquisition | Sign-up, assessment | Fills in history, books a first session | "Why so many questions?" | -1 | Tickets (22 of 40) | Long form before any value | Shorten the form after the first session |
| Onboarding | First session | Tries to follow a video | "What do I need for this?" | -2 | Tickets (14 of 40 mention equipment); interviews (5 of 15 forgot to log a rating; 4 of 15 say sessions are too long) | Unprepared at the first session; forgets to log a pain rating; sessions too long for a working day | Pre-session checklist; prompt to log a pain rating after session 3; 10 minute sessions for weeks 1 and 2 |
| Engagement | Sessions in weeks 3 to 8 | Does sessions when time allows | "Is it working?" | -1 | Interviews | Cannot see progress | Progress chart |
| Retention | Renewal email | Decides to keep paying | "Am I better than a month ago?" | 0 (assumed) | Assumed | No view of change | Same as above |
| Advocacy | Message to a friend | Recommends it | "This helped, tell someone" | +1 (assumed) | Assumed | No prompt | Recommendation prompt |

## Funnel

| Stage | Entering | Reaching next | Loss rate | Users lost |
|---|---|---|---|---|
| Awareness | 20,000 | 6,000 | 70% | 14,000 |
| Consideration | 6,000 | 1,200 | 80% | 4,800 |
| Acquisition | 1,200 | 840 | 30% | 360 |
| Onboarding | 840 | 504 | 40% | 336 |
| Engagement | 504 | 252 | 50% | 252 |
| Retention | 252 | 63 recommend | 25% recommend | not a loss |

## Critical moments

- **Aha moment:** logs a pain rating after session 3. 60% (216 of 360) pay at day 60 against 15% (36 of 240) of those who reached session 3 and did not log. Ratio 4.0. Early leavers are excluded. Booking a second session within 7 days was tested first and gives 1.0 (30% against 30%), below the line.
- **Moment of truth:** the sign-up form, deciding whether a long history form is worth it before any value. It comes before the gate "complete first session" (840 of 1,200), which is the Acquisition leak (360 lost, 30%).
- **Churn triggers:** Onboarding (40% loss) and Engagement (50% loss).

## Ranked improvements

| Rank | Opportunity | Stage | Users lost | Loss rate | Effort (guess) | Tier | Owner |
|---|---|---|---|---|---|---|---|
| 1 | Shorten the sign-up form, ask history after the first session | Acquisition | 360 | 30% | 2 weeks | Quick win | No owner yet |
| 2 | Pre-session checklist and equipment video | Onboarding | 336 | 40% | 1 week | Quick win | Content lead |
| 3 | Prompt to log a pain rating after session 3 | Onboarding | 336 | 40% | 1 week | Quick win | No owner yet |
| 4 | Short 10 minute sessions for weeks 1 and 2 | Onboarding | 336 | 40% | 3 weeks | Strategic | No owner yet |
| 5 | Progress chart and next milestone | Engagement | 252 | 50% | 6 weeks | Strategic | No owner yet |
| 6 | Recommendation prompt at day 60 | Retention | not a loss | n/a | 1 week | Backlog | No owner yet |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Churn trigger flag | Loss rate of 40% or more | Placeholder ⚠ |
| Quick win rule | Effort of 2 weeks or less, loss rate of 30% or more | Placeholder ⚠ |
| Backlog rule | Loss rate under 30% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Retention and Advocacy emotions are assumed. No interview or ticket covered them.
- The aha moment is a correlation. People who log ratings may already be more committed. Prompting a random half of new users to log a rating would test it.
- The 600 who reached session 3 (and so the 240 early leavers removed from the comparison) is an illustrative count. Confirm it from the session log.
- Effort figures are guesses, not engineering estimates.
- Thresholds (40% churn trigger, 30% tier line, 1.5 aha ratio, 2 week effort line) are illustrative defaults.
- The funnel covers one month of visitors, so it may not show seasonal change.
- Questions 4 and 5 were not asked at this depth; defaults used.

> Regulation check: ask your compliance owner whether collecting pain ratings and medical history needs approval or notification in each market where it will be live. This skill does not state the rule.

```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, no data:** "Map the journey for a first time buyer of a handmade furniture marketplace. I have no data, just my sense of it."
2. **Standard, with a funnel:** "Here are counts from visit to booking to repeat stay for our boutique hotel app. Where do guests drop off and what do we fix first?"
3. **Deep, several personas:** "We are redesigning the whole experience for our online course platform for learners and for the teachers who create courses. Map both journeys and show what is different between them."
