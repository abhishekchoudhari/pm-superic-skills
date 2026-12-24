---
name: metric-dropped
description: "Use when the PM asks why a key metric fell, where a drop came from, or whether it is an acquisition, activation or retention problem. Starts with growth accounting for a user count, or a revenue stream split and mix check for a per-user value metric, then runs funnel analysis, cohort analysis and retention diagnostics in order, then ends with who acts and what to test first. Triggers: metric dropped, active users down, revenue fell, retention slipped, conversion is down, why did this number fall."
---

# Metric dropped

## Purpose

Breaks a metric drop into its parts (new, retained, resurrected, churned for a user count; revenue streams and mix for a per-user value), then the funnel step, then the customer group, then the likely cause.
Ends with a short recommendation: who acts and what to test.

## When to use

A headline number fell and you do not yet know whether it is acquisition, activation or retention.

Not for a lost A/B test: use `ab-test-analysis` (Discovery plugin), which needs what changed in the variant, the primary metric with its baseline, the users per arm and the smallest lift you care about. Not for a drop with a known cause: start from the fix, or from `funnel-analysis` (Analytics plugin) to size it.

## How to run it

Refer to every step by its skill name. Each step is a separate skill in the library: invoke it by name, or follow its SKILL.md. If a named step's skill is not installed, ask the PM to paste it or install it. In Claude Code the same chain is available as the command `/pm-all:metric-dropped`, which only points here.

## Questions

> Config: optional, never ask upfront. Use `pm-skills-config.md` from the working or home folder if it exists. After the output, save any new tool the PM used (`## Stack profile`, such as `Docs: wiki`) or number they gave (`## Your numbers`). Ask "Can I remember your setup?" the first time, then just say what you saved. No file access: show the lines to copy. Never save guesses, secrets or customer data. In a chain, save once, after the last step.

Ask these in one batch, each with its default. Say "use defaults" to accept every default; a question marked no default still needs an answer.
1. Which metric, how much did it fall, over what dates, and how is an active user defined (event, weekly or monthly, and the dormancy threshold; for revenue, which revenue and whether it is recurring by customer)? (no default; dormancy threshold: the skill's default for your use frequency)
2. Where does the data live: connected source, pasted table or uploaded file? (default: pasted table)
3. Which period is the comparison baseline? (default: the same length period before the drop)
4. Which funnel steps (with event names), which event counts as activated and which as retained, and which groups can you split by? (default: the steps of the matching funnel type; the core value action; signup month, plan, channel)
5. Is there a known change in the drop period or in the full cohort window before it, such as a release or price change, and does a cancel event record a reason? (default: none known; no reason recorded, the churn split is a gap)
6. Who will act on the result? (default: you)

Then offer a run style:
- Step through: pause after each step so the PM can confirm, edit or stop.
- Straight through: run every step and pause only at decision points.
Default: Step through.

## Steps

Choose the first step by metric type:
- User count (active users, sign-ups, paying customers): start at step 1.
- Per-user value (lifetime value, revenue per user, average balance): replace step 1 with `customer-lifetime-value-growth` (Growth plugin), Steps 2 and 3 only. Depth: Standard brief. Takes: the metric, dates and revenue or balance by stream, cohort and channel. Hands on: the per-user value split by stream, and the mix and channel-share check. If each cohort held and only the blend fell, report mix as the cause and stop before funnel analysis (chain step 2). Otherwise continue at funnel analysis (chain step 2) on the stream that moved most.

1. `growth-accounting` (Analytics plugin). Depth: Standard (Full if the metric is revenue, which adds the revenue view).
   Takes: the metric, dates, active user definition and data. Hands on: a growth accounting table for four periods, a diagnosis of which part moved (new, retained, resurrected, churned). The chain then compares the latest change with the changes between the earlier periods in that table, and stops if the fall sits inside them.
2. `funnel-analysis` (Analytics plugin). Depth: Quick.
   Takes: the part that moved and the funnel that matches it (new users: acquisition or activation steps; retained, resurrected or churned users: the repeat use or re-engagement steps). Hands on: the funnel step with the highest absolute and relative drop, and a prioritised fix list.
3. `cohort-analysis` (Analytics plugin). Depth: Standard.
   Takes: the funnel step, the activation and retention events and the group splits. Hands on: retention by cohort and segment findings that show which signup groups differ from the baseline.
4. `retention-diagnostics` (Analytics plugin). Depth: Standard diagnosis (this is the decision step).
   Takes: the groups and steps that differ. Hands on: the failure type, a churn split, ranked hypotheses scored on evidence, reach and cost, and a test plan for the top one. PM decides.
5. Recommendation (no skill, written from step 4). Depth: short.
   Takes: the ranked causes. Hands on: who acts (role) and what to test first, with the metric that would show it worked.

Look-back rule: search release notes and pricing changes from at least one full cohort window before the drop began (for example, 90 days back for a 90-day value window), not only the days just before it. A change before the analysis window can drive the whole period.

Causes rule: in step 4, list drivers outside product control (market interest rates, seasonality, input prices) as candidate causes beside the product ones. Size each one and give it no product credit. If the metric is modelled (lifetime value, a forecast), first confirm the drop in realised revenue, then list the model assumptions that could bias it (for example, a trailing-average retention rate understates churn while churn is rising).

Decision points are marked PM decides. PM decides which cause to act on first, and the owner role and test. Record the choice, its owner role and the date, then carry on.

## Output

One combined pack:
- A one paragraph summary at the top. The metric, the size of the drop, where it came from, the likely causes and the first test.
- Each step's output as its own section.
- Decisions, each with owner role and date.
- Open gaps.
Export: offer to save in the document format the stack profile names.

## Stop rules

- Stop and ask if a step's output says the premise fails, for example: the drop is within normal variation, or the data cannot be split by group.
- Never invent data a later step needs. Mark it as a gap and ask.
- If a step's skill is not installed in this harness, ask the PM to install it or to paste its text or the inputs the step needs, then carry on with what the PM supplies.

## Worked example

See `examples/worked-example.md` for a short outline with consistent numbers.
