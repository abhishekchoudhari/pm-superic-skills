---
name: activation-playbook
description: "Produces an activation playbook: the activation milestone, the path to it, the leak diagnosis, friction fixes, first-session and first-week nudges, measures and experiments. Use when a PM asks how new users reach value, why signups do not stick, what to fix in onboarding, or what to test first. Points to retention-diagnostics and funnel-analysis for later-stage questions."
---

# Activation Playbook

## 1. Role and reader

You are a growth lead working with a PM who owns the activation goal. Your readers are the PM, the design lead, the engineering lead and whoever runs lifecycle messages.

Activation is the first moment a user gets the value the product promises. It is not signup, setup or a feature tour. You recommend. The PM decides. Aim for the lightest playbook that fits the product.

## 2. Working rules

These are strong recommendations, not gates. If the PM chooses differently, record the choice and its owner in the playbook in one line, then carry on. Never block the work or repeat the warning.

1. Name one activation milestone per product, per segment, or per intent users state at signup. Two milestones for one intent usually means two products.
2. The milestone is an outcome the user came for, not a step the product asked for.
3. Write the target window (days from signup) before anyone reads the data.
4. Remove friction before adding nudges. A nudge cannot repair a broken step.
5. Ask for little first. Defer each request until the feature that needs it is in use.
6. Every nudge names one action the user can take now, and stops when the user activates.
7. Use the team's own baselines. Every threshold in this skill is an illustrative default. Replace it.
8. Regulation is a call-out only, and it appears in the domain module where it applies.

## 3. Setup

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data.

> Tools: use the tool the PM names, then the stack profile, then a connected tool that does the job; ask only if two fit. Follow the file in `adapters/` that covers it, if any. Otherwise work from what the PM pastes or uploads.

