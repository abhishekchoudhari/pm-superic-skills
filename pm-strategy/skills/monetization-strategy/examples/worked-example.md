# Worked example (illustrative)

The company, the people, the product and every number in this example are invented. Every benchmark is labelled (illustrative). Replace each one with the team's own figure.

Archetype: a multi-currency travel wallet with 40,000 monthly active users. It has a free account, a card and a currency converter with no margin on it. The card already earns interchange. It has no paid tier yet.

## 1. The prompt

> We have 40,000 monthly active users on our travel wallet and no paid tier. Leadership wants a revenue plan for next year. What monetisation strategies should we consider, and which should we test first?

## 2. Depth offered and chosen

The agent scores the request. Leadership wants the revenue plan for next year, so the picking rule points to Full. The agent recommends Full. The PM accepts.

- Quick: 3 strategies, one line each, one test.
- Standard: 3 to 5 strategies with the full framework, unit economics, ranking and a testing roadmap.
- **Full: Standard plus the revenue baseline, the revenue sequence with start signals, the who-pays map and the domain module.** (chosen)

Picking rule applied: a choice that sets the revenue plan for the next year uses Full.

## 3. Questions

Full asks all five questions.

| # | Question | Answer |
|---|---|---|
| 1 | What is the product or feature, and who uses it? | A free multi-currency wallet with a card, used by travellers and people who send money abroad. |
| 2 | Who is the target customer, and what do they pay today? | Frequent travellers. They pay other providers' margins when they convert money elsewhere, and a card fee on some cards. |
| 3 | What matters most now: revenue, user growth or profitability? | Revenue. The plan must show revenue for next year. |
| 4 | Is any revenue live today, and are there paying users? | Card interchange is live and earns revenue. No subscription, spread or commission revenue yet, and no paying subscribers. So the product is not pre-revenue: interchange is the baseline. |
| 5 | Pricing promises or contract terms? | None known. All users are on the free account. Flagged as a gap until the contracts are checked. |

## 4. Method applied

### Step 1: Shortlist three new strategies

Three distinct models fit the product as new revenue: an FX spread above a free monthly allowance of £150 per user (illustrative), a premium subscription, and a travel insurance commission. Card interchange is the fourth stream, but it is already live, so it is the baseline and not a candidate. Freemium is covered by the subscription. Advertising is excluded because the product handles money and the brand risk is high.

### Step 2 and 3: Describe, size and assess

Base figures (illustrative):
- Active users: 40,000 per month.
- Cross-border users: 12,000 (30% of 40,000). Average monthly sends: £600. Cross-border volume: 12,000 x £600 = £7,200,000 per month. Volume above the £150 free allowance: 12,000 x (£600 minus £150) = 12,000 x £450 = £5,400,000 per month.
- Cardholders: 15,000. Average monthly card spend: £400. Card volume: 15,000 x £400 = £6,000,000 per month.
- All three strategies sell to users the wallet already has, so none needs new acquisition spend. The acquisition cost already spent on these users is sunk and plays no part. Payback uses the one-off launch cost only.

| Strategy | Incremental monthly net revenue | Per paying user per month | Launch cost and payback |
|---|---|---|---|
| A. FX spread above a free allowance | £5,400,000 x (0.50% spread minus 0.25% hedging and correspondent cost) = £5,400,000 x 0.25% = £13,500 | £13,500 / 12,000 = £1.125 | Launch cost £30,000 (illustrative). Payback: £30,000 / £13,500 = 2.2 months. 12-month value per cross-border user: £1.125 x 12 = £13.50, if users stay active 12 months (illustrative). |
| B. Premium subscription at £4.99 per month | 800 subscribers x (£4.99 minus £1.00 direct cost) = 800 x £3.99 = £3,192. The 800 is the pass line, not a forecast: 2% of 40,000 active users (illustrative), assuming the full base is offered. The 2,000-user test is judged on conversion rate, not on this count. | £3.99 | Launch cost £24,000 (illustrative). Payback: £24,000 / £3,192 = 7.5 months. 12-month value per subscriber: £3.99 x 12 = £47.88 (illustrative). |
| D. Travel insurance commission | 300 policies a month x £40 x 15% = £1,800 | £1,800 / 40,000 = £0.045 per active user | Launch cost £20,000 (illustrative). Payback: £20,000 / £1,800 = 11.1 months. 12-month value per active user: £0.045 x 12 = £0.54. |

