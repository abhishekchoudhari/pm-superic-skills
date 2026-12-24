# Price localisation: one product, several markets

Use this file when you sell in more than one market. SKILL.md step 5 points here. Tier structure for each market is in `tier-design` (Strategy plugin).

Every number is a starting default (illustrative). Replace it with your own.

## 1. The rule that matters most

Never set a local price by converting the base price at the exchange rate. The exchange rate does not measure what the price feels like to a local buyer.

## 2. Build the first local price

| Step | Rule |
|---|---|
| 1. Base price | The price in your home market. Express it also as hours of median local work (base price / median hourly earnings) |
| 2. Price level ratio | Local price level index / base price level index. Use a public cost-of-living or price-level index from a public statistics source |
| 3. Parity price | Base price x ratio. Example: 8.00 x 0.45 = 3.60 |
| 4. Local competitor band | 3 to 5 local alternatives. Record low, mid (average) and high |
| 5. Willingness to pay | The acceptable range from a price survey (see below) |
| 6. Final price | Apply the table below |

| What you see | Final price rule |
|---|---|
| Parity price is inside both the competitor band and the willingness range | Use the parity price, rounded to a local price point |
| Parity price is more than 30% above the high end of the competitor band (illustrative) | Move toward the high end of the band. Keep the higher price only with a named reason, such as a better bundle |
| Parity price is below the low end of the willingness range | Raise toward the low end. A very low price can signal weak quality |
| The band and the willingness range do not overlap | Believe your own measured willingness over competitor list prices. Test both ends |

## 3. Measure willingness to pay per market

- Survey: 50 to 100 respondents per market (illustrative) with the four price questions (too cheap, a bargain, getting expensive, too expensive). With fewer than 50, treat the result as directional.
- Interviews: 10 to 20 per market (illustrative), open question: "What would you expect to pay for this, and is that worth it?"
- Live test: once a market has 10,000 or more users (illustrative), test prices on real visitors.

## 4. Match the bundle to the market

- Do not charge the same price for different bundles. If a feature is not offered in a market, lower the price or add a local benefit of similar value.
- Build a feature by market table. Mark each feature available, not available, or unknown.
- Unknown means off. Ask the owner to confirm.

> Regulation check: ask your compliance owner and value-assessment owner which features may be offered in each market, and whether prices or fees must be shown or approved in a particular way. This skill does not state the rule.

## 5. Billing period and payment method

| Market signal | Rule |
|---|---|
| Saved card payments are common and trust is established | Offer monthly and annual. Annual at 20% to 25% off (illustrative) |
| New market, trust still building | Monthly only at launch |
| Month-3 retention reaches 50% or more (illustrative) | Introduce annual |
| A local payment method is used by more than half of your users there (illustrative) | Support it at launch. Do not make a card the only option |

## 6. Raise prices in steps

| Suggested conditions to raise (illustrative; the owner decides and records the choice) | Guardrail |
|---|---|
| Month-3 retention at or above your target | Each step at most 25% (illustrative) |
| User base has grown past your scale marker | At most one step every 12 months (illustrative) |
| Competitors are not undercutting | Watch monthly churn. If it rises by more than 1 point after a step, pause or revert |

## 7. Compare price points with revenue per visitor

Value per visitor = conversion x price x 3-month retention. Compare prices that ran at the same time on similar visitors, and read retention only after the last visitor counted has completed 3 months. Pick the price with the highest value. Example (illustrative):

| Price | Conversion | 3-month retention | Value per visitor |
|---|---|---|---|
| 100 | 8.0% | 60% | 0.08 x 100 x 0.60 = 4.80 |
| 150 | 6.0% | 68% | 0.06 x 150 x 0.68 = 6.12 |
| 200 | 4.5% | 75% | 0.045 x 200 x 0.75 = 6.75 |

Here 200 wins. If two prices are within 5% of each other (illustrative), choose the lower, because it grows the base.

## 8. Show the right price on the page

- Detect the market and show the local currency, bundle and value points. Let the user change the country.
- Do not show a table of all markets.

## 9. Exchange rate drift

- Review local prices at most twice a year (illustrative).
- Act when the rate has moved more than 15% over 6 months (illustrative). Move the local price toward the parity price, not by the full change.
- Keep rounded price points. Do not change prices weekly.
