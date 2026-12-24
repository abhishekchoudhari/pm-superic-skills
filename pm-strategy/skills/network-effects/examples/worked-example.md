# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. The adoption figures, the 20% creation rate and the benchmarks are illustrative. Replace them with the team's own figures.

Archetype: a group event app for friend groups, with 1.2 million monthly users, where most people plan dinners, trips and weekly meet-ups with 4 to 8 people.

## 1. The prompt

> We have 1.2 million monthly users in our group event app. Where is our network lock-in strong and where is it weak, and what should we build next so that groups stick around?

## 2. Depth offered and chosen

The agent offers the depth menu, with Quick audit as the default:

- Quick audit, about 5 minutes: lock-in score for each feature, one recommended next move.
- Standard plan, about 15 to 20 minutes: full audit, new feature designs at three levels, viral mechanics, leave test, lock-in metrics.
- Full strategy, 30 minutes or more: Standard plus the launch playbook and a three-year roadmap.

The agent recommends Standard plan, because groups are the core of the product. The PM chooses **Standard plan**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | Which features let users interact with each other today? | Event RSVP, shared packing list, shared photo album, direct messages, public event listings. |
| 2 | How many active users, and what is the typical group size? | 1.2 million monthly users. Typical group is 6 people. |
| 3 | How often does each feature run for one user in a week? | Taken from 30 days of usage logs. See the audit. |
| 4 | Does any feature work for one user alone? | (not asked at this depth; default used: no, flagged as a gap) Public event listings, which the audit scores at 0 contacts. |
| 5 | What must improve in the next twelve months? | (not asked at this depth; default used: retention) Retention. |

## 4. Scale

Uses per week: weekly is 1. Friction weights: Low 0.3, Medium 0.5, High 0.8, Very high 1.0. Bands: 0 None, above 0 and under 2 Low, 2 to under 8 Medium, 8 or more High. (Illustrative.)

## 5. Step 1: Audit

Lock-in score = uses per week x contacts x friction weight.

| Feature | Uses per week | Contacts | Friction | Score | Band | Adoption |
|---|---|---|---|---|---|---|
| Event RSVP | 1 | 5 | High (0.8) | 1 x 5 x 0.8 = 4.0 | Medium | 70% of users |
| Shared packing list | 3 | 5 | High (0.8) | 3 x 5 x 0.8 = 12.0 | High | 18% of users |
| Shared photo album | 2 | 5 | Very high (1.0) | 2 x 5 x 1.0 = 10.0 | High | 9% of users |
| Direct message | 5 | 1 | Low (0.3) | 5 x 1 x 0.3 = 1.5 | Low | 85% of users |
| Public event listing | 0.25 | 0 | Low (0.3) | 0.25 x 0 x 0.3 = 0 | None | 40% of users |

Contacts differ by feature. RSVP, the packing list and the album use the typical group of 6, which gives each member 5 contacts. Direct messages are one to one, so 1 contact. Public listings have no shared group, so 0 contacts. Friction follows the Step 6 mapping: 5 contacts means 5 people who must coordinate, which is High (0.8); direct messages and public listings are Low (0.3). The album is Very high (1.0) because the whole group rebuilds shared history. The album's leave group size (section 8) is 5, the same count of other members.

**Step 2 reading:**
- The packing list and the photo album score High, but adoption is low (18% and 9%). Fix the path to first use before building anything new. This is the High score, low adoption rule.
- RSVP scores Medium (4.0) with high adoption. It grows frequency only if it becomes a recurring action.
- Direct messages score Low. They do not hold a group together, so do not count them as a lock-in feature.
- Public listings score 0. They are table stakes.

## 6. Step 3: Gap and new feature

**Gap found:** groups that meet every week (a dinner club, a Thursday run) plan in a messaging app and reuse RSVP for each event. The recurring plan has no home in the product.

**Proposed feature: standing group.** A group sets a recurring plan, with a weekly poll for the next event and a rotating host.

Projected score: 2 uses per week x 5 contacts x 1.0 (Very high friction, because the group must rebuild its rotation) = **10.0, High.** Projected adoption: 20% of users create a standing group within a year (illustrative, not yet tested).

**Three levels:**

| Level | Design | Taps | Target (illustrative) |
|---|---|---|---|
| 1. Personal | Standing plan with one friend, started from the RSVP screen: Make standing, pick one friend, Create | 3 | 80% of users who try it |
| 2. Group | 3 to 10 people, rotating host, weekly poll | 6 to 8 | 30 to 50% of Level 1 users move up |
| 3. Advanced | 10 or more people, co-organisers, approval rules | 20 or more | 5 to 10% of users |

