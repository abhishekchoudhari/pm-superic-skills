# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every baseline and target is illustrative. Replace each with the team's own figure.

Archetype: a hardware company that sells temperature sensors and a companion app to small food distributors. It has 1,400 customers. The PM owns the product roadmap for the second half of the year.

## 1. The prompt

> Here is our Q3 and Q4 roadmap. Rewrite it as outcomes. I am presenting it to the leadership team next week.
>
> Q3: sensor battery redesign, mobile app dark mode, SMS alerts, export to spreadsheet, audit report template (promised to one large customer for the end of Q3).
> Q4: route-level reports, gateway firmware update tool, custom dashboards.
> Later: partner API.

## 2. Depth offered and chosen

The agent applies the picking rule in section 4 of the skill: the roadmap goes to leadership, so it recommends **Standard**. It offers the menu:

- Quick, about 10 minutes: a table of items, outcome statements and decisions.
- Standard, about 20 to 30 minutes: Quick plus metric, baseline and target, riskiest assumption, dependencies, strategic context and quarter windows.

The PM chooses **Standard**.

## 3. The five questions

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the current roadmap? | Pasted in the prompt: nine items. |
| 2 | What are the company objectives or strategy? | CO1: cut food spoilage for our customers. CO2: renew at least 90% of customers. |
| 3 | Who reads the roadmap? | The leadership team and two sales leads. |
| 4 | Which metrics have a baseline today? | Median time from breach to first acknowledgement: 47 minutes. Technician visits per 100 sensors per year: 38. Customers with a spoilage claim last year: 18% of 1,400. Renewal rate: 85%. The other metrics are not measured. Similar work shipped before: in-app alerts, and a prior battery revision. |
| 5 | Are any items fixed? | Yes. The audit report template is promised to one large customer by the end of Q3. The sales lead owns the promise. |

## 4. The method applied

**Step 1, classify.** Nine items.

| # | Item | Type | Why |
|---|---|---|---|
| 1 | Sensor battery redesign | Outcome item | Exists to change how often sensors need a visit |
| 2 | Mobile app dark mode | Outcome item | Exists to change app use |
| 3 | SMS alerts | Outcome item | Exists to change how fast people react |
| 4 | Export to spreadsheet | Outcome item | Exists to change how customers produce records |
| 5 | Route-level reports | Outcome item | Exists to change how planners find problem routes |
| 6 | Gateway firmware update tool | Enabler | Lets settings be changed without a visit. No customer result of its own |
| 7 | Custom dashboards | Outcome item | Exists to change what managers can see |
| 8 | Partner API | Outcome item | Exists to change how partners get data |
| 9 | Audit report template | Obligation | Promised to a customer. Kept as stated |

Count: 7 outcome items, 1 enabler, 1 obligation. Total 9.

> Regulation check: ask your compliance owner whether any item is required by a rule or needs approval. This skill does not state the rule.

**Step 2, "So what?" on the outcome items.**

| Item | Ask 1 | Ask 2 | Ask 3 | Decision |
|---|---|---|---|---|
| Dark mode | Easier to read in the dark | Fewer eye strain complaints | No complaints are tracked | Nothing measurable after three asks. Park |
| SMS alerts | Managers see a breach sooner | They act sooner | Less spoilage | Measurable: minutes to acknowledge. Write the outcome |
| Custom dashboards | Managers see more | Unknown which question they cannot answer today | Not reached | Describable, not measurable. Write a draft outcome, set a learning milestone (5 customer interviews) and label it Keep, because its window is next quarter |

**Step 4, merge and cap.** Item 6 (firmware tool) is an enabler, so it merges into O3 (fewer technician visits). Item 1 (battery redesign) is kept as the option for O3. Item 4 (export) is folded into O2 as an option, so it is labelled Merge. The audit template is an obligation, kept as stated, with no outcome of its own. O3 needs the firmware tool to change settings remotely, so step 8 moves the enabler from Q4 to Q3. Custom dashboards is in Q4, which is next quarter, so it is labelled Keep with a learning milestone, not Later. Outcomes: three in Q3 (O1, O2, O3) and two in Q4 (O4, O5). All are within the cap of five per quarter.

**Step 5, metric rules.**

