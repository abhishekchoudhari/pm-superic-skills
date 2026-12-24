# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every rate, payout and target is illustrative. Replace it with the team's own figure.

Archetype: a digital bank with about 250,000 current-account customers adds a first investment path: a digital gold holding, then a monthly recurring buy into a balanced fund. Amounts are in the customer's currency.

## 1. The prompt

> We want a first-time investor path: a digital gold purchase, then a monthly recurring buy into a balanced fund. Which licence path do we need, and what do we build first?

## 2. Depth offered and chosen

It is the first regulated product, so the agent recommends Standard. It offers the menu:

- Quick, about 5 minutes: asset class selection and licence path (output sections 1 and 2).
- Standard, about 15 to 20 minutes: output sections 1 to 5, with the gateway holding, the recurring buy and the portfolio design.
- Full, 30 minutes or more: all seven sections, with cross-sell triggers and KPI targets for Month 12 and Month 18.

The PM chooses **Quick**. The Standard sections are not in this design. The gap list records what the choice leaves out.

## 3. The questions

Quick asks Q1 and Q3. Q2, Q4 and Q5 are not asked at this depth.

| # | Question | PM's answer |
|---|---|---|
| 1 | What is the investment product for, in one sentence? | Let a first-time customer start with a small gold purchase, then set up a monthly buy into a balanced fund. |
| 2 | Who is the target segment, and roughly how many customers? | (not asked at this depth; default used: all customers with a current account, about 250,000) |
| 3 | Which licence path is open to you? | Distribution only. The distribution licence application is in progress, with no date yet. |
| 4 | Which asset classes are in scope for the first release? | (not asked at this depth; default used: the four-product bundle) |
| 5 | Which recurring-payment method do your payment rails support? | (not asked at this depth; default used: automatic bank-debit mandate where one exists) |

## 4. Method applied

### Step 1: Asset class selection

The default bundle is four products: digital gold, a balanced fund, an index fund and a liquid fund. Four options is within the recommended limit of six.

Decision rule applied: the balanced fund is a first equity exposure with high first-time adoption (an assumption to test). Gold stays the gateway. The index fund and the liquid fund stay in the bundle, because the menu is four, but they are not in the first recurring-buy path.

### Step 2: Licence path

Question for the compliance owner: does the product give personalised advice to the customer? The PM's Q3 answer is distribution only, so the first path is the distribution licence the business is applying for. The advice question is still open (see below). Licence needed and lead time are for the compliance owner to confirm. The application is in progress with no date.

The guided default is a profile-based suggestion. Whether it counts as advice is an open question. If it does, the advisory licence path applies, with a longer lead time and higher compliance cost. The decision is open. The PM owns it. The compliance owner decides.

> Regulation check: ask your compliance owner which licence each product needs, which share classes you may offer under each licence, and whether a profile-based default counts as advice. This skill does not state the rule.

### Gateway check (not in Quick depth)

Not run at this depth. Gold economics, the recurring buy design and the portfolio are in Standard. Default used: a 100 minimum purchase (illustrative), and the 2% premium from step 1.

## 5. The filled design (Quick depth)