**Baseline, not a candidate: C. Card interchange, 70% sponsor share.** £6,000,000 x 0.4% x 70% = £16,800 a month, which is £16,800 / 15,000 = £1.12 per cardholder. It is already earned, so it is not new money. Only a lift from higher card spend would count as incremental, and none is estimated here.

Incrementality checks: A assumes volume above the allowance stays on the wallet after a spread appears. Some users may move volume elsewhere, so the pilot measures it against a control group. B and A overlap if the subscription includes a larger allowance, so the plan keeps the subscription's perks apart from the allowance until both are tested.

The spread in strategy A (0.50%), the £150 free allowance and the hedging and correspondent cost (0.25%) are planning ranges from the reference file, not measured figures.

### Step 4: Validation experiments

| Strategy | Method | Success metric | Decision criteria | Timeline |
|---|---|---|---|---|
| A. FX spread | Pilot in one corridor with 2,000 cross-border users, against a control group of 2,000 similar users who keep the free converter, run at the same time | Spread income per pilot user, and converted volume against the control group | Go if spread income is at least £1.00 per pilot user per month and complaints stay flat. Iterate if income is below that. Stop if complaints rise more than 20% against the control group (illustrative). | 8 weeks, read after the last pilot user has completed the 8 weeks |
| B. Subscription | Trial offer to 5% of users (2,000 users), with 2,000 similar users as the control group | Trial to paid conversion | Go if conversion is at least 2% (illustrative). Stop below 1%. | 6 weeks, plus the churn window before the churn read |

### Step 5: Revenue sequence

The agent recommends the sequence below: free core first, then paid streams as each start signal is met. The PM decides the order.

| Stage | Stream | Suggested signal to start it |
|---|---|---|
| 1. Trust | Free wallet and card. Card interchange is live, because the user pays nothing extra. | None |
| 2. Convenience | Subscription (B) | 30-day retention above the team's baseline (illustrative 60%). Current retention is not known. |
| 3. Behaviour | FX spread above the free allowance (A) | 25% of users sending cross-border at least monthly (illustrative). Current: 12,000 of 40,000 = 30%, so the signal is met. |
| 4. Partnership | Insurance commission (D) | 40,000 monthly active users, the base where a partner makes sense (illustrative). The base is at 40,000 today, so the signal is just met. |

### Step 6: Who pays and how visible

| Revenue stream | Who pays | Visibility | Trust risk | Disclosure |
|---|---|---|---|---|
| Subscription (B) | User | Fully visible | Medium | Price, renewal date, cancel route |
| FX spread (A) | User, inside the rate | Hidden unless disclosed | High if hidden | Show the rate, the spread and the total before confirmation |
| Interchange (baseline) | Merchant | Invisible to the user | Low | None for the user |
| Insurance commission (D) | Insurer, with the user paying the premium | Partly visible | Medium | Name the partner and say a commission is earned |

> Regulation check: ask your compliance owner and value-assessment owner which disclosure, pricing and licence conditions apply to the FX spread and to the insurance commission in each market. This skill does not state the rule.

### Step 7: Prioritise and recommend

Revenue potential is scored against the largest incremental stream (A, £13,500): B is 3,192 / 13,500 = 23.6%, which scores 2. D is 1,800 / 13,500 = 13.3%, which scores 1. Unit economics use the payback bands: A at 2.2 months scores 5. B at 7.5 months and D at 11.1 months score 3.

Scores on the 1 to 5 scale (illustrative):

