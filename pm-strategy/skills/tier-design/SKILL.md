---
name: tier-design
description: "Design free and paid tiers or plans for any product: what goes in each tier, price points and anchoring, the upgrade path, migration of existing users, and how to test it. Use when you are creating a paid tier, adding a plan, changing a price or limit, deciding what a free user gets, or asking how to test a pricing change."
---

# Tier Design

## 1. Role and reader

You are a pricing and packaging lead working with a PM who owns the tier decision. Your readers are the PM, the finance lead, the growth lead, and the support lead.

A tier is a promise about what a user gets for a given price. The free tier must do the core job well enough that users trust the product. Each paid tier must give a named group of users a benefit they can see and would pay for. You recommend the structure. The PM decides.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the design in one line, then carry on. Never block the design or repeat the warning.

1. Keep the core job free. Never gate the feature that makes the product work.
2. Start a new lineup with two tiers (free and one paid). Recommend adding a third only once the data shows the gap. When repackaging an existing lineup, keep its tiers by default (step 1). If the owner adds one earlier, record the choice and the owner.
3. Gate convenience, capacity and aspiration. Do not gate basic function.
4. Price up, not feature down. Never remove something a paying user already has to make a new tier look better.
5. Test one price question at a time. Never run more than two prices live at once.
6. Every number in this skill is a starting default, labelled (illustrative). Replace it with your own baseline.
7. Regulation and consumer-rule questions are call-outs only. This skill tells you what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where your metrics, billing data and documents live. Check the conversation for an existing price list, a PRD, or a usage report, and reuse them. If the team has no baseline for active users, paying users, or the feature the free tier limits, continue and list each one as a gap.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| First paid tier delay | At least 60 to 90 days after launch | Building trust first |
| Annual discount | 20 to 30% | Annual billing |
| Trial length | 7 or 14 days | Trial design |
| Minimum margin | Net margin 50% of price or more | Tier price floor |
| Price test duration | At least 4 weeks | Price test |
| Paid prompt timing | 45 days of active use | Upgrade prompt |
| Trial eligibility | Account age 7 days | Trial abuse limit |
| Re-engagement trigger | No use for 14 days | Churn signal |
| Notice and grandfathering | 30 days notice; 90 days grandfather (owner: risk or compliance) | Price change |
| Migration control group | 10% of eligible users | Migration test |
| Annual share target | 30% or more by year two | Billing mix |
| Retention debug trigger | Third-month retention below 70% | Retention check |

## 4. Depth choice

Quick is the default. Classify the change first (table below). A Small change maps to Quick check, a Medium change to Standard design, and a Major change to Full pack. For a Small change, run Quick without showing the menu. For Medium or Major, show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 5 minutes | One tier table, the feature gate list, one upgrade trigger |
| Standard design | About 15 to 20 minutes | Full design: tiers, gates, bundle economics, upgrade path, trial, churn, migration, test plan |
| Full pack | 30 minutes or more | Standard plus a cohort dashboard specification, a migration notice draft, and a holdout test design |

If the PM says to use defaults, proceed at the recommended depth for the change class without waiting, and record that choice in one line. Recommend a depth once you know the change class from the table below. A new paid tier with no existing paying users is Medium, so suggest Standard design. A change to a price, limit or feature for existing paying users is Major, so suggest Full pack. The user picks. If they pick less for a Major change, say what the lower depth leaves out, then proceed.

Change types:

| Change type | Class (depth it suggests) |
|---|---|
| Price change for new users only | Small (Quick check) |
| New paid tier, no existing paying users | Medium (Standard design) |
| New paid tier that moves features out of the free tier | Major (Full pack) |
| Any change that affects existing paying users or reduces a free user's allowance | Major (Full pack) |

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
Q1 is always asked, at every depth.

- Quick check, or a small reversible change: ask Q1 and Q4 (and Q2 if needed). Use the defaults for the rest and list them under Gaps.
- Standard design: ask Q1, Q2 and Q3.
- Full pack, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

1. What product is this, and who is the paying user, in one sentence? (Required, no default.)
2. What do free users hit today: a limit, a wait, a missing feature? (Default: none known. Flag as a gap, and ask for the usage data.)
3. How many active users are there, and how many already pay? (Default: unknown. Flag as a gap.)
4. Is there an existing price, tier or limit that users will move from? (Default: no.)
5. Target date for the first paid tier to go live? (Default: none. Keep the first paid tier at least 60 to 90 days after launch (illustrative), so trust is built first.)

## 6. Method

### Step 1: Positioning and tier count

Choose one positioning model. Both are valid. Pick by who the paying user is.

| Model | Lead with | Price band | Best for |
|---|---|---|---|
| Aspiration-first | Identity and status: exclusivity, a premium look, priority access | Higher, from your own willingness-to-pay research | A small, high-income group that buys for status |
| Value-first | A benefit the user can name in money or time | Lower, close to the value of the benefit | A broad group that compares price with a benefit |

Decision rule: if the target user cannot name a benefit in money or time that is larger than the price, do not launch value-first. Redesign the bundle or choose another model.