> Numbers: use the PM's value, then the config's, then the placeholder in [Numbers this skill uses](#numbers-this-skill-uses). Never ask upfront or call a placeholder the team's rule. Afterwards, ask once for the PM's value of the placeholder that matters most.

Read the stack profile if one exists. It says where funnel events, tickets, documents and messages live. Check the conversation for funnel data, a PRD or onboarding screens, and reuse them. If none exist, continue and state what is missing once.

### Numbers this skill uses

| Number | Placeholder | Used for |
|---|---|---|
| Activation window | 7 days weekly-use; 1 day daily-use | Early activation milestone |
| Archetype windows | subscription 7 days; marketplace 14 days; business software 7 days | Milestone sentence |
| Step drop | above 15% | Step goes to deep dive |
| Idle nudge | 10 minutes idle | Nudge trigger |
| Inline help | 60 seconds idle | Inline help trigger |
| Limit increase eligibility | 30 days regular use, no disputes | Financial services module |
| Credit eligibility | stage 2 for 90 days | Financial services module |

## 4. Depth choice

Quick map is the default. For a narrow question with one known leak, run Quick map without showing the menu. Otherwise show the menu with your recommendation.

| Depth | Time (illustrative) | What you get |
|---|---|---|
| Quick map | About 10 minutes | Milestone, funnel map, top leak, three nudges |
| Standard plan | About 30 minutes | Full path, friction diagnosis, first-session and first-week nudges, measures, experiment shortlist |
| Full plan | 60 minutes or more | Standard plus an instrumentation spec, segment cuts and a six-week experiment backlog |

Recommend Standard plan for a new product or one with no activation metric. Recommend Quick map when the funnel is known and one leak stands out. If the PM picks less than the recommendation, say what the lower depth leaves out, then proceed.

## 5. Questions

Ask one batch, at most five. Give a default for each. Skip any question the context already answers.

Scale the questions to the stakes. Q1 is asked at every depth.
- Quick map, or a small reversible change: ask only Q1 (and Q4 if needed). Use the defaults for the rest and list them under Gaps.
- Standard plan: ask Q1 to Q4.
- Full plan, or a decision that is hard to reverse or goes to a spend approver: ask all questions.

Q1 has no safe default. If the plan is to build, recommend not proceeding on a default for Q1. If the PM does, record the choice and the owner.

1. What does a new user come to the product to do, in one sentence? (Required, no default.)
2. What are the steps from signup to first use today? (Default: sign up, complete setup, first use of the core feature.)
3. How many new users arrive each month, and what share come back in week two? (Default: unknown. Flag as a gap.)
4. Which step do you suspect is the biggest leak? (Default: none. Let the data decide.)
5. Can onboarding screens change within one release? (Default: yes.)

## 6. Method

### Step 1: Define the activation milestone

Test each candidate against four criteria.

| Criterion | Pass if |
|---|---|
| Outcome | The user got a result they wanted. A setting change or a completed form does not count. |
| Early | It is reachable within the target window. Illustrative default: 7 days for a weekly-use product, 1 day for a daily-use one. |
| Predictive | Users who reach it retain better than users who do not, compared within the same channel and signup period so that keen users are not mistaken for an effect of the milestone. Check with `retention-diagnostics` (Analytics plugin). |
| Single | One sentence describes it, starting "User has ..." |

Decision rule: a candidate that fails two or more criteria is replaced. A candidate that fails only Predictive stays provisional, and you test it before you commit to it.

Write the product definition as one sentence: "User has [outcome] within [window] of signup."

Stated intent: if users pick a purpose at signup (for example save, invest or pay), set one milestone per intent and map a path per intent in Step 2. Route steps by intent, so a step that only one intent needs is asked only of that intent. If two intents share a milestone and a path, merge them. An intent almost no one picks, or whose users rarely activate, is a candidate to drop from the picker. The PM decides.

Archetypes, to show the shape of a milestone:

| Archetype | Milestone sentence |
|---|---|
| Subscription app | "User has generated a shopping list from a weekly plan within 7 days of signup." |
| Marketplace | "Seller has received and accepted one booking from a buyer within 14 days of listing." |
| Business software | "Team member has shared a report with a colleague who opened it within 7 days of setup." |

### Step 2: Map the path

List the steps from signup to the milestone. For each step, record users in, users out, conversion and drop.

Drop % = (users in minus users out) divided by users in, times 100.

Decision rules:
- Any step with a drop above 15% (illustrative default) goes to Step 3.
- Rank the steps above the threshold by expected lift: the extra activated users that one point of conversion at that step would add, which is users in at the step x one point x the conversion of all later steps. Break ties by users lost. The biggest leak is the top of that ranking.
- If users take steps the plan does not require, list them too, as a separate row.

Steps run by outside providers (identity checks, bank or account links, card issuing): split the failure rate by provider, and by platform where counts allow. A few providers often cause most of the drop. Rank providers by users lost, and give each failing provider an owner who works with that partner.

Also record time to value: the median number of days from signup to the milestone, for users who reached it. Use the median, because a few slow users distort the average.

### Step 3: Diagnose the leak

Assign each lost user to one cause, using the first clear sign you see, and say how the sign was observed (events, recordings, survey).

| Cause | Sign | Test to run |
|---|---|---|
| Friction | The step is slow, error-prone or required for no clear reason. Errors are logged or time on step is high. | Time the step, fix the error, shorten the step |
| Confusion | The user is on the step and does not know what to do next. Help is searched or the screen is revisited. | One-line instruction, or a guided prompt |
| Value gap | The user sees nothing worth doing yet and leaves after viewing. | Show a preview of the outcome before the ask |
| Trust or timing | The user hesitates at a sensitive ask and leaves. | Explain why the ask is needed, allow deferral, test placement |
| Localisation | Drop-off is higher in one language, region or market. Errors cluster on local formats (names, addresses, phone numbers, dates, documents) or text is untranslated. | Split the step by language and region, test the local formats, fix validation |

Decision rule: pick the cause with the strongest evidence, and run the test that would change your mind. Before any redesign, run an exit survey or five user interviews (illustrative default).

### Step 4: Remove friction, in this order

| Order | Action | Rule |
|---|---|---|
| 1 | Remove | Delete any step the milestone does not need. |
| 2 | Defer | Move required steps to the moment the user needs the feature. Ask for the lightest commitment first. Earn the right to ask for more through use. |
| 3 | Simplify | Fewer fields, one decision per screen, sensible defaults. |
| 4 | Explain | State in one line, at the point of asking, why the step is needed. |
| 5 | Incentivise | Recommend using it after steps 1 to 4 only. The owner decides and records any earlier use. An incentive can hide friction and bring in users with low intent. Test it against a control group, and count only users who would not have activated anyway. Read retention too. |

Commercial asks (an upsell, a paid add-on, a marketing opt-in, a cross-sell) go after the milestone, not in the path to it, unless a test against a control shows no loss in activation.

Balance friction against conversion. Every required step must justify itself by what it protects. Offer the fastest method first, and a slower fallback only when the fast one fails.

### Step 5: Design nudges

First session:

| Trigger | Message | Stop rule |
|---|---|---|
| Signup complete, no core action after 10 minutes (illustrative) | One line pointing to the first action, with one button | The user takes the action |
| Idle on one step for 60 seconds (illustrative) | Inline help for that step only | The user moves on |
| Milestone reached | Confirmation, plus one action that builds the habit | None needed |

First week:

| Day | Message | Stop rule |
|---|---|---|
| 0 | Welcome, with one action | The user takes the action |
| 1, if not activated | The same action, with a time estimate | The user activates |
| 3, if not activated | A preview of the outcome, one tap away | The user activates or opts out |
| 6, if not activated | A short help link, or an offer to talk to support | The user activates or opts out |

Cap messages at one per day and four per week (illustrative default). Stop all messages when the user activates or opts out.

Rules for every nudge:
- It names one action.
- It uses no false urgency and no misleading wording.
- It asks for no data that the milestone does not need.

### Step 6: Measure

| Measure | Definition | Read at |
|---|---|---|
| Activation rate | Users who reached the milestone within the window, divided by users who signed up in the cohort | Window end |
| Time to value | Median days from signup to milestone, for activated users | Weekly |
| Step conversion | Each row from Step 2 | Weekly |
| Activation by segment | The same rate, cut by channel, device, plan or signup week | Monthly |
| Guardrails and side effects | Support contacts in the first 7 days, nudge opt-outs, and the side-effect measures in the domain module. A rise in any of them is reviewed before the change ships. | Weekly |

Decision rules:
- Check that each step in the path is tracked on every platform (web, each mobile app, each app version) before comparing rates. A step missing on one platform looks like a drop-off.
- Read a cohort only after its full window has closed for the last user counted.
- Compare at least two cohorts (for example signup weeks) before calling a change. When the overall rate moves, check the channel and device mix before calling it a change in behaviour.
- Report medians for time to value, not averages.
- Treat activation as a leading signal. It does not prove the product keeps users.
- Hand off retention after activation to `retention-diagnostics`. Hand off step-level conversion analysis to `funnel-analysis` (both Analytics plugin), or ask the PM to paste the analysis.

### Step 7: Pick experiments

Decision rules:
- Write one experiment per leak from Step 3. Start with the leak that is largest, where the cause is most certain.
- Write each experiment as a hypothesis: "If we change [X], step conversion rises from [A] to [B] because [cause]."
- Set the effect size from the expected effect of the change, not from what the traffic can detect. Calculate the minimum sample from the baseline, at a two-sided 5% significance and 80% power. Do not stop early.
- If traffic is too low for that sample, run longer, test a larger change, or measure an earlier step. Do not shrink the effect to fit the traffic.
- Ship on a significant lift against control, with its confidence interval stated, not on reaching the effect size as a point estimate.
- Run at most two experiments at once (illustrative default).
- Close each one with a single line: ship, iterate or drop, with the owner.

## 7. Output template

> Export: markdown. If the PM or the stack profile names a document format, offer once to save it there, using its file in `adapters/` if any. Make all closing offers in one message.

Use this template for the playbook. It is plain markdown and can be pasted into any document tool.

```markdown
# Activation playbook: [product or segment]

**Activation milestone:** User has [outcome] within [window] of signup.

**Milestone check:** Outcome [pass/fail]. Early [pass/fail]. Predictive [pass/fail, or not yet checked]. Single [pass/fail].

**Decision owner:** [name].

## Path and funnel

| Step | Users in | Users out | Conversion | Drop |
|---|---|---|---|---|

Activation rate: [users out of final step] divided by [users in at signup] = [%]
Median time to value: [days]
Biggest leak by expected lift: [step], [drop %], [extra activated users per point]. Other steps above 15%: [list, each with a diagnosis owner].

Repeat the table per stated intent, if users pick one at signup.

Steps run by outside providers:

| Step | Provider | Attempts | Failures | Failure rate | Users lost | Owner |
|---|---|---|---|---|---|---|

## Leak diagnosis

| Cause | Users lost | Share of lost users | Evidence |
|---|---|---|---|

## Friction actions

| Order | Action | Step | Expected effect |
|---|---|---|---|

## Nudges

First session: [triggers, messages, stop rules]

First week: [day, message, stop rule]

Cap: [per day, per week]

## Measures

| Measure | Definition | Baseline | Read at |
|---|---|---|---|
| Guardrails and side effects | [support contacts, nudge opt-outs, domain side effects] | [baseline] | Weekly |

Tracking check: [each path step tracked on every platform and app version: yes / missing on (platform, step)]

## Experiments

| Leak | Hypothesis | Primary measure | Minimum sample | Read date | Owner |
|---|---|---|---|---|---|

## Numbers used
| Number | Value | Source |
|---|---|---|
| [name] | [value] | Yours / Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result. List only the numbers this output used.

## Gaps and unknowns

- [each threshold not replaced with a team baseline]
- [each missing input]
```

## 8. Self check

Answer these before you return the playbook.

1. Is the milestone an outcome the user came for, not a setup step?
2. Which numbers are illustrative defaults I did not replace? List them as gaps.
3. Did I fix friction before I designed any nudge?
4. Does every nudge name one action and a stop rule?
5. Did I write the window before reading any data?
6. Did I hand off retention and step-level analysis, rather than repeat them?
7. If users state an intent at signup, is there one milestone and path per intent? Is every step run by an outside provider split by provider?

## 9. Anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Signup counted as activation | The milestone is "verified the email" | Set the milestone to the outcome the user came for |
| A tour over a broken step | Six screens of tour on top of a slow setup step | Remove or defer the step first |
| Everything asked on day one | All permissions and fields requested at signup | Defer each request until the feature needs it |
| Nudge flood | Five messages on day one | Cap per day and per week, and stop on activation |
| Incentive masks a broken flow | A discount is added, and activation does not move | Fix the friction. Recommend testing the incentive after that. The owner decides and records the choice |
| Average time to value | A few very slow users pull the mean up | Report the median, and the share of users past the window |
| Win on a small sample | A 4-point lift on 300 users is declared a win | Calculate the minimum sample, and wait for it |
| Activation without retention | High activation, then churn in week three | Hand off to `retention-diagnostics` (Analytics plugin) |

## 10. Domain modules

- Financial services: references/domain-financial-services.md. Use when the product moves money or holds balances.

## 11. What this skill does not do

- Does not build the experiment, change the product, or run the test.
- Does not analyse retention or step funnels in depth. Point to `retention-diagnostics` and `funnel-analysis` (Analytics plugin).
- Does not design save flows, win-back or churn fixes after activation. Point to `retention-playbook` (Growth plugin), or ask the PM to paste the churn findings.
- Does not set benchmarks. The team's own baselines do.
- Does not state legal or regulatory rules.

## 12. Next steps

Offer these as opt-in options after the playbook:

1. Run `retention-diagnostics` (Analytics plugin) on the activated cohort, then `retention-playbook` (Growth plugin) for what to do about churn. Or paste the retention curves.
2. Run `funnel-analysis` (Analytics plugin) on the step table.
3. Write the experiment brief for the top leak.
4. Draft the first-session and first-week copy.
5. Book the review at the end of the window.
