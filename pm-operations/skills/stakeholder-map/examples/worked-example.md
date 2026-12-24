# Worked example (illustrative)

The company, the product and every number in this example are invented. The frequencies, the load limit and the group sizes are illustrative. Replace them with your own.

Archetype: a hardware company is launching a connected water filter with a subscription for replacement cartridges. Launch is eight weeks away.

## 1. The prompt

> I own the launch of our connected water filter and cartridge subscription. Eight weeks to go. Who do I need to keep close, and how often should I talk to them?

## 2. Depth offered and chosen

There are ten stakeholders (eight or more), and the retail partner has to agree to stock the product. The picking rule recommends Standard. A known opponent or a launch within six weeks would trigger Full. The prompt names no opponent, and the launch is eight weeks away, so Full is not triggered. Q4 is asked at Standard to confirm. The agent offers the menu:

- Quick map, about 10 minutes: stakeholder list with scores and the four group grid.
- Standard plan, about 20 minutes: Quick plus the communication plan table, a load check and conflicts.
- Full plan, 40 minutes or more: Standard plus stance and a dated 30 day calendar.

The PM chooses **Standard plan**.

## 3. The questions

| # | Question | PM's answer |
|---|---|---|
| 1 | The initiative and what you need? | Launch the filter and subscription. Need approval of the launch date, a manufacturing slot, retail shelf space and support readiness. |
| 2 | Sponsor and final decision? | The VP of consumer products sponsors and decides. |
| 3 | Org chart or list of names? | No names. Roles only. |
| 4 | Anyone opposed or hard to reach? | No one opposed that the PM knows of. |
| 5 | Phase and next milestone? | (not asked at this depth; default used) |

## 4. The method applied

### Steps 1 and 2: List and score

| Stakeholder | Power | Interest | Reason |
|---|---|---|---|
| VP of consumer products (sponsor) | 5 | 4 | Approves the date and the budget. Launch is a goal. |
| Hardware engineering lead | 4 | 5 | Controls the build and test slots. Daily work. |
| Manufacturing partner contact (external) | 4 | 4 | Controls the production slot. Paid per unit. |
| Finance lead | 4 | 2 | Approves cartridge pricing only. Not involved in daily work. |
| Legal and compliance owner | 5 | 2 | Can stop the launch on product claims and labelling. Occasional involvement. |
| Support lead | 3 | 5 | Advises on readiness. Handles the contacts. |
| Marketing lead | 3 | 4 | Shapes the campaign. Campaign goals depend on the date. |
| Retail partner buyer (external) | 4 | 3 | Decides whether to stock only. Advises on the shelf plan. |
| Early adopter community | 1 | 5 | Cannot influence, but highly engaged. |
| Warehouse operations lead | 2 | 3 | Can slow cartridge shipping. Affected from time to time. |

Tie-break on every score of 3:
- Support lead, power 3: can they stop the launch alone? No. Low.
- Marketing lead, power 3: can they stop it alone? No. Low.
- Retail buyer, interest 3: does their weekly work change in the next six weeks? Yes, they plan the shelf layout in that window. High.
- Warehouse lead, interest 3: does their weekly work change in the next six weeks? No, cartridge shipping starts at launch, after week 8. Low.

### Step 3: Groups

| Group | Stakeholders | Count |
|---|---|---|
| Manage Closely | VP of consumer products, hardware engineering lead, manufacturing partner contact, retail partner buyer | 4 |
| Keep Satisfied | Finance lead, legal and compliance owner | 2 |
| Keep Informed | Support lead, marketing lead, early adopter community | 3 |
| Monitor | Warehouse operations lead | 1 |

Check: 4 + 2 + 3 + 1 = 10 stakeholders. Manage Closely has 4, within the limit of five to seven.

### Step 5: Load check

| Group | Calculation | Hours per week |
|---|---|---|
| Manage Closely | 4 people x 30 minutes weekly | 2.0 |
| Keep Satisfied | 2 people x 30 minutes monthly = 1 hour per month, divided by 4 | 0.25 |
| Keep Informed | One written update a week, 15 minutes | 0.25 |
| Monitor | Shared page, no meeting | 0 |
| Total | 2.0 + 0.25 + 0.25 | 2.5 |

The limit is four hours (a tenth of a forty hour week, illustrative). 2.5 is under 4. No cuts.

### Step 6: Conflicts

| Decision | Position A | Position B | Who decides | Alignment step |
|---|---|---|---|---|
| Launch date | Marketing wants the date before the trade show | Hardware engineering wants three more weeks of reliability testing | VP of consumer products | Marketing has lower power, so hear marketing first. Then a joint session with the test results. The VP decides and records the reason |
| Cartridge price | Finance wants the planned subscription price | Retail buyer wants a lower shelf price for the first batch | VP of consumer products | The retail buyer has high power and so does finance. A joint session with the margin data, then the VP decides |

## 5. The filled stakeholder map

