# Domain module: financial services

Use this module when the product lends, takes payments, holds balances, converts currency or charges fees on invested assets. Read the main skill first. This module adds the financial lines to the method. It does not change the method.

All figures in this module are illustrative. Replace them with your own data, and state the period each one covers.

## 1. What changes for financial products

- Revenue arrives in several streams with different timing and risk. Model each stream as its own line in the contribution build (main skill, step 3).
- Some costs scale with money, not customers: funding cost, credit losses, network fees, fraud losses. Model them as a share of the balance or the volume, and state the base you used.
- Capital tied up is a cost. Show payback with and without funding cost where the product holds a balance for a long time.

## 2. Lending

Net contribution per loan = interest income + origination fee - funding cost - expected credit losses - servicing cost.

| Rule | Why |
|---|---|
| Use loss rates by vintage (the month the loan was made) and by loan age | Losses arrive at different ages, so an average across all loans hides the shape |
| Put funding cost on the same balance as interest income | Otherwise the margin is overstated |
| Count one loan per customer unless repeat borrowing is observed | A second loan that has not happened is a forecast |
| Do not call payback immediate because the fee arrives first | Wait for the loss curve before saying it |
| Do not raise contribution by steering customers into credit they cannot afford | Losses and harm to customers follow; confirm suitability and affordability limits with your risk owner |

Archetype (illustrative): a loan of 10,000 at 18% over 12 months, with an average outstanding balance of 6,000 across the term.

| Line | Value | Working |
|---|---|---|
| Interest income | 1,080 | 6,000 x 18% |
| Origination fee | 200 | 2% of 10,000 |
| Funding cost | (360) | 6,000 x 6% |
| Expected credit losses | (400) | 4% of 10,000 original principal |
| Servicing cost | (50) | Per loan |
| Net contribution | 470 | 1,080 + 200 - 360 - 400 - 50 |

## 3. Payments

Net contribution per transaction = fee revenue - network and scheme fees - processing cost - fraud and dispute losses.

| Rule | Why |
|---|---|
| Use the fraud and dispute rates from your own data, with the period | A generic rate is not your rate |
| State whether revenue is gross or net of the network share | The margin changes by the whole share |
| Model capped fees per transaction, with the cap | A cap changes the margin on large transactions |

Archetype (illustrative): a transaction of 2,000 with a 0.5% fee.

| Line | Value | Working |
|---|---|---|
| Fee revenue | 10.00 | 0.5% of 2,000 |
| Network and scheme fees | (3.00) | 0.15% of 2,000 |
| Processing cost | (1.00) | Per transaction |
| Fraud and dispute losses | (0.80) | 0.04% of 2,000 |
| Net contribution | 5.20 | Margin 52% |

## 4. Balances and deposits

Net contribution per account = yield earned on the balance - interest paid to the customer - cost to hold the account.

Interest paid above the yield earned gives a negative contribution. That can be a deliberate choice (for example, a savings rate used to win the primary account). Record the purpose and its owner, and cap the total exposure.

Archetype (illustrative): a balance of 10,000 earns 4% (400), pays 1.5% (150), and costs 20 to hold. Net contribution 230.

## 5. Currency conversion

Spread income = amount converted x (rate charged to the customer - rate you pay). Show the volume and the spread separately, because a rise in one can hide a fall in the other. Include any cost of hedging the open position.

## 6. Fees on invested assets

Monthly fee revenue = assets under management x annual fee / 12.

Churn in this product follows withdrawals, not account closure. Build LTV on the balance path, not on the count of accounts.

Archetype (illustrative): 100,000 at an annual fee of 0.75% gives 750 a year, which is 62.50 a month.

> Regulation check: ask your compliance owner which fee, interest, credit, reserve and capital rules apply to each product in each market, and whether any of them change the contribution above. This skill does not state the rule.