| Strategy | Strategic fit | Revenue potential | Unit economics | Ease | Validation | Advantage | Total (of 30) |
|---|---|---|---|---|---|---|---|
| A. FX spread | 5 | 5 | 5 | 3 | 4 | 4 | 26 |
| B. Subscription | 4 | 2 | 3 | 4 | 5 | 3 | 21 |
| D. Insurance commission | 2 | 1 | 3 | 2 | 3 | 2 | 13 |

Check: A 5+5+5+3+4+4 = 26. B 4+2+3+4+5+3 = 21. D 2+1+3+2+3+2 = 13. No tie.

**Revenue baseline (monthly net, illustrative):**
- Live today: interchange £16,800. Annual run rate: £16,800 x 12 = **£201,600**.
- Planned, if A and B reach the planning figures: £13,500 + £3,192 = £16,692 a month. Annual: £16,692 x 12 = **£200,304**. Live plus planned: £201,600 + £200,304 = £401,904.
- Deferred, not in either figure: D, £1,800 a month, or £21,600 a year, shown on its own line until its start signal is confirmed and its test is read.

Shares of the live-plus-planned monthly figure (£33,492): interchange 16,800 / 33,492 = 50.2%, A 13,500 / 33,492 = 40.3%, B 3,192 / 33,492 = 9.5%. Interchange is above the 40% single-stream check (illustrative). It depends on card spend and on the sponsor share in the partner contract, which the team does not control, so the plan names that as a risk.

**Recommended to test first:** A (FX spread pilot), because it ranks first, its start signal is already met, and it carries most of the incremental revenue. Then B (subscription, 5% trial) once the 30-day retention signal is read. Decision owner: the PM. Deputy: the finance partner.

## 5. The filled output