```markdown
# Stakeholder map: connected water filter launch

**What we need from stakeholders:** approval of the launch date, a manufacturing slot, retail shelf space, support readiness.

**Sponsor:** VP of consumer products. **Final decision:** VP of consumer products.

## Scores and groups

| Stakeholder | Role | Power (1 to 5) | Interest (1 to 5) | Reason | Group | Inferred? |
|---|---|---|---|---|---|---|
| VP of consumer products | Sponsor | 5 | 4 | Approves date and budget | Manage Closely | No |
| Hardware engineering lead | Builds and tests | 4 | 5 | Controls build slots | Manage Closely | Yes |
| Manufacturing partner contact | External supplier | 4 | 4 | Controls the production slot | Manage Closely | Yes |
| Retail partner buyer | External retailer | 4 | 3 (High, weekly work changes) | Decides whether to stock | Manage Closely | Yes |
| Finance lead | Pricing approval | 4 | 2 | Approves cartridge pricing | Keep Satisfied | Yes |
| Legal and compliance owner | Claims and labelling | 5 | 2 | Can stop the launch on claims | Keep Satisfied | Yes |
| Support lead | Customer contacts | 3 (Low) | 5 | Advises, cannot stop launch | Keep Informed | Yes |
| Marketing lead | Campaign | 3 (Low) | 4 | Shapes campaign, cannot stop launch | Keep Informed | Yes |
| Early adopter community | End users | 1 | 5 | Engaged, no formal influence | Keep Informed | Yes |
| Warehouse operations lead | Cartridge shipping | 2 | 3 (Low) | Can slow shipping | Monitor | Yes |

## Communication plan

| Stakeholder | Role | Power | Interest | Strategy | Frequency | Channel | Key Message |
|---|---|---|---|---|---|---|---|
| VP of consumer products | Sponsor | High | High | Manage Closely | Weekly | 30 minute 1:1 | Decisions needed this week, top two risks, date confidence |
| Hardware engineering lead | Builds and tests | High | High | Manage Closely | Weekly | 30 minute 1:1 | Test results, what slot you need, what marketing needs |
| Manufacturing partner contact | External supplier | High | High | Manage Closely | Weekly | 30 minute call | Confirmed volumes, change notices, lead times |
| Retail partner buyer | External retailer | High | High | Manage Closely | Weekly | 30 minute call | Shelf plan, price position, date confidence |
| Legal and compliance owner | Claims and labelling | High | Low | Keep Satisfied | Monthly | 30 minute meeting | Draft claims and labels for review, dates for review |
| Finance lead | Pricing approval | High | Low | Keep Satisfied | Monthly | 30 minute meeting | Margin against plan, no surprises on cartridge cost |
| Support lead | Customer contacts | Low | High | Keep Informed | Weekly | Written update | What changes for customers, when, and the top questions to expect |
| Marketing lead | Campaign | Low | High | Keep Informed | Weekly | Written update | Date confidence and what is locked |
| Early adopter community | End users | Low | High | Keep Informed | Weekly | Written update | Preview news and how to give feedback |
| Warehouse operations lead | Cartridge shipping | Low | Low | Monitor | Quarterly | Shared page | Where to find the status |

Weekly load: 2.5 hours against a limit of 4 hours.

> Regulation check: ask your compliance owner whether any stakeholder (for example a regulator, an auditor or a partner) must be told formally about this initiative, and when. This skill does not state the rule.

## Conflicts

| Decision | Position A | Position B | Who decides | Alignment step |
|---|---|---|---|---|
| Launch date | Marketing: date before the trade show | Hardware: three more weeks of reliability testing | VP of consumer products | Hear marketing first. Joint session with test results. VP decides |
| Cartridge price | Finance: planned subscription price | Retail buyer: lower shelf price for first batch | VP of consumer products | Joint session with margin data. VP decides |

## Risks if neglected

- Retail partner buyer: refuses shelf space late in the plan, and the launch has no shelf presence.
- Manufacturing partner contact: gives the slot to another customer.
- Legal and compliance owner: blocks the launch late over labelling.
- Support lead: first meets the cartridge subscription questions on launch day.
- Marketing lead: builds the campaign on a date that then moves, and the spend is wasted.
- Hardware engineering lead: finds a reliability problem late, and the launch date slips with no time to re-plan.

## Choices recorded

- None. The PM accepted the recommended depth.

## Recheck date

Six weeks from now (the default), which is the end of week 6 of the 8 weeks, or sooner if the launch date changes.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Map size | 8 to 15 rows | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Nine of ten stakeholders are inferred from roles. Confirm each.
- Q4 was asked: no opponent is known. Q5 (phase and next milestone) was not asked at this depth, so the recheck date uses the default of six weeks from now.
- Frequencies and the four hour load limit are illustrative defaults. Replace them with your own.
- No stance was recorded for the Manage Closely group, because this is Standard depth.
- No dates are set for the conflict sessions.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Small initiative:** "I am changing the sign-up checklist in our app. Who needs to know? We are a team of six."
2. **Known opponent:** "I am launching a new pricing tier in five weeks. The head of sales is against it and has a lot of say. Build the map."
3. **Recheck after a change:** "My map from kickoff has the finance lead as Keep Satisfied. They are now asking for weekly numbers. Update the map and the plan."
