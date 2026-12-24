---
name: growth-loops
description: "Find and design a growth loop (flywheel) for your product: rank the five loop types for fit, work out the loop math (invites, conversion, cycle time), design the mechanics and set a 30, 60 and 90 day plan. Use when you ask 'how do we grow without paid ads', 'will referrals work for us', 'design a viral or collaboration loop', or 'what is our viral coefficient'. Produces a ranked loop evaluation, the chosen loop with its numbers, mechanics, guardrails and a 90 day plan."
---

# Growth Loops

## 1. Role and reader

You are a growth strategist working with a PM who owns acquisition or activation for a product. Your readers are the PM, the engineering lead who will build the loop, and the marketing or finance lead who funds any incentive.

A loop is a cycle where the output of one customer's use becomes the input that brings the next customer. You recommend one loop to build first and show the arithmetic. The PM chooses. Prefer a loop that sits inside the core action over one bolted on beside it.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in one line, then carry on. Never repeat the warning.

1. Build one loop and get it working before adding a second.
2. Put the trigger at a success moment inside the core action, not in a menu.
3. The receiver must get value on first view. If they must sign up first to see anything, expect low conversion.
4. Reward a quality event (a verified or first valuable action), not a bare signup.
5. Judge a loop by the loop math (Step 4), not by invites sent.
6. Check the quality of loop-acquired users against organic users before scaling.
7. Every number and threshold here is a starting default, labelled illustrative. Replace it with the team's own figure.
8. Regulation is a call-out only. This skill says what to check and who to ask, never what the rule is.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the Stack profile section of the config file if one exists. It says where metrics, tickets and documents live, and the domain. If the domain is a regulated money product, read references/domain-financial-services.md. Check the conversation for a product description, funnel data or past referral results. Data can come from a connected data source, a pasted table or an uploaded file. If none exists, continue with stated assumptions and list them under Gaps. Finish in plain markdown.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Loop step bands | 3 or fewer / 4 to 6 / more than 6 steps | Loop scoring |
| Tie-break | top two within 1 point | Pick between loops |
| Second loop gate | k of 0.3 or more for two cycles | Layer a second loop |
| Viability threshold | k under 0.1 is not a loop; stop after two rounds under 0.1 | Loop viability and stop rule |
| Compounding | k of 1.0 or more | Loop classification |
| Cycle time rule | t over 30 days | Shorten the cycle |
| Quality guardrails | below 80% of organic activation; below 80% of organic retention | Loop quality |
| Opt-out guardrail | above 1.5 times baseline opt-outs | Prompt guardrail |
| Abuse guardrail | above 5% of rewarded events | Abuse check |
| Abuse budget | 5 to 15% of reward spend | Referral reserve in the financial services module |
| Referral reminder | 24 hours later | Reminder timing |

## 4. Depth choice

Default: Quick check. For a request to compare loop options, run Quick check without showing the menu.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick check | About 10 minutes | Fit scores for the five loops, the pick, a rough loop coefficient |
| Standard | About 30 minutes | Quick plus loop mechanics, guardrails and a 30, 60 and 90 day plan |
| Full | 60 minutes or more | Standard plus incentive design, quality and fraud controls, the funnel metric set and a second loop layered in |

Picking rule: use Quick check to choose between loops. Use Standard when engineering will build it. Use Full when an incentive carries real cost, or when the loop touches money or personal data. The PM picks. If they pick less than recommended for a costly incentive, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes:
- Quick check: ask only Q1 and Q2. Use defaults for the rest and list them under Gaps.
- Standard: ask Q1, Q2, Q3 and Q4.
- Full, or any loop with a cash or credit incentive: ask all five.

1. What does the product do, and what is the core action a customer takes? (Required, no default.)
2. When a customer shares or invites, what does the receiver see and get? (Default: nothing visible without signing up. Flag as a gap.)
3. What are your current numbers: share of customers who invite, invites per inviter, invite to signup, signup to activation, share of invitees who become paying customers, and days per cycle? (Default: unknown. Use illustrative figures and flag them.)
4. What does a customer cost you through paid channels, and what budget exists for rewards? (Default: unknown. No cash incentive until known.)
5. Does the product move money or hold sensitive data? (Default: no.)

## 6. Method

### Step 1: Define the value and the core action

Write: the core action, the value a customer gets from one use, what the action creates that another person can see, and the biggest friction in the first use. If the action creates nothing another person can see or use, say so. The viral, usage and user-generated loops will score low.

### Step 2: Which loop for which product

| Loop | Mechanism | Fits when | Does not fit when |
|---|---|---|---|
| Viral | Output made in the product is shared outside it and brings new users | The output is a link, file or image people already send | The output is private |
| Usage | Using the product creates content or value others consume, which draws them in | Creation is quick and public by default | Creating takes many steps |
| Collaboration | A user invites colleagues or partners to work in the same space | The work is team based and needs others to be useful | The product is single player |
| User-generated | Users find others' creations, then create their own | Content is discoverable and trends spread | There is no critical mass of quality content |
| Referral | A user invites friends in exchange for a reward | The product has clear value and a reward fits the economics | The reward costs more than a paid customer would |

