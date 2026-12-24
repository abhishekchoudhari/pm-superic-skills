# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The baseline of 71% is illustrative. Replace it with the team's own figure.

Archetype: a subscription budgeting app with 2 million monthly users launches automatic bill reminders.

## 1. The prompt

> We are about to ship automatic bill reminders. Is this ready to go out?

## 2. Depth offered and chosen

The agent asks the questions in section 3 and scores the risk class in section 4 before it recommends a depth. It then offers the depth menu:

- Quick check, about 5 minutes: risk class, flag decision, one page rollout plan.
- Standard plan, about 15 to 20 minutes: full release plan with thresholds, rollback and communications.
- Full pack, 30 minutes or more: Standard plus the mission control dashboard specification, communication drafts and the review template.

The change scores Major, so the agent recommends the Full pack, because it touches linked bills and a partner. The PM chooses **Standard plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is changing, in one sentence? | The app sends a reminder before each linked bill is due, showing the amount and the due date. |
| 2 | Who is affected, and roughly how many users? | 600,000 users with linked bills, about 30% of the 2 million monthly users. |
| 3 | What metric should improve, and what is its baseline? | On-time bill payment rate. Baseline 71% (illustrative). |
| 4 | Can the change be switched off without a new deployment today? | No. |
| 5 | Target date for the first external user? | In two weeks. |

## 4. Risk class

| Question | Answer | Point |
|---|---|---|
| Does it touch money, personal data, or state the user cannot undo? | Yes. It uses bill amounts and due dates from linked accounts. | 1 |
| Does it touch a core flow or more than a tenth of active users? | Yes. 600,000 is about 30% of users. | 1 |
| Does it depend on an external partner or system? | Yes. The notification provider sends the messages. | 1 |
| Is it hard to reverse (data migration, messages already sent, contractual commitment)? | Yes. Messages already sent cannot be recalled. | 1 |
| Is it new behaviour with no baseline? | No. On-time payment rate has a baseline. | 0 |

Score: 4 of 5. **Major.**

The agent notes that the skill recommends the Full pack for a Major change. The PM keeps Standard. The plan therefore has no dashboard specification. That goes in the gaps list.

**Flag decision:** a release flag and a separate operational kill switch, both tested before the first internal step. The release flag has a removal date of 30 days after it reaches 100%. The kill switch is long lived and goes on the quarterly review list.

**Fail safe:** if a user's linked-bill status is unknown, no reminder is sent.

## 5. The filled release plan