| Outcome | Baseline known? | Similar work shipped? | Rule applied |
|---|---|---|---|
| O1 acknowledge time | Yes, 47 minutes | Yes, in-app alerts | Point target: 15 minutes |
| O2 audit record time | No | Not applicable | Learning milestone: time 15 customers by week 4 |
| O3 technician visits | Yes, 38 per 100 sensors per year | Yes, a prior battery revision | Point target: 20 |
| O4 repeat breaches | No | No | Learning milestone by end of Q3. The Q4 window gives direction only |
| O5 support contacts asking for a figure | No (renewal at 85% is context, not this outcome's metric) | No | Direction only, learning milestone: 5 interviews by end of Q4 |

Arithmetic checks:
- Doubling battery life should roughly halve battery visits: 38 / 2 = 19. This assumes every visit is a battery visit (see Gaps). A target of 20 leaves room for other visits.
- 38 to 20 is 18 fewer visits per 100 sensors, a drop of 18 / 38 = 47%.
- Customers with a spoilage claim: 1,400 x 0.18 = 252 now. A target of 12% gives 1,400 x 0.12 = 168. That is 84 fewer customers.
- Renewals: 1,400 x 0.85 = 1,190 now. At 90%, 1,400 x 0.90 = 1,260. That is 70 more renewals.

**Step 7, windows.** Q3 outcomes have a metric, a baseline and a target, or a learning milestone. Q4 has direction. Later holds the problem only.

## 5. The filled output

```markdown
# Outcome roadmap: sensors and app, second half of the year

**Company objectives used:** CO1 cut food spoilage for customers. CO2 renew at least 90% of customers.
**Depth:** Standard

## From outputs to outcomes

| Original item | Original quarter | Type | Outcome | Decision |
|---|---|---|---|---|
| Sensor battery redesign | Q3 | Outcome item | O3 | Keep |
| Mobile app dark mode | Q3 | Outcome item | None found after three asks | Park |
| SMS alerts | Q3 | Outcome item | O1 | Keep |
| Export to spreadsheet | Q3 | Outcome item | O2 (as an option) | Merge |
| Audit report template | Q3 | Obligation | None. Kept as stated | Keep |
| Route-level reports | Q4 | Outcome item | O4 | Keep |
| Gateway firmware update tool | Q4, moved to Q3 | Enabler | O3 (enables fewer visits) | Merge |
| Custom dashboards | Q4 | Outcome item | O5 (learning milestone) | Keep |
| Partner API | Later | Outcome item | Problem only | Later |

Decisions: 5 Keep, 2 Merge, 1 Park, 1 Later. Total 9.

## Outcomes by quarter

### Q3

**Outcome O1:** Enable shift managers at small distributors to act on a temperature breach within 15 minutes so that fewer customers have a spoilage claim.

| Field | Value |
|---|---|
| Items (options) | SMS alerts. Alternatives: push alert, automated call |
| Primary metric | Median minutes from breach to first acknowledgement |
| Baseline | 47 minutes |
| Target (illustrative) | 15 minutes by end of Q3 |
| Guardrail | Share of alerts marked "not an issue". Team baseline needed. At or below baseline |
| Riskiest assumption and test | Managers read texts during a shift. Test: 4 week pilot with 40 customers |
| Depends on | Nothing |

**Outcome O2:** Enable compliance managers to hand an auditor a full temperature record in under 10 minutes so that customers do not leave after a failed audit.

| Field | Value |
|---|---|
| Items (options) | Export to spreadsheet. Alternative: a shareable report link |
| Primary metric | Median minutes to produce a record |
| Baseline | Not known. Learning milestone: by week 4, time 15 customers producing a record today |
| Target (illustrative) | Set after week 4. Draft: under 10 minutes |
| Guardrail | Export error reports per 100 exports. Team baseline needed |
| Riskiest assumption and test | Auditors accept the exported format. Test: show the export to 5 customers who were audited this year |
| Depends on | Nothing |

**Outcome O3:** Enable operations leads to leave sensors in place for 24 months so that field visit cost falls and fewer sensors go dark.

| Field | Value |
|---|---|
| Items (options) | Sensor battery redesign |
| Primary metric | Technician visits per 100 sensors per year |
| Baseline | 38 |
| Target (illustrative) | 20 by the end of next year. Q3 learning milestone: by end of Q3, know whether the accelerated lab test supports 24 months |
| Guardrail | Sensor data gaps per sensor per month. Team baseline needed |
| Riskiest assumption and test | Customers do not move sensors often enough to cause visits. Test: review visit logs for the last 12 months |
| Depends on | Gateway firmware update tool (Q3, enabler, moved from Q4) for remote settings changes. Owner: [insert owner] |

### Q4

**Outcome O4:** Enable route planners to find their two worst routes in a week so that repeat breaches fall.

| Field | Value |
|---|---|
| Items (options) | Route-level reports |
| Primary metric | Repeat breaches (same route, within 30 days) per 100 routes |
| Baseline | Not known. Learning milestone: by end of Q3, count repeat breaches for 30 customers from exported data |
| Target (illustrative) | Direction only: down. Proposed, not promised |
| Guardrail | Report page load time. Team baseline needed |
| Riskiest assumption and test | Breaches repeat by route, not by driver or time of day. Test: the same 30 customer data pull |
| Depends on | Export to spreadsheet (O2) for the data pull. Owner: [insert owner] |

**Outcome O5:** Enable site managers to see the figure they need without asking support so that renewal rises.

| Field | Value |
|---|---|
| Items (options) | Custom dashboards |
| Primary metric | Support contacts asking for a figure the product does not show, per 100 customers per month (direction only until the learning milestone is met) |
| Baseline | Not known. Learning milestone: by end of Q4, 5 customer interviews to find the question managers cannot answer today, and a count of those support contacts. The renewal rate (85%, PM-given) is the company-level result, not this outcome's target |
| Target (illustrative) | Direction only: up. Proposed, not promised |
| Guardrail | Dashboard load time. Team baseline needed |
| Riskiest assumption and test | The unanswered question is one a dashboard can answer. Test: the 5 interviews |
| Depends on | Nothing |

### Later

- Partner API. Problem: partners cannot pull data. Next step: 5 partner conversations to size demand.

## Obligations and fixed dates

| Item | Owner | Date | Reason |
|---|---|---|---|
| Audit report template | Sales lead | End of Q3 | Promised to one large customer. Kept as stated, with no invented outcome. It may feed O2 |

## Strategic context

- How the outcomes line up with company objectives: O1 and O4 serve CO1 (cut spoilage). O3 mainly cuts visit cost, which neither objective names. Its link to CO1 is fewer sensors going dark, an assumption to test. The shared assumption is that customers with a spoilage claim fall from 18% (252 of 1,400) to 12% (illustrative, 168), which is 84 fewer customers. That change depends on O1, O3 and O4 together, so it is not the target of any one of them. O2 and O5 serve CO2 (renew at least 90%). The renewal rise from 85% (1,190 customers) to 90% (1,260), which is 70 more, depends on O1, O2, O3 and O5 together. It is a shared assumption, not the target of any one outcome.
- Key assumptions about customers: managers act on alerts during shifts; auditors accept exports; sensors stay where they are placed.
- What would change this roadmap: the O1 pilot shows managers ignore texts; the lab test does not support 24 months; the week 4 audit timing shows record time is already under 10 minutes.

## Gaps and unknowns

- Guardrail baselines (false alerts, export errors, sensor gaps, page load) are not known.
- The audit record time and repeat breach rate are not measured. Both are learning milestones.
- All baselines (except those the PM gave) and all targets are illustrative. Replace them.
- Dark mode is parked with no outcome. The PM decides whether to keep it for other reasons.
- Whether the regulation check applies to the audit template has not been asked.
- Dependency owners for the firmware tool and the export to spreadsheet (O2) are not named.
- The 38 / 2 = 19 estimate assumes every technician visit is a battery visit. The visit log has not confirmed it.
- The 12% spoilage-claim figure is illustrative. It is a shared assumption in the strategic context, not a metric of any single outcome.
- Custom dashboards is kept with a learning milestone because its window is next quarter, not after it. The PM decides whether that holds.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, short list:** "Our roadmap is: redesign settings page, add two-factor login, speed up search. Turn it into outcomes."
2. **Standard, with a fixed date:** "Here is our roadmap for next year. Rewrite it as outcomes. The sales team has promised the reporting module to a customer by June."
3. **Fixing weak outcomes:** "Our outcome statements are 'improve the dashboard experience', 'delight users' and 'modernise onboarding'. Make them testable and tell me which have no real outcome yet."