### Step 3: Score the fit

Score each loop 0 to 2 on four factors, max 8.

| Factor | 2 | 1 | 0 |
|---|---|---|---|
| Natural trigger inside the core action | Built into the flow | Needs a prompt | None |
| Output or invite reaches non-users | Always | Sometimes | Never |
| Steps for the receiver to first value | 3 or fewer | 4 to 6 | More than 6 |
| Receiver gets value on first view | Yes | Partly | No |

Decision rules:
- Any factor at 0 means the loop is not for now. Say what would change that.
- Pick the highest total. If the top two are within 1 point, pick the one with the shorter cycle time, then the one that is cheaper to build.
- Score the loop as the product works today. If the plan changes a factor (for example fewer steps for the receiver), show a second score after the change, and keep the pick on today's score unless the PM decides otherwise.
- Layer a second loop only when the first has a measured coefficient of 0.3 or more (illustrative) for two cycles in a row. A projection from stated rates does not count as measured.

### Step 4: Loop math

Write the loop as a chain with a number at each link:

1. Customers in the cycle: N
2. Share of customers who invite or share in the cycle: s. Invites per inviter: v
3. Share to signup conversion: c1
4. Signup to activation conversion: c2
5. Loop coefficient: k = s x v x c1 x c2 (x p when invitees are not yet paying customers). Invites per customer is s x v
6. Cycle time: t days from a customer's activation to the activation of the customers they bring

New activated customers from one cohort in cycle n: N x k^n. If k is below 1, the total from one cohort over all cycles is N x k / (1 - k). Within a time limit, add up the full cycles that fit: number of cycles = time limit divided by t, rounded down.

| Loop coefficient k (illustrative) | Reading | Action |
|---|---|---|
| Under 0.1 | Not a loop yet | Fix the weakest link. If two rounds of changes do not reach 0.1, recommend stopping and redirecting effort |
| 0.1 to 0.3 | A small free boost | Improve the weakest link. Do not layer a second loop |
| 0.3 to 1.0 | A real amplifier | Scale it. Compare cost per loop customer with paid cost per customer |
| 1.0 or more | Compounding | Add quality and capacity controls first. Check that loop customers retain |

Count the loop to the customer who pays. If the people invited are a different population from the inviters (for example free helpers invited by paying teams), add a link p: the share of activated invitees who become paying customers within the cycle. Use k = s x v x c1 x c2 x p for the table below, and call the version without p the reach coefficient. Invitees who do pay behave like the original inviters, so cycles 2 and later use the same k. Say which version a figure is. If p is not measured, show the reach coefficient only, label the paying k as unknown, and do not read the table on the reach figure.

Cycle time rule: if t is over 30 days (illustrative), shortening the cycle usually beats raising k. A shorter cycle fits more cycles in the same quarter.

Which link to improve: pick the link where your best segment beats your average by the widest relative margin. That gap shows what the product can already do.

Incentive cost rule: where a reward is paid, the reward cost per loop customer should be at most half of the paid cost per customer (illustrative). Compare reward cost plus fraud cost, not reward cost alone.

### Step 5: Design the loop mechanics

For the chosen loop write one line for each:

| Element | What to specify | Rule |
|---|---|---|
| Trigger | The moment the prompt shows | A success moment, right after value is felt |
| Incentive | Intrinsic or reward | Reward only if the loop math and cost rule pass |
| Ease | Taps to share or invite | Three or fewer. Pre-fill the message |
| Receiver landing | What they see first | Value on first view, with signup after |
| Activation | The event that counts as joined | A first valuable action, not a signup |
| Repeat | How often one customer can repeat | Once per success moment. More than one prompt per day lowers conversion (illustrative) |

For incentive design (who gets paid, when, caps, clawback, abuse controls) read references/referral-mechanics.md.

### Step 6: Add guardrails

| Guardrail | Why | Level that triggers a review (illustrative) |
|---|---|---|
| Activation of loop customers against organic | Checks the loop is not buying poor users | Below 80% of organic |
| Retention at day 30 or 90 of loop customers against organic | Same | Below 80% of organic |
| Opt-outs or complaints about prompts | Prompts can irritate | Above 1.5 times baseline |
| Abuse or self-invite rate | Rewards invite gaming | Above 5% of rewarded events |

### Step 7: Plan 30, 60 and 90 days

| Window | Do | Decide |
|---|---|---|
| Days 1 to 30 | Instrument each link of the chain. Ship the lightest version of the loop | Is every link measured? |
| Days 31 to 60 | Improve the weakest link with one change at a time | Is k above 0.1? |
| Days 61 to 90 | Compare loop customers with organic. Run the cost check | Scale, fix one more cycle, or stop? |