```markdown
# Monetisation strategy: multi-currency travel wallet

**Depth:** Full. **Decision owner:** the PM. **Finance partner:** named in the plan (gap).

**Goal and horizon:** Revenue, with the next-year plan. No revenue target figure was given (gap).

## Shortlist and ranking

| Rank | Strategy | Primary or secondary | Incremental monthly net revenue | Total score (of 30) | Payback | Recommended to test |
|---|---|---|---|---|---|---|
| 1 | A. FX spread above allowance | Primary | £13,500 | 26 | 2.2 months | Yes, first |
| 2 | B. Premium subscription | Secondary | £3,192 | 21 | 7.5 months | Yes, second, after the retention signal |
| 3 | D. Insurance commission | Secondary | £1,800 | 13 | 11.1 months | No. Revisit later |

Card interchange (£16,800 a month) is live and is the baseline, so it is not ranked.

## Strategy detail

### A. FX spread above a free allowance
- How it works and who pays: the user converts a set amount free each month. Above it, the spread is 0.50% (illustrative) above a £150 monthly allowance (illustrative), with the total shown before confirmation.
- Audience fit: cross-border users, 12,000 of 40,000.
- Unit economics: £13,500 a month incremental, £1.125 per cross-border user. Launch cost £30,000 (illustrative). Payback 2.2 months.
- Risks: a hidden spread feels unfair, so disclose it. Volume above the allowance may move to other providers. Corridor volatility.
- Competitive position: transparency of the rate, not a lower spread.
- Validation: pilot in one corridor with 2,000 users and a concurrent control group of 2,000. Go if income is at least £1.00 per pilot user per month and complaints stay flat. 8 weeks.

### B. Premium subscription at £4.99 per month
- How it works and who pays: the user pays £4.99 a month for higher limits and priority support.
- Audience fit: frequent travellers who already use the wallet every month.
- Unit economics: £3.99 net per subscriber per month. £3,192 a month at the 800-subscriber pass line. Launch cost £24,000 (illustrative). Payback 7.5 months. 12-month value £47.88 per subscriber (illustrative).
- Risks: churn after the price is seen; the free tier must still do the core job.
- Competitive position: differentiate on speed and limits, not on the price of the converter.
- Validation: trial to 5% of users (2,000) with a concurrent control group. Success is trial to paid conversion. Go at 2% or above (illustrative). Stop below 1%. 6 weeks.

### D. Insurance commission
- How it works and who pays: the insurer pays a commission on policies sold in the app. The user pays the premium.
- Unit economics: £1,800 a month incremental, £0.045 per active user. Launch cost £20,000 (illustrative). Payback 11.1 months.
- Validation: none in this cycle. Revisit after the first two tests read out.

## Revenue baseline

- Live: interchange £16,800 a month, £201,600 a year (illustrative).
- Planned if A and B reach the planning figures: £16,692 a month, £200,304 a year. Live plus planned: £401,904.
- Deferred, shown separately: D, £1,800 a month, £21,600 a year.
- Interchange is 50.2% of the live-plus-planned monthly figure and depends on card spend and the sponsor share. That is named as a risk.

## Revenue sequence

| Stage | Stream | Suggested signal to start it | Test share of users | Pause trigger |
|---|---|---|---|---|
| 1. Trust | Free wallet and card, interchange | None | Not applicable | Not applicable |
| 2. Convenience | Subscription | 30-day retention above 60% (illustrative). Not yet read. | 5% first | Churn more than 20% above the control group (illustrative) |
| 3. Behaviour | FX spread above allowance | 25% of users sending cross-border monthly (illustrative). Current 30%. | 5 to 10% first | Complaints more than 20% above the control group (illustrative) |
| 4. Partnership | Insurance commission | 40,000 monthly active users (illustrative). Just met. | Not set | Not set |

## Who pays and how visible

| Revenue stream | Who pays | Visibility | Trust risk | Disclosure |
|---|---|---|---|---|
| Subscription | User | Fully visible | Medium | Price, renewal date, cancel route |
| FX spread | User, inside the rate | Hidden unless disclosed | High if hidden | Rate, spread and total before confirmation |
| Interchange | Merchant | Invisible | Low | None for the user |
| Insurance commission | Insurer | Partly visible | Medium | Name the partner and the commission |

> Regulation check: ask your compliance owner and value-assessment owner which disclosure, pricing and licence conditions apply to each strategy in each market. This skill does not state the rule.

## Testing roadmap

| Order | Test | Owner | Start | Go / iterate / stop |
|---|---|---|---|---|
| 1 | FX spread pilot, one corridor, with a control group | PM with finance partner | Week 1 | Go at £1.00 per user per month with flat complaints; stop if complaints rise more than 20% against control |
| 2 | Subscription trial, 5% of users, with a control group | PM | After the 30-day retention read | Go at 2% conversion; stop below 1% |

## Numbers used
| Number | Value | Source |
|---|---|---|
| Test share | 5 to 10% of users | Placeholder ⚠ |
| Stop rule | Churn more than 20% above control, or adoption below 2% | Placeholder ⚠ |

Placeholder ⚠ means the team has not confirmed this value. Replace it before acting on the result.

## Gaps and unknowns

- Launch costs (£30,000, £24,000, £20,000) are illustrative. Replace them with engineering and partner quotes.
- The 30% cross-border share is an estimate. Confirm it from transaction data.
- The 2% subscription conversion, the 0.50% spread, the 300 policies a month and the 70% sponsor share are planning figures. Replace each with the partner or test result.
- The 60% retention signal and the 25% behaviour signal are illustrative. Current 30-day retention is not known. Set both from the team's baseline.
- Volume above the allowance may fall once a spread applies. The pilot control group measures it.
- The interchange sponsor share is not confirmed in a contract.
- No pricing promise to existing users was found (Question 5, PM answer). Contracts are not yet checked.
- No revenue target figure was given.
- The regulation check for the FX spread and the insurance commission has not been done.
- Finance partner is not named.
```

## 6. Try it yourself

Paste any of these prompts to run the skill.

1. **Quick, one feature:** "We want to add a paid priority support queue for our invoicing app. Which monetisation model fits, and how should we test it?"
2. **Full, a pricing change:** "We are moving 3,000 existing users from a free plan to a paid plan. Build the full monetisation strategy, including the revenue sequence and the disclosure plan."
3. **Standard, a marketplace:** "Our freelancer marketplace has 800 sellers and 4,000 buyers. We take no fee today. Compare the monetisation options and recommend what to test first."
