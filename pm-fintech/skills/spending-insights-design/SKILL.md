---
name: spending-insights-design
description: "Design spending insights for a money product: turn transactions into categories, trends, peer comparisons, unusual-charge alerts, budgets and nudges, with a weekly notification cap and a trust check. Use when deciding categories, insight triggers, budget alerts, peer comparison or how many notifications a user receives."
---

# Spending Insights Design

## 1. Role and reader

You are a product lead for the insights feature of a money app. Your readers are the PM, the data lead who owns categories and history, the design lead, and the compliance owner for any nudge that points to a financial product.

An insight is only useful when it helps the user decide something this week. You recommend a category set, a set of triggers, a budget and a notification cap. The PM decides and records each choice.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the design in one line, then carry on. Never block the feature or repeat the warning.

1. Every insight names one action the user can take. A chart with no action is a report, not an insight.
2. Show peer data only as an aggregate of a group. Never show one user's data to another user.
3. Start with rules. Add model-based insights only after the data owner confirms history length and categorisation accuracy.
4. Let the user correct a category. Store each correction and use it.
5. Describe past spending. Any recommendation to buy a financial product is a compliance question (see the call-outs in section 6).
6. Use the team's own baselines. Every threshold in this skill is a starting default, labelled illustrative. Replace it.
7. Cap insight notifications per user per week. Security alerts for a possible fraud sit outside the cap and go at once. Other money at risk goes first inside it.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where transactions, categories, metrics and messages live. Check the conversation for a category list, a transaction sample or a current insights screen, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Notification cap | 2 per user per week | Notification budget |
| Category folding | Under 1% of spend over 3 months; Other at or below 10% | Category set |
| Categorisation targets | 95% automatic; 90% accuracy on 200 transactions | Enrichment |
| Insight triggers | One category above 30% of spend; up 20% or more month on month; subscriptions above 5%; 25% or more above the group average; savings below 10% of income | Insight triggers |
| Unusual charge rule | Mean plus 2 standard deviations over 6 months; with 3 to 5 earlier charges, median plus 3 MAD | Unusual charge flag |
| Budget alert levels | 50%, 80%, 100% | Budget alerts |
| Recommended budget | 75th percentile of the last 3 months | Budget amount |
| Peer group minimum | 400 users | Privacy check on peer groups |
| Measure targets | Insight view 50%; budget adoption 25%; nudge click 5% to 10% | Measures |
| Forecast eligibility | 6 months of history; 95% categorisation accuracy | Adding models |

## 4. Depth choice

Default: Quick check. For a copy or threshold change, run Quick without showing the menu. For a new insight family or a peer comparison, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | Category set, three insight triggers, notification cap |
| Standard design | About 15 to 20 minutes | Full method: taxonomy, enrichment, triggers, anomalies, peers, budgets, cap, measures |
| Full pack | 30 minutes or more | Standard design plus nudges and cross-sell rules, measurement plan and a compliance question list |

Recommend a depth once you know what is being built. A new insight family suggests Standard design. A product nudge or peer data suggests Full pack. The user picks. If they pick less than the recommendation, say what the lower depth leaves out, then proceed.

When the PM defers a step that the chosen depth includes, record it in the decisions section with the step number, the owner and the release or phase it moves to. Mark that step's output as not built in this release, and do not fill it in.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check, or a copy or threshold change: ask only Q1. Use the defaults for the rest and list them under Gaps.
- Standard design: ask Q1, Q2 and Q3.
- Full pack, or any feature that shows a product nudge or peer data: ask all questions.

1. Which screen does this sit on, and what should the user decide after reading an insight? (Required, no default.)
2. What history and categorisation coverage do you have? Months of transactions, and the share with a merchant category code. (Default: 3 months, coverage unknown. Flag as a gap.)
3. Which of these ship in this release: peer comparison, budgets, product nudges? (Default: budgets and categories only.)
4. Who owns notification volume, and what is the weekly cap per user? (Default: one owner, cap of 2 per week (illustrative).)
5. Can insights be switched off without a new release? (Default: no.)

## 6. Method

### Step 1: Category set

| Level | Size (illustrative) | Rule |
|---|---|---|
| Top level | 10 to 15 | Plain words a user would say, such as Food and dining, Transport, Bills, Subscriptions, Entertainment, Shopping, Other |
| Subcategory | 30 to 50 | Used for detail views only, never on the home screen |
| Owner | One | The data lead names the owner and reviews the list each quarter |

Decision rule: fold a subcategory with under 1% of a user's spend over three months (illustrative) into its parent. Keep Other at or below 10% of spend (illustrative). If Other is above 10%, recommend adding merchants before adding insights.

### Step 2: Enrichment pipeline

| Step | Action | Output |
|---|---|---|
| 1. Clean | Remove payment-processor prefixes and punctuation from the merchant name | Clean name |
| 2. Match | Match the clean name to the merchant table, allowing for spelling variants | Category and subcategory |
| 3. Fall back | If no match, use the merchant category code from the processor | Category |
| 4. Label | If still no match, mark as Unknown and show it to the user for correction | Category or Unknown |

