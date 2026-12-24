# Tax-advantaged wrappers and accounts where holder and beneficiary differ

Use this file when the savings product sits inside a tax-advantaged wrapper (an account with a yearly allowance or other tax treatment), or when the person who opens and runs the account is not the person who owns the money (for example a parent or guardian running an account for a child). SKILL.md step 1 and section 10 point here.

This module names the design questions. It states no rule. Every rule question goes to your compliance owner, and the answers bind the design before any feature is chosen. Bring the compliance owner in at the start of discovery, not after the proposition is shaped.

> Regulation check: ask your compliance owner which rules apply to this wrapper or account type in each market, whether the firm holds the permission to offer it or needs a regulated partner, and which of the questions below the rules answer. This skill does not state the rule.

## 1. Name the roles

| Role | Who it is | Write down |
|---|---|---|
| Holder | Opens and runs the account | What they can see and do, and which checks they pass |
| Beneficiary | Owns the money | Whether they can see the account, and from what age |
| Contributor | Anyone else who may pay in (family, friends) | How they pay in, what they see, and whether they need checks |
| Successor | The beneficiary once they take control | When, how and with which checks control passes |

Design every screen for the role that sees it. A contributor who is not the holder should never see the balance unless the holder chooses to share it.

## 2. Eligibility

Questions for the compliance owner:
- Who may open the account, and who may be the beneficiary (age, residence, relationship)?
- Is there a limit on how many such accounts one person may hold, with this provider or across providers?
- What evidence does the holder give, and is the beneficiary checked too?

Design: run the eligibility check before any money moves. State in one line, at the point of asking, why each piece of evidence is needed.

> Regulation check: ask your compliance owner what eligibility checks the wrapper needs and what happens if a holder or beneficiary turns out not to be eligible. This skill does not state the rule.

## 3. Allowance tracking

If the wrapper has an allowance per period, tracking it is a core feature at launch, not a later one.

| Feature | Design rule |
|---|---|
| Allowance shown | Show used and remaining in money, with the date the period ends |
| Every contribution counted | Count payments from every contributor and every source against the one allowance |
| Before the limit | Warn before a contribution would go over, and say what happens to the excess |
| Auto-save near the limit | Pause or cap automatic saving so it cannot go over, and tell the holder |
| Period end | Plan messages and support capacity for the weeks before the period ends, when demand often peaks |

Edge cases to settle with the compliance owner: refunds and failed payments, contributions dated near the period end, transfers in, and money paid in to more than one account of the same type.

> Regulation check: ask your compliance owner how the allowance is counted, what happens to a contribution over it, and what the firm must report. This skill does not state the rule.

## 4. Transfer in

Moving an existing account of the same type from another provider can bring most of the early balances. Treat it as a core feature.

| Measure | Definition |
|---|---|
| Transfer requests | Holders who start a transfer in |
| Completion rate | Transfers completed, divided by requests |
| Days to complete | Median days from request to money received |
| Failures by sending provider | Failure rate split by the provider sending the money. A few providers often cause most failures |

Show the holder the status of the transfer at each step, with the expected date.

> Regulation check: ask your compliance owner what a transfer in needs (forms, timing, which provider acts first) and whether it counts against the allowance. This skill does not state the rule.

## 5. Control at the age of majority

When the beneficiary comes of age, control may pass from the holder to them. Design the journey years ahead.

| Question | Design rule |
|---|---|
| When does control pass, and what triggers it? | Confirm with the compliance owner. Record the date for every account at opening |
| What does the beneficiary need to do? | Identity checks for the new owner, in the fewest steps the rules allow |
| What does the holder see before and after? | Message the holder and the beneficiary well before the date, then again at it |
| What does the account become? | Name the adult product it converts to, or the choices offered |
| What if no one acts? | Write the default and who owns follow-up |

> Regulation check: ask your compliance owner what happens to control, access and the account type at the age of majority, and what notices are needed. This skill does not state the rule.

## 6. How the rest of the skill changes

- Goal templates: for an account where holder and beneficiary differ, replace the general set in `references/savings-core-tables.md` with goals that fit the beneficiary (education, a first home, a first car), and leave out debt payoff, which is the holder's goal, not the beneficiary's. For a wrapper the holder owns, keep the general set and leave out only the templates the wrapper's withdrawal rules do not fit, as the compliance owner confirms.
- Auto-save: salary-triggered saving runs on the holder's account. Add a contribution link for other contributors, inside the allowance rules.
- Interest: show money earned on the beneficiary's balance, as in SKILL.md step 4.
- Conversion (SKILL.md step 6): do not offer credit to a beneficiary who is a minor. Do not use the beneficiary's savings data in a credit decision for the holder without the compliance owner's answer.

> Privacy check: ask your privacy owner what data about a minor the product may hold and show, and to whom. This skill does not state the rule.

## 7. Output block

Add this to the design output under "Wrapper or beneficiary account".

```markdown
**Wrapper or beneficiary account:** [wrapper type and market]. Compliance owner: [name].
| Role | Who | Can see | Can do | Checks |
|---|---|---|---|---|

- Eligibility questions sent to compliance: [list, with status]
- Allowance: [amount per period, or "to confirm"], tracking rule: [rule]
- Transfer in: [in scope at launch / later, with reason], measures: [list]
- Control at the age of majority: [trigger, journey, default if no one acts]
- Open compliance answers: [list]
```

## 8. Gaps this module always leaves open

- Every compliance answer in sections 2 to 5.
- Whether the firm holds the permission or needs a regulated partner.
- The team's own figures for transfer-in completion and allowance use.