Build Level 1 and Level 2 in this plan. Level 3 is not designed here. The gaps list records it.

**Why the standing group does not fix first use for the packing list and album.** Step 2 says to fix the path to first use before building anything new, because the packing list and album score High with low adoption (18% and 9%). The standing group does not change that path. It reaches RSVP users only: its Level 1 starts from the RSVP screen, which 70% of users already use.

**Level 1 first-use design for the packing list and album (3 taps each):**

| Feature | Where it starts | Taps | Target (illustrative) |
|---|---|---|---|
| Packing list | After a user confirms RSVP to a trip: "Add a packing list for this trip?" with five suggested items. Tap Add list, pick one friend, tap Create. | 3 | 40% of users who see the prompt |
| Photo album | The morning after an event: "Add your photos to a shared album?" Tap Add photos, pick one friend, tap Create. | 3 | 30% of users who see the prompt |

Replace both targets with your own figures after the first test.

**PM choice (recorded):** build the standing group Level 1 and these two first-use designs in the same plan, and ship the first-use designs first. Owner: the PM. Deputy: the growth lead.

## 7. Step 5: Recurring use

The weekly poll resets every week, so the standing group is the recurring version of RSVP. Its projected use of 2 per week is the poll vote plus the rotation check.

## 8. Step 6: Leave test

| Item | Owned by | Leaves with the user? | Note |
|---|---|---|---|
| Your own photos in the album | The user | Yes, exported as a file | Individual data is exportable |
| Group photo album | The group | No, it stays with the group | Every member can export the whole album |
| Standing group rotation | The group | No | If a member leaves, the rotation pauses for the rest until they reassign it |
| Your RSVP history | The user | Yes, exported as a list | Individual data is exportable |

Leave group size: groups that use the photo album average 6 people, so 5 others must move with a leaver (illustrative; measure it). Shared history that the whole group rebuilds is Very high (1.0) under the Step 6 rule. That is above the threshold of 2.

## 9. Step 7: Viral mechanics

**Invitation reward:** a new member who joins through a standing-group invite gets 3 months of extra album storage. The inviter gets the same. The PM sets the size, and the cost is not yet known (see gaps).

**Social proof:** the feed shows "A friend and 4 others set up a weekly plan." It does not show "You are not in a group yet."

**Shared progress:** the album shows how many photos each member has added.

**Invite conversion as a retention lever.** This year's goal is retention (Q5), so the k-factor is read beside retention, not as a growth target. Each invite that converts adds a member, which raises the group's leave group size (Step 6) and makes leaving costlier.

| Input | Value (illustrative) |
|---|---|
| Share of users who invite in a year | 20% (illustrative, assumed) |
| Invites per inviter in a year | 6 |
| Invite conversion (invites that become active members) | 15% |
| Members added per inviter in a year: 6 x 0.15 | 0.9 |
| k-factor: 0.20 x 6 x 0.15 | **0.18** |

The k-factor of 0.18 (per year) is above 0.1, so Step 8 does not flag a redesign, and below the 0.3 to 0.5 benchmark. There are no benchmarks for the single inputs, so the first test is a shorter invite flow, which acts on invite conversion.

## 10. Step 8: Lock-in metrics

| Metric | Current | Illustrative benchmark | Reading |
|---|---|---|---|
| k-factor per year: 0.20 x 6 x 0.15 (0.9 members added per inviter) | 0.18 | 0.3 to 0.5 | Below the line, above 0.1. Test a shorter invite flow first. |
| Group adoption | Users in at least one shared feature with 2 or more contacts (RSVP, packing list, album). RSVP 70%. Packing list or album: 18% + 9% - 5% who use both = 22%, of whom 18 points also use RSVP, so 22 - 18 = 4 points are new. 70% + 4% = 74% | 30 to 50% | Above the line, but 70 of the 74 points come from RSVP alone, which scores Medium. Only 22% reach a High score feature, so the first-use path fix in section 6 still stands. |
| Repeat use | 58% of group users have 2 or more uses in 30 days | 60 to 80% | Just below. Check packing list friction. |
| Network retention | Group users churn 6% a month, non-group users 9%. (9 - 6) / 9 = 33% lower churn | 30 to 50% lower | Inside the benchmark. Group users self-select, so check against a matched cohort before reading this as lock-in. |
| Leave group size | 5 other members on average for the album | At least 2 | Inside the line. |