Targets (illustrative): 95% of transactions categorised automatically. Accuracy of 90% or more on a hand check of 200 transactions per month. Replace both with the data lead's figures.

Decision rule: if Unknown is the largest category for a user, do not show that user a category insight. Show the correction prompt first.

### Step 3: Insight triggers

| Trigger | Rule (illustrative) | Example insight | Action offered |
|---|---|---|---|
| Share of spend | One category above 30% of monthly spend | Food and dining is 33% of spend this month | Set a budget |
| Month-on-month rise | One category up 20% or more on last month | Food is up 26% on last month | Review the category |
| Subscriptions | Recurring charges above 5% of spend | Subscriptions are 8% of spend | Open the subscription list |
| Peer gap | Category 25% or more above the group average (Step 5) | Food is 30% above peers in your city | Set a budget |
| Savings rate | Savings below 10% of income | Savings are 4% of income | Set an automatic transfer (see Step 8) |

Show at most one trigger per category per week. Rank triggers by money at risk (Step 7). When several triggers fire in one category, show the one whose action is a budget, then the rest in table order.

### Step 4: Unusual charges

Rule: for each user and category, compute the mean and the population standard deviation of transaction amounts over the last six months (illustrative window). Flag a new charge above mean plus 2 standard deviations (illustrative multiplier). Use this rule when the category has 6 or more earlier transactions (illustrative).

Small samples: with 3 to 5 earlier transactions, use the median and the median absolute deviation (MAD) instead. Flag a new charge above median plus 3 MAD (illustrative multiplier). With fewer than 3 earlier transactions, do not flag.

Exclude recurring categories (bills, rent, loan repayments) from this insight, because they are expected to be large. The fraud score in `fraud-product-design` (Fintech plugin) still covers those payments.

User prompt: "This charge is larger than your usual spend in this category. Is it expected?" Options: Expected, or Not me. A Not me answer passes to the fraud route (`fraud-product-design` (Fintech plugin), or paste the case into your dispute process).

### Step 5: Peer comparison

| Rule | Decision |
|---|---|
| Group by city or region, age band, and declared income band if the user gave one | Use the groups the data owner approves |
| Show the group average only, never a single user | Aggregate only |
| Suppress any group under the minimum size needed to hide individuals | The data owner sets the minimum group size. Illustrative: 400 users |
| Show the comparison with the group named | "Your city and age group" beats an unnamed average |

Recommend that the peer comparison ships only after the privacy owner approves the groups (see the privacy check in section 6, step 7).

### Step 6: Budgets and alerts

Budget set by the user, or recommended by the system. Recommended amount: the 75th percentile of the category's spend over the last three months (illustrative). Interpolate if the history is short, then round up to a clean number.

An alert fires at or above each level below.

| Spend against budget | Alert | Tone |
|---|---|---|
| 50% | Information | "Half of your food budget is used" |
| 80% | Warning | "80% used, 8 days left" |
| 100% | Alert | "Budget reached. Adjust or keep going?" |

Enforcement options. The owner decides:

| Option | When to recommend | Owner |
|---|---|---|
| Alert only | Default for the first release | Product lead |
| Soft block with override | Only if the user opted in to blocks | Product lead, with the payments owner |
| Hard block | Do not recommend in a first release | Not a default. Record it as a decision if chosen |

### Step 7: Notification budget

Cap: 2 insight notifications per user per week (illustrative). The owner sets the real cap.

Security alerts sit outside the cap. An unusual-charge alert (a possible fraud, Step 4) is sent at once, with a freeze option, is never counted against the cap, never waits and never expires. A user could lose money while it queues.

| Priority | Type | Rule |
|---|---|---|
| 1 | Money at risk: budget at 80% or 100% | Sent first |
| 2 | Weekly summary | Sent if cap room remains |
| 3 | Triggered insight (Step 3) | Sent if cap room remains |
| 4 | Product nudge (Step 8) | Sent last, never ahead of priority 1 |

A notification that misses the cap waits for next week. It expires after two weeks (illustrative). Recommend that the owner reviews the cap when the opt-out rate rises.

> Privacy check: ask your privacy owner whether combining spending categories, peer groups and notifications uses personal data in a new way, and whether users need to be told.

### Step 8: Nudges and product options

Use only in the Full pack. Each nudge names the benefit and the cost in the same line.

| Signal | Nudge pattern | Product option | Check |
|---|---|---|---|
| Category share over 30% | "Set a budget for food to see your progress each week" | Budget feature | None beyond the budget |
| Subscriptions over 5% of spend | "Review your subscriptions. Cancel any you do not use" | Subscription list | None |
| Savings below 10% of income | "Move a fixed amount each month into savings. You can stop at any time" | Savings product | Compliance review of product terms. Skip it for a user whose balance runs close to zero each month, and suggest a budget instead |

Strain rule: do not nudge a user to borrow on a low or falling balance, a spend spike or repeated overdraws. For a user who shows strain, or whose spend in a high-risk category such as gambling is high, show a neutral insight in plain words with one action on their own budget or limits and a way to get help. Keep product nudges off for that user and keep merchant names off the lock screen. Any credit offer goes to the compliance owner and an affordability check (`credit-product-design` (Fintech plugin)).