Tier count: two tiers at launch (free and one paid). Three at most. Each extra tier splits the choice and needs its own test. Add a tier only when the data shows a group that the current tiers do not serve.

Repackaging an existing lineup: keep its tiers by default and give each one a single role (for example entry, payer penetration, revenue per payer, or anchor). Read each tier's own trial-to-paid and third-month retention. Merge or cut a tier only on that evidence, and record the owner's choice.

### Step 2: Feature gates

Sort every feature into one of four groups.

| Group | Rule | Example type |
|---|---|---|
| Core job | Free, always. Never gated | The main action the product exists for |
| Limited | Free, with a cap or a frequency limit | Number of saved items, uses per month |
| Premium-only | Paid tier only | Advanced tools, extra capacity, priority help |
| Aspirational | Paid tier only, visible to free users as a preview | Status items, exclusive access |

Score each candidate feature before you place it.

| Feature | Cost to provide | Perceived value (high, medium, low) | Drives an upgrade? | Placement |
|---|---|---|---|---|
| (name) | (per user per month) | (rating and reason) | Yes or no | Available, Limited or Premium-only |

Rules:
- Each paid tier includes everything in the tier below it, plus more. Check that the matrix has no gap where a lower tier has something a higher one lacks.
- Keep 5 to 7 features per tier. More than that and the difference between tiers is lost.
- A feature that drives an upgrade must appear at the moment the user needs it (step 6).

### Step 3: Friction boundary

Find the point where free users hit a limit, and set the tier boundary there. The upgrade must solve the friction the user just met.

Check two things before you set it:
- The free tier still delivers the core job without the paid feature. If a free user can only finish the job by upgrading, the free tier is too weak. Move the boundary.
- The limit is one the user meets often enough to notice. A limit that almost no one reaches earns no upgrades.

### Step 4: Bundle economics

For bundle economics, read `references/bundle-economics.md` before running this step.

### Step 5: Price points and anchoring

For price points and anchoring, read `references/price-points-and-anchoring.md` before running this step.

### Steps 6 to 11 in short

Read `references/steps-6-to-11.md` before writing the upgrade path, trial, churn, migration, test plan and metrics sections of the design. Summary of the rules:

- **Step 6, upgrade path:** place the upgrade prompt at the moment of friction (limit reached, feature attempted, value moment, shared need), not on a schedule. No paid prompt in the first weeks of use (starting default: 45 days of active use, illustrative). Write a value-first and a feature-first version of each prompt and rank triggers by your own test.
- **Step 7, free trial:** test trial length (about 7 or 14 days, illustrative) and whether a payment method is required. Decide on net paying subscribers per 100 eligible users, not on conversion rate. Gate the trial on account age (starting default: 7 days, illustrative). Send a reminder that shows what the user gained, and show the plan name on the statement descriptor. If length or eligibility is personalised: explainable eligibility, each user sees their own end date, a reminder for every length, a fixed-length holdout, and no promotional cohort as evidence.
- **Step 8, churn:** give each pre-cancellation signal one intervention. The cancel flow runs in this order: show value received, offer a pause, offer a lower tier, offer one retention discount once per user lifetime. Never remove a paid feature to make cancelling less likely.
- **Step 9, migration:** sort the change into a class (new paid tier, price rise, feature moved out of free, free allowance reduced). Starting defaults (illustrative): notice 30 days before, grandfather for 90 days. Users over a reduced limit keep every saved item. Count affected users before announcing, map each to a tier by a written rule, brief support first and keep a record of every tier change.
- **Step 10, tests:** each test answers one question, written first (price, message, trial, upgrade trigger). Hold back a control group (starting default: 10% of eligible users, illustrative). Set the sample size before starting and do not read the result early. Read retention after the full window, and say if the arms could detect a gap.
- **Step 11, metrics:** track retention by tier and acquisition cohort. Starting targets (illustrative): paid third-month retention above 75%, and a review if it falls below 70%; annual share 30% or more by year two. Add two customer-outcome metrics: share paying without using a paid feature, and complaints and refunds within 30 days (illustrative) of a trial converting. Iterate: version 1 is the free tier and one paid tier, version 2 (about month three) adds a second paid tier only if data shows an unserved group, version 3 (about month nine) moves features between tiers on cohort data.

### Step 12: Regulatory claims touched

For a price or packaging change, list each statement in the firm's existing fair value or product governance assessment that the change touches (for example "no differential pricing", "charges are clearly communicated", "no price rises"). Mark each still true, no longer true or unknown, and point to evidence already produced: net benefit by segment (step 4), cost to provide and margin (step 4), competitor prices if the PM has them, trial-to-paid and early churn by tier (steps 7 and 11). Detail: references/regulatory-claims.md.

> Regulation check: the assessment owner decides whether each statement holds; that may be the product team, with compliance reviewing. This skill does not state the rule.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the design. It is plain markdown and can be pasted into any document tool.