```markdown
# Release plan: automatic bill reminders

**Change:** The app sends a reminder before each linked bill is due. The reminder shows the amount and the due date.

**Risk class:** Major, score 4 of 5. Personal data: yes. More than a tenth of active users: yes (600,000 of 2 million). External partner: yes (notification provider). Hard to reverse: yes (messages already sent). New behaviour with no baseline: no.

**Flag decision:** release flag `bill_reminders_release` and operational kill switch `bill_reminders_kill`. Both tested before the internal step. Release flag removal date: 30 days after reaching 100%. Kill switch: long lived, reviewed quarterly. Fail safe: unknown linked-bill status means no reminder.

**Decision owner:** the PM. **Deputy:** the engineering lead. Both named in the plan before step one (gap, see below).

## Rollout ladder

Sizes are shares of the 600,000 eligible users, with sticky assignment.

| Step | Audience | Size | Soak | Go | Pause | Rollback |
|---|---|---|---|---|---|---|
| 1. Internal | Staff accounts with test bills due in the window | About 40 accounts | 10 working days (shorter than one billing cycle, see gaps) | Every reminder is on time, with the right amount and date | Any wrong amount or date | One confirmed case of a user losing money, data or access |
| 2. 1% | Eligible users | About 6,000 | 30 days (one billing cycle) | Side effects in band for the whole soak | Any pause trigger in the mission control table | One confirmed case |
| 3. 5% | Eligible users with reminders on, plus an equal random holdout with reminders off (concurrent control) | About 30,000 on, 30,000 holdout | 30 days (one billing cycle, because impact is read here) | Side effects in band for the whole soak, and on-time rate at least 2 points above the holdout (illustrative) | Any pause trigger | One confirmed case |
| 4. 25% | Eligible users | About 150,000 | 3 days (illustrative) | Side effects in band (impact is read at step 3 and rechecked at the 30 day review) | Any pause trigger | One confirmed case |
| 5. 50% | Eligible users | About 300,000 | 3 days (illustrative) | Side effects in band | Any pause trigger | One confirmed case |
| 6. 100% | All eligible users | 600,000 | 3 days (illustrative), then monitoring until flag clean-up | Side effects in band | Any pause trigger | One confirmed case |

## Mission control

| Family | Measure | Baseline | Go | Pause | Rollback | Data lag |
|---|---|---|---|---|---|---|
| Adoption | Eligible users with reminders switched on | 0 (new feature) | At least 40% after 14 days (illustrative) | Not a pause trigger. Review at each step gate. | Not a rollback trigger | 1 day |
| Adoption | Reminders opened within 24 hours | 0 (new feature) | At least 50% of recipients (illustrative) | Not a pause trigger. Review at each step gate. | Not a rollback trigger | 1 day |
| Impact | On-time bill payment rate, reminders on against the holdout in the same period | Holdout rate. 71% (illustrative) is used only for sizing | At least 2 points above the holdout at step 3, read after one billing cycle (illustrative) | Reminders-on rate below the holdout after one billing cycle (illustrative). Not set before that data exists | Not a rollback trigger | 1 billing cycle |
| Side effects | Error rate in the reminder flow | Team baseline needed | At or below baseline | Above twice baseline (illustrative default) | Confirmed case of a user losing money, data or access | 1 hour |
| Side effects | Support contacts about reminders | Team baseline needed | At or below baseline | Above one and a half times baseline (illustrative default) | Confirmed case | 1 day |
| Side effects | Reminder opt-outs (notifications turned off) | Team baseline needed | At or below baseline | Above twice baseline (illustrative default) | Not a rollback trigger | 1 day |
| Side effects | Bills added per active user (neighbouring metric) | Team baseline needed | At or above baseline | Below 0.9 times baseline (illustrative) | Not a rollback trigger | 1 week |
| Business outcome | 90-day retention of eligible users, reminders on against the holdout | Holdout rate. Team baseline needed | At or above sizing forecast | Not a pause trigger. Read at the 90 day review, after the window passes | Not a rollback trigger | 90 days |

**Smallest step at which impact can be read:** 5%, with about 30,000 users on and an equal random holdout of 30,000 off. The rule of thumb gives about 8,200 users per arm to detect a 2 point change from a 71% rate (16 x 0.71 x 0.29 / 0.02 squared = 8,236, illustrative). Each arm of 30,000 clears that. At 1%, about 6,000 users on and a similar holdout, the sample is too small, so impact is read from 5%, and only after one billing cycle has passed for the last user counted. This must be checked against the test plan, which is not yet written (see gaps).

## Rollback plan

- **Triggers:** one confirmed case of a user losing money, data or access. Any confirmed wrong amount or due date in a reminder.
- **Who pulls the switch:** the PM (owner). The engineering lead (deputy). Out of hours, the on-call engineer on the runbook.
- **How:** the operational kill switch stops all reminder sends. The release flag is then set to off for all users.
- **Time to take effect:** target under 15 minutes from the decision. Confirm by checking the send log shows no new sends.
- **Cannot be reversed:** messages already sent. Clean-up owner: the support lead. Support sends a correction message to each affected user, with wording approved by the support lead. Support logs each affected user. Late fees caused by a wrong reminder are reversed under the fee policy that the support lead owns.
- **Last rehearsed:** not yet rehearsed. A rehearsal is a gap. Recommend holding the internal step until it is done. The PM decides and records the choice and the owner in one line.

## Readiness checklist

| Item | Status |
|---|---|
| Test sign-off complete (offer `test-scenarios` (Build plugin)) | Not started |
| Top risks closed (offer pre-mortem) | Not started |
| Monitoring live before step one | Not started |
| Support briefed, with answers ready | Not started |
| Operations capacity confirmed, including notification provider volume | Not started |
| Communications drafted | Not started |
| Partners ready (notification provider) | Not started |
| Kill switch rehearsed | Not started |

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the change collects, shares or uses personal data in a new way.

## Communications

| When | Who hears | What |
|---|---|---|
| Five working days (illustrative) before the first external user | Support and operations | Briefing, answers ready, rollback steps |
| One day before each step | Internal teams | Internal note: what changes, who is in, how to report a problem |
| At every step | Team channel | One status line |
| At 100% | Customers | Release notes and customer message |
| On pause or rollback | Team, support, leadership | Incident note within 30 minutes (illustrative): what happened, who is affected, what we did, next update time |

## Review dates

- 30 days after 100% (illustrative): forecast against actual, variance, reason.
- 90 days after 100% (illustrative): the same review, plus retention against the sizing forecast.

## Flag removal date

Release flag `bill_reminders_release`: 30 days after reaching 100%.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Rollout ladder, major | Internal, 1%, 5%, 25%, 50%, 100% | Placeholder ⚠ |
| Incident note | Within 30 minutes | Placeholder ⚠ |
| Post-release review | 30 and 90 days after 100% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Error rate, support contact rate and opt-out baselines are not known. The defaults above are illustrative. Replace them.
- The 71% on-time payment baseline is illustrative. Replace it with the team's own figure.
- No sizing forecast was given. The business outcome thresholds cannot be set until one exists.
- The internal step soak (10 working days) is shorter than one billing cycle. The PM accepted this because staff test bills can be set with due dates inside the window. Confirm the PM still accepts it.
- The 30,000 user holdout stays off until the impact read at step 3. Keeping it off for 90 days to read retention is a cost to those users, so the PM decides how long.
- The decision owner and deputy are not yet named.
- The rollback has not been rehearsed.
- The kill switch has not been rehearsed.
- The regulation check and the privacy check have not been done.
- The test plan is not written, so the smallest step for impact is not yet verified.
- Standard depth was chosen, so there is no mission control dashboard specification.
- Notification provider capacity has not been confirmed.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small change:** "We are changing the wording of the empty state on the bills screen. Is this ready to go out?"
2. **Medium change:** "We are about to ship a faster search for bills. It is in the bills list for all users with more than ten bills. Is this ready to go out?"
3. **Pause or roll back in the middle of a rollout:** "We are at 5% of automatic bill reminders. The error rate is 2.5 times baseline, and support contacts are 1.2 times baseline. Should we pause?"
