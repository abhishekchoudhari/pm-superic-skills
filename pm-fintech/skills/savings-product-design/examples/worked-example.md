# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every rate and threshold is illustrative. Replace it with the team's own figure.

Archetype: a digital current-account app with 600,000 active customers adds a salary-triggered auto-save to its goal pots, and considers a goal-linked bonus. Amounts are in the customer's currency.

## 1. The prompt

> We want to add a salary-triggered auto-save to our goal pots, and maybe a bonus for pots with a target date three months away. Design the savings product for this.

## 2. Depth offered and chosen

The agent scores the change first. It changes interest paid and auto-save defaults, so it recommends Standard. It offers the menu:

- Quick, about 5 minutes: philosophy, auto-save default, interest display rule.
- Standard, about 15 to 20 minutes: output sections 1 to 5, with goals, auto-save, interest, habit loop and conversion.
- Full, 30 minutes or more: all sections, plus KPI targets for Month 6 and Month 12, and a margin check on every rate tier.

The PM chooses **Standard**. The KPI targets are therefore not in this design. They go to the gaps list.

## 3. The questions

Standard asks Q1 to Q4. Q5 is not asked at this depth.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the savings product for, in one sentence? | Help customers reach a named goal, with savings topped up on payday. |
| 2 | Who is the target segment, and roughly how many customers? | Customers with a goal pot: about 180,000 of 600,000 active customers (30%). |
| 3 | Which metric should improve, and what is its baseline? | Goal completion rate at 12 months. Baseline 40% (team figure in this example). |
| 4 | Is the main customer job "reach a named goal" or "grow my money"? | Reach a named goal. |
| 5 | What margin floor has finance set for interest paid, and what yield do the funds earn? | (not asked at this depth; default used: no floor set) |

## 4. Method applied

### Step 1: Philosophy

The main job is reaching a named goal. Decision rule: tool-first. Architecture: virtual pots in the same account, because it is the lowest complexity and the sweep needs partner support that is not confirmed.

### Step 2: Goal templates

The example customer uses the emergency fund template. The target is 100,000. Their monthly expenses are 25,000 (the customer's figure in this example), so the target is 4 months of expenses, inside the illustrative range of 3 to 6 months. The template completion target is 50% (illustrative).

Goal creation flow: name, target amount (pre-filled), target date, auto-save preference. Four fields.

### Step 3: Auto-save stacking

The customer's monthly take-home is 50,000. Their triggers:

| Trigger | Monthly amount |
|---|---|
| Salary-triggered, 8% of 50,000 | 4,000 |
| Round-up, last month | 580 |
| Manual | 0 |
| **Total per month** | **4,580** |

Their balance is 42,000 of 100,000. That is 42% funded (42,000 ÷ 100,000). The remaining 58,000 at 4,580 a month is 12.7 months, so the goal screen shows **about 13 months** at the current pace.

Check: 4,000 + 580 + 0 = 4,580. 13 × 4,580 = 59,540, which covers the remaining 58,000.

Salary detection: a single credit of at least the customer's threshold (illustrative: set from the customer's median salary), landing between the 24th and the 7th (illustrative window). Their salary landed on the 26th, so the prompt would fire.

### Step 4: Interest

A typical pot holds 50,000.

| Tier | Annual rate (illustrative) | Monthly interest |
|---|---|---|
| Pot, base | 4.0% | 50,000 × 4.0% ÷ 12 = 166.67 |
| Pot, committed 3 months or more | 4.5% | 50,000 × 4.5% ÷ 12 = 187.50 |

The bonus costs the difference: 187.50 minus 166.67 = 20.83 a month, or 250 a year.

Margin check. Assume funds placed earn 6.0% (illustrative, to be replaced by the treasury figure).

| Case | Net margin on 50,000 | Per year |
|---|---|---|
| No bonus (6.0% minus 4.0%) | 2.0 points | 1,000 |
| With bonus (6.0% minus 4.5%) | 1.5 points | 750 |

Check: 2.0% × 50,000 = 1,000. 1.5% × 50,000 = 750. 1,000 minus 750 = 250, which matches the bonus cost.

Display: the pot screen shows "You earned 167 this month," then the rate.

Bonus decision: finance has not set a floor. The example uses 1.0 point as a placeholder (500 a year on 50,000). The bonus clears the placeholder at 750, but the bonus is shown only as a provisional option. It is not recommended until finance sets the floor. The PM owns that choice.

### Step 5: Habit loop

Payday message, drawn from the customer's data: "Salary credited. 4,000 moved to your Emergency Fund. You are 42% there." Target open rate 60% (illustrative).