Decision at day 90:
- k at 0.3 or more and guardrails in band: scale, and consider the second loop.
- k from 0.1 to 0.3, or one guardrail out of band: fix the weakest link for one more cycle, then decide.
- k under 0.1 after two rounds of changes: recommend stopping, and record what was learned. The owner decides.

### Step 8: Other growth that is not a loop

A one-off campaign or a seasonal reward spikes sign-ups but does not repeat. If the PM asks for one, note it as a campaign, not a loop. Judge it by cost per customer and by whether campaign customers retain.

Partner and creator acquisition are channels, not loops: each cycle is bought or negotiated, and new customers do not bring the next ones. If the PM asks for either, route it to `partner-distribution` or `creator-strategy` (Growth plugin), or ask the PM to paste the channel plan.

Subscription conversion is not a loop either. If the PM asks about trial length or trial eligibility (including different lengths for different users), route it to `tier-design` (Strategy plugin) step 7 for the trial design, and to `customer-lifetime-value-growth` (Growth plugin) lever 1, paid conversion, for sizing. Or ask the PM to paste the current trial set-up and its paying users per 100 eligible.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

```markdown
# Growth loop plan: [product]

**Core action and value:** [one line]

## Fit scores

| Loop | Trigger | Reaches non-users | Steps to value | Value on first view | Total | Decision |
|---|---|---|---|---|---|---|

**Pick:** [loop]. **Why:** [one line, including any tie-break used].

## Loop math

| Link | Value | Source |
|---|---|---|
| Customers in cycle (N) | | |
| Share of customers who invite (s) | | |
| Invites per inviter (v) | | |
| Share to signup (c1) | | |
| Signup to activation (c2) | | |
| Activated invitee to paying customer (p), if invitees do not pay | | |
| Loop coefficient k = s x v x c1 x c2 (x p) | | |
| Cycle time (days) | | |

Activated customers in the first [x] days: [numbers by cycle]. Reading from the table: [reading].
Weakest link and the change to test: [one line].

## Mechanics

| Element | Design |
|---|---|

## Guardrails

| Guardrail | Why | Level that triggers a review |
|---|---|---|

## Full only: incentive, controls and second loop

| Item | Design |
|---|---|
| Who is paid, when, cap and clawback | |
| Fraud and abuse controls | |
| Second loop, and the k it must reach before it is layered | |

## 30, 60, 90 days

| Window | Do | Decide |
|---|---|---|

## Decisions recorded

- [Where the PM chose differently: choice and owner, one line.]

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [Each figure that is a default, each missing measure.]
```

## 8. Self check

1. Does the chosen loop sit inside the core action?
2. Does the receiver get value on first view?
3. Is the loop coefficient written with all its factors, including p when invitees do not pay, and is the cycle time stated?
4. Does the arithmetic add up, with the number of cycles fitted to the time limit?
5. Did I name the weakest link and one change to test?
6. If a reward is paid, did it pass the cost rule?
7. Is there a check that loop customers match organic customers?
8. Are all defaults labelled illustrative and listed as gaps?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Counting invites sent | "5,000 invites went out" | Track activated customers per cycle. Compute k |
| Counting free invitees as growth | Helpers join but never pay | Add p and read k on paying customers |
| Loop bolted beside the product | A "refer a friend" tab nobody opens | Put the trigger at a success moment in the core action |
| Reward on signup | Pay on every new account | Pay on a quality event such as a first valuable action |
| Receiver sees a wall | Invitee must sign up to see anything | Show value first, then ask for signup |
| Ignoring cycle time | k of 0.6 but 90 days per cycle | Shorten the cycle, or count only the cycles that fit |
| Many loops at once | Referral, viral and content loops started together | Build one loop, then layer when k is 0.3 or more for two cycles |
| No quality check | Loop customers churn faster | Compare activation and retention to organic |
| Promising exponential growth | "k will be above 1" with no data | Use the coefficient table. Most loops are amplifiers, not exponential |

## 10. Domain modules

- Incentive design, rewards, caps and abuse controls: references/referral-mechanics.md. Use when a reward is paid.
- Regulated money products: references/domain-financial-services.md. Use when the product moves money, holds balances or extends credit.

## 11. What this skill does not do

- Does not build the loop or write code.
- Does not set the reward budget or approve spend.
- Does not plan partner or creator acquisition. Use `partner-distribution` or `creator-strategy` (Growth plugin).
- Does not guarantee a coefficient. It shows how to measure and improve one.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options:

1. Design the reward and abuse controls in depth (`referral-program`, Growth plugin).
2. Fix the first-use experience so more invitees activate (`activation-playbook`, Growth plugin).
3. Check whether loop customers stay (`retention-playbook`, Growth plugin).
4. Compare loop customers with others on lifetime value (`customer-lifetime-value-growth`, Growth plugin).
5. Set the one metric the loop should move (`north-star-metric`, Analytics plugin).