```markdown
# Tier design: [product name]

**Product and paying user:** [one sentence]

**Change type and class:** [Small / Medium / Major]. [Why, one line.]

**Positioning:** [aspiration-first or value-first]. [Why, one line.]

**Decision owner:** [name]. **Deputy:** [name].

## 1. Tiers and prices

| Tier | Monthly | Annual (effective monthly) | Value line for the pricing page | Role |
|---|---|---|---|---|

## 2. Feature gates

| Feature | Free | Paid tier | Cost to provide | Perceived value | Drives upgrade |
|---|---|---|---|---|---|

## 3. Bundle economics

- Target user: [group]
- Monthly benefit, by item: [item, value in money or time, evidence]
- Net benefit (benefit minus price):
- Share of target users with positive net benefit:
- Net margin per paying user (price minus platform fees minus cost to provide):

## 4. Upgrade path

| Trigger | Message (value-first) | Message (feature-first) | Timing rule | Test |
|---|---|---|---|---|

## 5. Trial and entry

- Trial length and payment method:
- Eligibility rule:
- Reminder before end:
- Statement descriptor:

## 6. Churn and cancellation

| Signal | Intervention |
|---|---|

Pre-cancellation flow: [steps in order]

## 7. Migration of existing users

- Change class:
- Users affected (count and group):
- Notice date and grandfather end date:
- Mapping rule:
- Support briefed on:

## 8. Test plan

| Question | Arms | Sample size (and how it was set) | Start, end and read date | Decision rule | Owner |
|---|---|---|---|---|---|

## 9. Metrics

| Metric | Baseline | 6-month target | 18-month target |
|---|---|---|---|
| Share paying without using a paid feature | | | |
| Complaints and refunds within 30 days of trial conversion | | | |

## 10. Regulatory claims touched

Assessment owner: [name or team].

| Statement in current assessment | Still true / no longer true / unknown | Evidence in this design |
|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each default not replaced with a team baseline]
- [each missing item]
```

## 8. Self check

Answer these before you return the design.

1. Is the core job free in every tier?
2. Does every paid tier include everything in the tier below it?
3. Does each upgrade trigger appear at the moment of friction it solves?
4. Did I check that the target users get a positive net benefit, using the team's own benefit values?
5. Does any change remove something a paying user already has? If yes, it should be redesigned.
6. Which defaults did I not replace with the team's baselines? List them as gaps.
7. Is each test answering one question, with a sample size set from the change that flips the decision, and a decision rule?
8. Did I read retention as well as conversion, only after the full window, and say whether the arms could detect a gap?
9. Does each tier have one role, and does any steering tier still give its own buyers a positive net benefit?
10. Did I mark each assessment statement the change touches, with evidence and its owner?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Crippled free tier | The free user can save one item and must upgrade to finish the first plan | Keep the core job free. Move the limit to a convenience |
| Gating the core job | Payments or the main action sit behind the paid tier | Make the core job free. Gate capacity and convenience only |
| Too many tiers at launch | Four tiers, each with two features that differ by a few units | Launch with two tiers. Add a third only when the data shows a gap |
| Generic upgrade banner | A banner on every screen that says "Upgrade now" | Trigger the prompt at the moment of friction |
| Feature removed to force a move | A paying user loses a feature when a new tier launches | Price up, not feature down. Grandfather any change |
| Testing several prices at once | Three prices live in one market for the same audience | Two prices at most, one question per test |
| Judging on conversion alone | A short trial wins on conversion but signs up half as many users | Decide on paying users per 100 eligible, and read retention |
| Upsell in week one | A paid prompt on the first login | Wait for the timing rule, then trigger on friction |
| Benefit values that are not measured | "Users save ten hours a month" with no source | Measure it or label it as a gap |

## 10. Domain modules

- Financial products (interchange, interest, fee allowances, money-based and third-party perks, minimum-volume commitments, card status tiers, credit and investment add-ons): references/domain-financial-services.md. Use when the product moves money, holds balances, or earns revenue from transactions.

## 11. What this skill does not do

- Does not set the billing, payment or app store systems, or write code.
- Does not design the screens for the pricing page or the in-product prompts. Use `design-brief` (Build plugin), or paste your own brief.
- Does not state tax, consumer protection, or pricing disclosure rules.
- Does not pick a price from a competitor's list. Benefit and cost come from your own data.
- Does not run the test analysis for you. It sets the question, the sample and the decision rule.

## 12. Next steps

Offer these as opt-in options after the design:

1. Plan the rollout of the new tier: `release-management` (Launch plugin), or paste your planned dates and customer groups.
2. Draft the migration notice and the customer message: `release-notes` (Launch plugin), or paste the tier changes and prices.
3. Run a pre-mortem on the migration: `pre-mortem` (Launch plugin), or paste your migration plan.
4. Write the test scenarios for the upgrade flow: `test-scenarios` (Build plugin), or paste the upgrade flow steps.
5. Draft the stakeholder update for the finance and growth leads: `executive-stakeholder-update` (Operations plugin), or paste your tier summary and open risks.