```markdown
# Investment product design: first investor path (Quick depth)

**Asset classes in scope:** digital gold, balanced fund, index fund, liquid fund (default bundle, not asked).
**Licence path:** distribution only. Owner: the compliance owner. Lead time: set by your regulator. Application in progress, no date.
**Target segment:** customers with a current account, about 250,000 (default, not asked).

## 1. Asset class selection
| Asset class | Your income (illustrative) | Use for | Licence (compliance owner) |
|---|---|---|---|
| Digital gold | Buy premium 2% | Gateway product | To confirm |
| Balanced fund | Trail payout 0.8% a year | First equity exposure | To confirm |
| Index fund | Trail payout 0.2% a year | Cost-conscious, passive | To confirm |
| Liquid fund | Trail payout 0.4% a year | Capital preservation | To confirm |

Menu size: 4 options. Reason: within the recommended limit of six.

## 2. Licence and partner plan
Decision: distribution licence, as the PM answered. Partners: to be chosen (not asked). Lead times: to confirm with the compliance owner.
Open question: whether the profile-based default counts as advice. If yes, the advisory path applies.
Regulation check: compliance owner, as above.

## 3. Digital gold design
Not in this depth. Default used: minimum purchase 100 (illustrative).

## 4. Recurring buy architecture
Not in this depth. Default used: automatic bank-debit mandate.

## 5. Portfolio design
Not in this depth.

## 6. Cross-sell triggers
Not in this depth.

## 7. KPI targets
Not in this depth.

## Choices recorded
- Quick depth chosen by the PM. Standard recommended, not chosen. Owner: PM.
- Distribution licence path, advisory not assumed. Owner: PM, with compliance to confirm.

## Numbers used
| Number | Value | Source |
|---|---|---|
| Digital gold buy premium | 2% | Placeholder ⚠ |
| Gateway trigger balance | 5,000 | Placeholder ⚠ |
| Risk profile score range | 0 to 60 | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns
- The licence application has no date. The compliance owner has not confirmed the lead time.
- Whether the profile-based default counts as advice is open. The compliance owner has not been asked.
- The 0.8% balanced fund payout, the 2% gold premium and the 0.2% and 0.4% payouts are illustrative. Replace them with the partner terms.
- Partners are not chosen. Fund partner onboarding has not started.
- The segment size of 250,000 is the default, not a confirmed figure.
- The recurring-payment method is not confirmed. The default assumes an automatic bank-debit mandate.
- Standard and Full sections are not in this design (Quick depth). Gold economics, recurring buy design, portfolio design, cross-sell and KPI targets are open.
- The suitability steps your regulator requires have not been confirmed.
```

## 6. Standard arithmetic (second compact run)

The Quick run above skips the arithmetic. These are the Standard checks for the same product, using the illustrative rates in SKILL.md.

**Gold on 1,000 (Step 3).** Buy premium 2% on 1,000 is 20. Sell fee 0.5% on 1,000 sold is 5. Custody 0.4% a year on 1,000 held is 4 a year. Check: 1,000 x 0.02 = 20; 1,000 x 0.005 = 5; 1,000 x 0.004 = 4.

**Gateway comparison (Step 3).** Over the last five years (illustrative), a gold holding grew by an average of 8% a year, which is 5,000 x 8% = 400 a year on 5,000. A balanced fund grew by an average of 11% a year, which is 5,000 x 11% = 550 a year on 5,000. These are past figures. The worst year shown is gold down 10% (500) and the balanced fund down 18% (900), and the customer sees both, with the statement that either can lose value. Any figure shown to a customer uses the wording the compliance owner approves.

**Recurring buy income (Step 4).** 5,000 a month for 12 months gives month-end balances of 5,000 to 60,000, so the average is 5,000 x 6.5 = 32,500. Income at a 0.8% payout is 32,500 x 0.8% = 260. The same balance in the index fund at 0.2% gives 65. The choice of default moves company income by 195 a year, so it is recorded and sent to the compliance owner with the reason the balanced fund was chosen (first equity exposure, high first-time adoption to test), next to the index fund as the lower-cost alternative.

**Risk score (Step 5).** The customer answers "Worry but wait" to the 25% fall question (8 points), "1 to 3 years" to the horizon question (10 points), and "Some funds or shares" to the experience question (10 points). Check: 8 + 10 + 10 = 28, which is the 21 to 35 band, Moderate. The horizon cap for under 3 years is Conservative, and the profile is the lower of the two, so the placeholder allocation is Conservative: 80% liquid fund and 20% gold. The customer may customise toward the balanced fund, and sees a short-horizon note when they do. It is not advice, and the suitability check in Step 5 applies.

## Try it yourself

Paste any of these prompts to run the skill.

1. **Quick view:** "We want to add a monthly reminder for the digital gold purchase. Give me the quick view of what changes for the four-product bundle."
2. **Licence choice:** "We are choosing between a distribution licence and an advisory licence for a guided portfolio. Standard depth, and tell me what the compliance owner needs to answer."
3. **First release design:** "We want to launch the recurring buy pause option with the first recurring buy. Design the Recurring buy architecture for our first release."