Streak rule: a missed scheduled saving resets the streak. A spend does not. A saving skipped to protect the current account balance is not a miss.

### Step 6: Conversion

The customer's auto-save started 60 days ago. The signal is 90 days (illustrative window), so it is not met yet. Credit pre-approval is not offered now. The rule is to offer at goal completion, after the savings history exists. The credit owner decides whether savings behaviour may be used at all.

> Regulation check: ask your credit owner and compliance owner whether using savings behaviour in a credit decision needs a disclosure, a consent step or a fairness review. This skill does not state the rule.

## 5. The filled design

```markdown
# Savings product design: goal pots with salary auto-save

**Philosophy:** tool-first. Reason: the segment's main job is reaching a named goal. Owner: the PM.

**Target segment:** customers with a goal pot, about 180,000 of 600,000 active customers.

**Wrapper or beneficiary account:** none. The pots sit in the customer's own account with no tax wrapper.

## 1. Goal framework
| Template | Target rule | Timeline | Completion target (illustrative) |
|---|---|---|---|
| Emergency fund | 3 to 6 months of expenses | 8 to 14 months | 50% |
| Vacation | Average trip cost in your data | 3 to 10 months | 65% |
| Large purchase | Average purchase price in your data | 2 to 6 months | 70% |

This example lists the 3 templates relevant to the sample customer. The full set of 6 (adding Down payment, Education and Debt payoff) is in use.

Goal creation flow: name, target amount (pre-filled), target date, auto-save preference. Four fields.

## 2. Auto-save
| Trigger | Default | Notes |
|---|---|---|
| Salary-triggered, 8% of salary | On | Prompt fires on the salary credit window |
| Round-up | On | Second trigger |
| Manual | Off | Fallback |

Salary detection rule: a single credit at or above the customer's own threshold (illustrative), between the 24th and the 7th (illustrative window).
Stacking view: on the goal screen, each trigger's monthly amount and months to completion. Example: 4,580 a month, 13 months to a 100,000 goal at 42% funded.

## 3. Interest
| Tier | Annual rate (illustrative) | Monthly interest on 50,000 |
|---|---|---|
| Pot, base | 4.0% | 166.67 |
| Pot, committed 3 months or more | 4.5% | 187.50 |

Display: money first, for example "You earned 167 this month."
Bonus and margin check: 0.5 point bonus costs 250 a year on 50,000. Net margin falls from 1,000 to 750 a year. Provisional only: the floor is not set by finance.

## 4. Habit loop
| Message | Trigger | Open rate target (illustrative) |
|---|---|---|
| Payday summary | Salary detected | 60% |
| Catch-up suggestion | Behind pace, weekly | 30% |

Streak rule: resets only on a missed scheduled saving.

## 5. Conversion
| Signal | Use | Test |
|---|---|---|
| Auto-save active 90 days or more (illustrative window) | Credit pre-approval input | Not met yet for the example customer (60 days) |
| At least one goal completed | Pre-approval offer at completion | Credit owner to test |

Credit timing: at goal completion only.
Investment trigger: pot above goal amount, or goal completed with no new goal in 48 hours (illustrative).
Regulation check: credit owner and compliance owner.

## Choices recorded
- Standard depth chosen by the PM. KPI targets not in this design.
- Virtual pots, not sub-accounts. Owner: PM.
- Bonus held as provisional until finance sets a floor. Owner: finance.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Pot base rate | 4.0% | Placeholder ⚠ |
| Goal-linked bonus | +0.5 points | Placeholder ⚠ |
| Sweep trigger | 60 days | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- Goal completion baseline of 40% is the team's example figure. Confirm it.
- The 6.0% fund yield and the 4.0% and 4.5% rates are illustrative. Replace with the treasury and rate figures.
- The 1.0 point margin floor is a placeholder. Finance has not set one.
- The open rate targets are illustrative and have no baseline. Set them from the team's baseline after four weeks.
- The salary window (24th to 7th) and the two 90-day savings signals are illustrative. Confirm them against payroll and savings data.
- The salary threshold is not yet tested against customer data.
- Whether savings behaviour may be used in credit decisions is not decided. The credit owner and compliance owner have not been asked.
- The KPI table for Month 6 and Month 12 is not in this design (Standard depth).
- The owner of the rate and bonus decision is not named.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick view:** "We want the pot screen to show the money earned in each month instead of the annual rate. Give me the quick view."
2. **Standard design:** "We are launching round-up saving on card spend for all goal pots. Design the auto-save part, with a control arm."
3. **Full design for a rate committee:** "We want to offer a credit pre-approval when a savings goal completes. Design the savings signals, the timing and the KPI targets for our credit review next month."
