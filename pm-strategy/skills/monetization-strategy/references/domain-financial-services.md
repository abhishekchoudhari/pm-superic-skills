# Financial services: fees, interchange and currency margins

Use this file when the product moves money, issues cards, or changes a rate. SKILL.md section 10 points here.

Every range in this file is a planning range (illustrative). Replace each one with your own contract terms, partner schedules and measured figures before you use it in a decision.

> Regulation check: ask your compliance owner and value-assessment owner which fee caps, disclosure rules and licence conditions apply to each fee and margin in each market. This skill does not state the rule.

## 1. Fee types

| Fee type | Who pays | Planning range (illustrative) | Main trade-off |
|---|---|---|---|
| Subscription | User | Set by the tier price | Predictable, but churn rises after a price rise |
| Transaction fee (fixed amount) | User or merchant | A small fixed amount per transaction | Predictable, but users resist it on small payments |
| Origination fee on a credit product | Borrower | 1 to 4% of the amount (illustrative) | Immediate cash, but borrowers dislike upfront charges |
| Late or penalty fee | Borrower | Set by your rules and your compliance owner | Changes behaviour, but can push vulnerable users into default |
| Partner commission | Partner | A share of the product price, set in the partner contract | Low effort, but depends on the partner's performance |

Do not build a revenue plan on customer hardship. A strategy that earns most of its money from penalty fees, missed payments or overdrawn accounts needs a customer-protection check with your risk owner before it is shortlisted.

Rule of thumb: most consumer payment products cannot charge the user per transaction without raising churn. Recommend testing the fee on a small group first (Step 5 of SKILL.md).

## 2. Interchange

When a card is used, the merchant pays a total merchant fee. That fee is split between the card issuer (interchange), the card network (scheme fee) and the acquirer (processing).

The issuer's income is the interchange share. Planning math:

> Monthly interchange to the company = active cardholders × average monthly spend × blended interchange rate × sponsor share

- **Blended interchange rate.** A weighted average of the rates for each spend type. Debit at home, credit, and cross-border spend earn very different rates.
- **Sponsor share.** Many card products issue cards under a bank partner. The partner keeps part of the interchange. Your share is set in the partner contract (illustrative planning range: 50 to 80%).

Planning ranges (illustrative, check current published schedules):

| Spend type | Planning rate (illustrative) |
|---|---|
| Debit, domestic | 0.2 to 0.3% |
| Credit, domestic | 1.5 to 2.2% |
| Cross-border or international | 1.5 to 3% |

Design implications:
- Interchange is earned on spend, not on a fee. Growing average spend raises it without a new user charge.
- Premium tiers that reward spend can cost more in rewards than they earn in interchange. Check the net before launch: rewards cost minus extra interchange.
- Test each card feature on the net interchange per user, not on gross volume.

Worked check (illustrative): 15,000 cardholders, average monthly spend £400, blended rate 0.4%, sponsor share 70%.
- Monthly spend: 15,000 × £400 = £6,000,000
- Gross interchange: £6,000,000 × 0.4% = £24,000
- Net to the company: £24,000 × 70% = £16,800

## 3. Currency exchange margin

A currency conversion earns a spread: the customer's rate is the wholesale rate plus a margin. The spread has to cover hedging, correspondent banking cost, compliance overhead and the platform's own margin.

Spread architecture (illustrative):

| Corridor type | Wholesale spread | Hedging cost | Correspondent cost | Target customer spread |
|---|---|---|---|---|
| Major pair | 0.01 to 0.02% | 0.05 to 0.15% | 0.03 to 0.07% | 0.25 to 0.60% |
| Regional pair | 0.02 to 0.03% | 0.15 to 0.20% | 0.05 to 0.10% | 0.50 to 0.80% |
| High-risk or illiquid pair | 0.10 to 0.20% | 0.50 to 0.90% | 0.30 to 0.60% | 1.50 to 2.50% |

Dynamic spread rules (illustrative triggers; test each before use):

| Trigger | Spread adjustment (illustrative) | Reason |
|---|---|---|
| Transaction under a small threshold | +0.20% | Support cost per small payment is high |
| Core transaction range | Base | The main segment |
| Large transaction | -0.10% | Volume incentive, lower support cost per unit |
| Very large or business transaction | -0.20% | Keeps the flow on the platform |
| Daily market volatility above a set level | +0.10% | Hedging cost rises with volatility |
| Off-hours or weekend | +0.05% | Less liquidity, higher hedging cost |

Note: a dynamic spread that rises for small transactions can look unfair. Pair each adjustment with the disclosure in Step 6 of SKILL.md.

### Disclosure format

Show the customer the rate, the breakdown and the total, before they confirm. Hidden spreads cost trust. A disclosure that a customer can check against a market rate reduces abandonment at the confirmation step (test this in your own funnel).

### Float

Customer money held between sending and settlement can earn interest. Planning formula:

> Average float = daily volume × average settlement days
> Annual float income = average float × yield

Worked check (illustrative): £1,000,000,000 annual volume, 2 days average settlement, 5.5% yield.
- Daily volume: £1,000,000,000 ÷ 365 = £2,739,726
- Average float: £2,739,726 × 2 = £5,479,452
- Annual float income: £5,479,452 × 5.5% = £301,370

Float often needs segregated client accounts, and the share of interest passed back to the customer or the partner bank is a commercial term. Confirm it with your finance partner and your compliance owner.

## 4. Premium currency features

Rate locks and faster settlement can be sold as premium features. Planning math:

> Premium revenue = share of users who buy the feature × price × months

Worked check (illustrative): 500,000 active users, 8% buy a £3 monthly FX feature.
- Buyers: 500,000 × 8% = 40,000
- Monthly revenue: 40,000 × £3 = £120,000
- Annual revenue: £120,000 × 12 = £1,440,000

## 5. Metrics to track

| Metric | Definition | Planning target (illustrative) |
|---|---|---|
| Average spread | Revenue ÷ volume processed | 0.45 to 0.60% (consumer) |
| Hedging cost ratio | Hedging cost ÷ spread revenue | Below 30% |
| Float yield | Annual float income ÷ average float | 4 to 6% |
| Interchange per cardholder | Net interchange ÷ active cardholders | Set from your first 90 days of data |
| Share of revenue from the largest stream | Largest stream ÷ total revenue | Below 40% (diversification check) |