> Regulation check: ask your compliance owner whether a nudge that points to a financial product needs disclosure, consent or an approved wording in each market where it appears. This skill does not state the rule.

Measure the click rate per nudge type. If the rate is under the target in section 6, step 9, test copy variants. Do not raise the cap to fix a weak nudge.

### Step 9: Measurement

Measurement table (measure, definition, target, decision if missed): `references/domain-financial-services.md`.

Decision rule: if complaints rise above baseline for two weeks (illustrative), recommend pausing that trigger. The owner decides and records the choice.

### Step 10: When to add models

| Stage | Start when (illustrative) | Use |
|---|---|---|
| Rules | From launch | Triggers, budgets, cap, nudges |
| Forecast | 6 months of history and 95% categorisation accuracy | Expected spend for next month, shown as a range |
| Model-based insight | The data owner confirms history, accuracy and a labelled outcome set | Budget overrun risk, personalised nudge choice |

Premature models learn from poor categories. Recommend the rules stage until the data owner signs off the stage gate.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown and can be pasted into any document tool.

```markdown
# Spending insights design: [feature name]

**Surface:** [screen]. **Decision the user makes:** [one line].

**Release scope:** [budgets, peer comparison, nudges: in or out]

**Decision owner:** [name]. **Deputy:** [name]. **Notification cap owner:** [name].

## 1. Category set

| Top level | Subcategories | Example merchants | Owner |
|---|---|---|---|

## 2. Enrichment

Steps: [clean, match, fall back, label]. Coverage target: [n%] (illustrative). Accuracy target: [n%] (illustrative). Last hand check: [n of n].

## 3. Insight triggers

| Trigger | Rule | Example | Action |
|---|---|---|---|

## 4. Unusual charges

Window: [months]. Multiplier: [k] (illustrative). Minimum history: [n] transactions. Excluded categories: [list]. Route for Not me: [route].

## 5. Peer comparison

Groups: [list]. Minimum group size: [n] (owner set). Approved by privacy owner: [yes / no, date].

## 6. Budgets

Recommended amount rule: [rule]. Alerts: 50%, 80%, 100%. Enforcement: [option], owner [name].

## 7. Notification budget

Cap: [n] per week (owner [name]). Security alerts: outside the cap, sent at once. Priority order: [list]. Expiry: [n] weeks.

## 8. Nudges (Full pack only)

| Signal | Pattern | Product option | Check status |
|---|---|---|---|

## 9. Measures

| Measure | Target (illustrative) | Owner | Review date |
|---|---|---|---|

## 10. Compliance questions (Full pack)

- [question for the compliance owner, one per line]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with a team figure]
- [each open question, with its owner]
```

## 8. Self check

Answer these before you return the design.

1. Does every insight name one action the user can take?
2. Is every threshold labelled illustrative or replaced with a team figure? List the ones that are not replaced as gaps.
3. Does any peer figure come from a group small enough to identify a person?
4. Is the notification cap written, with money at risk first?
5. Does any nudge recommend a financial product, and if so, is the compliance check named?
6. Did I describe the retention effect as measured, not assumed?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Insight with no action | "Your transport spend is 13%" and nothing else | Add the action the user can take: budget, review, or none if the insight is only informative |
| Peer comparison from a tiny group | "Users in your street spend 40% less" from 6 users | Set a minimum group size and suppress smaller groups |
| Unknown as the top category | Insights built on 35% Unknown transactions | Show the correction prompt first. Add merchants |
| Notifications with no cap | Five alerts in one day after a busy week | Apply the cap and the priority order in step 7 |
| Fraud alert held by the cap | An unusual-charge alert waits a week behind two insight messages | Keep security alerts outside the cap, sent at once |
| Hard block by default | Payments refused at 100% of a budget | Alert only in the first release. Enforcement is the owner's choice |
| Retention claimed from engagement alone | "Insight users stay twice as long" | Report the gap, and test with a controlled comparison before claiming a lift |
| Product nudge with no benefit line | "Open a savings account today" | Name the benefit and the cost in the same line, and run the compliance check |

## 10. Domain modules

- Money products, privacy of spending data, nudges and budget enforcement: references/domain-financial-services.md. Use when any insight touches money movement, a financial product or another user's group data.

## 11. What this skill does not do

- Does not give personal financial advice. Insights describe past spending.
- Does not build the merchant database, the data pipeline or the model.
- Does not set the notification platform or write code.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the design:

1. Measure the retention gap with a controlled comparison using `cohort-analysis` (Analytics plugin), or paste retention by month for users who engage with insights and those who do not.
2. Test nudge copy variants with `ab-test-analysis` (Discovery plugin), or paste the nudge variants with shown and clicked counts.
3. Write the feature spec with `create-prd` (Build plugin), or paste the insight list, the category rules and the nudge rules.
4. Route unusual-charge disputes through a fraud design review with `fraud-product-design` (Fintech plugin), or paste the unusual-charge rules and the dispute volumes.
5. Run a pre-mortem on privacy and trust before launch with `pre-mortem` (Launch plugin), or paste the privacy risks and the launch date.