## 11. Step 9: Channel

The channel is **in-product only**. Q5 set retention as this year's goal, and Step 9 recommends an in-product record only when the goal is retention. No outside link is used. The PM owns this choice.

## 12. Filled output (Standard plan)

```markdown
# Network strategy: group event app

**Scale used:** uses per week, contacts, friction weights 0.3 / 0.5 / 0.8 / 1.0. Bands: 0 None, above 0 and under 2 Low, 2 to under 8 Medium, 8 or more High. (Illustrative.)

**Domain:** general. The financial services module does not apply.

**Decision owner:** the PM. **Deputy:** the growth lead.

## 1. Network feature audit

| Feature | Uses per week | Contacts | Friction | Score | Band | Adoption |
|---|---|---|---|---|---|---|
| Event RSVP | 1 | 5 | High | 4.0 | Medium | 70% |
| Shared packing list | 3 | 5 | High | 12.0 | High | 18% |
| Shared photo album | 2 | 5 | Very high | 10.0 | High | 9% |
| Direct message | 5 | 1 | Low | 1.5 | Low | 85% |
| Public event listing | 0.25 | 0 | Low | 0 | None | 40% |

Highest lock-in: packing list and photo album. Gap: weekly groups plan outside the product.

## 2. New feature design

**Standing group**
- Level 1 (personal): standing plan with one friend, started from the RSVP screen, 3 taps.
- Level 2 (group): 3 to 10 people, rotating host, weekly poll, 6 to 8 taps.
- Level 3 (advanced): not yet. Level 2 must show repeat use first.
- Projected score: 10.0, High. Projected adoption: 20% of users within a year (illustrative).

## 3. Leave test

| Item | Owned by | Leaves with the user? | Note |
|---|---|---|---|
| Own photos | The user | Yes | Exportable |
| Group album | The group | No | Every member can export |
| Rotation | The group | No | Pauses until reassigned |
| RSVP history | The user | Yes | Exportable |

Leave group size: 5.

## 4. Viral mechanics

- Invitation reward: 3 months of extra album storage for inviter and invitee (size set by PM).
- Social proof: "A friend and 4 others set up a weekly plan."
- Shared progress: photos added per member.
- k-factor: 20% who invite x 6 invites x 15% invite conversion = 0.18 per year (illustrative). That is 0.9 members added per inviter. Read it beside retention, because the goal is retention.

## 5. Lock-in metrics

| Metric | Current | Target (illustrative) | Reading |
|---|---|---|---|
| k-factor | 0.18 | 0.3 | Below the line. Test a shorter invite flow |
| Group adoption | 74% (22% in a High score feature) | 30% | Above the line, led by RSVP. Fix first use of the packing list and album first (Level 1 designs in section 6) |
| Repeat use | 58% | 60% | Check packing list friction |
| Network retention | 33% lower churn | 30% | In band, pending a matched cohort |
| Leave group size | 5 people | 2 | In band |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Network score bands | 0 None; under 2 Low; 2 to under 8 Medium; 8 or more High | Placeholder ⚠ |
| Friction weights | 0.3 / 0.5 / 0.8 / 1.0 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- The section 6 launch playbook and roadmap are not included. Standard plan was chosen.
- Every benchmark above is illustrative and needs the team's own figure.
- The 20% standing-group creation rate is a projection, not a measured figure.
- The cost of the storage reward is not known, so the reward size is not yet approved.
- Level 3 is not designed.
- Measured frequencies come from 30 days of logs. Confirm them over a longer window.
- The leave group size of 5 and the cost of the storage reward are not yet measured.
- Group users self-select, so the 33% churn gap is not yet read as lock-in. Compare with a matched cohort or a holdout.
- The 5% of users in both the packing list and the album, and the 18 points of them who also use RSVP, are illustrative inputs. Measure them.
- The share who invite (20%), the invite count (6 a year) and the invite conversion (15%) are illustrative. Measure them over a full cycle.
- The packing list and album first-use designs (Level 1, 3 taps each) are untested, and their targets are illustrative. PM choice: ship them before the standing group. Owner: the PM.
```

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick audit:** "We have shared notes for study groups of 3, used weekly, and a public note library with no contacts. Score both features for lock-in."
2. **New feature at three levels:** "We want a team of 8 at a design agency to keep a shared weekly review board. Design it at three levels and score it."
3. **Leave test:** "Users say they want to leave our shared shopping list app. Judge what they would lose, for the individual and for the household group."
