# Multi-market and segment flags

Use this file when availability differs by market, segment or plan. SKILL.md step 2 points here.

## 1. Availability dimensions

Check every dimension for every market, segment or plan where the feature could go live.

| Dimension | Question it answers |
|---|---|
| Permission | Is the feature allowed here? Confirm with the compliance owner. |
| Partner capability | Does the local partner support it? |
| Product readiness | Has it been tested here? |
| Commercial | Does it make sense at current volume? |
| Plan | Is it part of this plan? |
| Experiment | Is it under test? |
| Risk limits | Are there limits by segment or tenure? |

## 2. Evaluation rule

A flag is on only when every dimension is on. Any unknown is off.

A flag turns on for a market, segment or plan only when every dimension is confirmed and recorded. A verbal yes does not count. Write it in the change record (section 5).

## 3. Market matrix template

Rows are features. Columns are markets, segments or plans. Each cell is one of three values:

- **on:** every dimension is confirmed.
- **off:** at least one dimension is confirmed as not allowed.
- **pending:** at least one dimension is unknown or not yet checked.

Every off or pending cell names the blocking dimension.

| Feature | Market A | Market B | Market C |
|---|---|---|---|
| Feature 1 | on | pending (partner capability) | off (permission) |
| Feature 2 | pending (product readiness) | pending (permission) | off (commercial) |

## 4. Sequencing

1. **First market.** Pick the one where all dimensions are confirmed and the team can watch closely.
2. **Second market.** Pick one that differs in partner or payment method from the first. If it passes, the first result is not a fluke of one partner.
3. **The rest, in batches.** Recommend starting each batch only after the previous batch clears its soak and go thresholds. The owner decides and records the choice.

Apply the rollout ladder from SKILL.md step 3 inside each market, unless the change is Small.

## 5. Change record

Every flag change stores:

- **Who** made the change.
- **When** it was made.
- **Why** it was made.
- **Approving owner** who signed off.

Keep the record next to the flag, so an auditor or a new team member can read it without asking.

> Regulation check: ask your compliance owner whether this change needs approval or notification in each market where it will be live. This skill does not state the rule.

## 6. Flag lifecycle

| Stage | Meaning |
|---|---|
| Created | Flag exists, with an owner and a removal date (temporary flags) or a review date (long-lived flags) |
| Active | Flag controls live behaviour |
| Stale | Temporary flag at 100% for more than 90 days, or an availability flag with no owner review in the last quarter |
| Scheduled for removal | Removal date set, cleanup work booked |
| Removed | Flag and its code path deleted |

Temporary flags (release, experiment) follow the full path, through removal.

Availability flags do not follow the removal path. They stay active while the market, segment or plan is live. Review them every quarter.
