# Domain module: financial services (market entry)

Use this module when the entry is a money product, or when the product moves, holds, lends or exchanges customer money. The main skill's method applies in full. This module adds the points that only matter for money.

> Regulation check: ask your compliance owner which permission, licence or registration each product needs in each market, how long it takes, and whether a partner can hold it for you. This skill does not state the rule.

> Privacy check: ask your privacy owner what customer data the entry collects for identity checks, credit checks or comparisons, and whether that data may move across borders.

## 1. Permission or partner

The entry mode question is the same as in the main skill. Hand it to the `build-buy-partner` skill (Planning plugin), with these points added as inputs.

| Question | Why it matters | Input to build-buy-partner |
|---|---|---|
| Can a licensed partner offer the product in your name? | Partner routes usually reach customers sooner than your own permission | Partner availability score from Step 3 |
| How long does your own permission take? | A long wait can make the wedge the only thing you can launch in the first year | Time to permission, from compliance, not a guess |
| How much control will the partner keep? | A partner with a low risk appetite can freeze your product or cap your volumes | Partner terms on product changes |
| Can you move from partner to your own permission later? | The exit decides how much the early choice locks you in | Migration path and its cost |

Ask compliance what each route requires before you score it. Recommend scoring each route on more than time to launch.

## 2. Trust and safety of customer funds

Trust is the main barrier for money products, so the wedge tests in the main skill need a money-specific reading.

| Test | Money-product reading |
|---|---|
| Low trust | The wedge moves no funds, asks for no account link and needs no sensitive data at first |
| Clear gain | The gain is a number the user can check, such as a fee or rate they pay today |
| Frequency | Users check the number often, not once a year |

Ask compliance what claims you may make about customer funds, protection and safety in each market before you write any landing page or onboarding copy.

## 3. Wedge for money products

A free tool that shows what a customer pays today is a strong wedge for a money product. It needs no account, no funds and no contract. The user compares their current cost with yours in under a minute. The upgrade is the paid product that lowers that cost.

Check two things before you build it.

1. The comparison data. Where does the "current cost" come from? Customer-entered figures are low risk. Figures pulled from a third party need a data permission, so ask the privacy owner first.
2. The claim. Every number shown must be one you can prove. Ask the compliance owner how the comparison may be worded.

Track: comparisons run per week, comparisons that turn into an account, and accounts that move money within 30 days (illustrative target: 25 percent).

## 4. Localisation for money

Localisation costs are higher than for most products. Add these to the Step 9 checklist.

| Item | What to check |
|---|---|
| Payment rails | Which local payment routes do customers already use to move money in and out? Do not assume a route exists. |
| Identity checks | Which identity documents are accepted, and what check the compliance owner requires. Each check adds friction and drop-off. |
| Screening | Which screening checks apply to new customers, and what they add to onboarding time. Ask the compliance owner. |
| Money display | Currency format, exchange rate display and fee display in the local language. |
| Statements and records | Which statement and record formats customers and their advisers expect. |

## 5. Gates for money products

Replace these defaults with your own figures before you use them.

| Measure | Default (illustrative) | Reason |
|---|---|---|
| Funded accounts at 90 days | 10 percent of accounts created | Shows the product holds money, not only that people signed up |
| First money movement within 30 days | 40 percent of funded accounts | Shows the product gets used |
| Loss rate on any credit product | Set by the risk owner | Must come from the market's own data, never from the home market alone |
| Revenue per funded account | Set by finance | Needed to judge payback |

For lending, do not reuse home-market approval thresholds in a new market without a test. Ask the risk owner for a calibration plan with a sample size and a stop rule.

## 6. Exit for a partner-led money product

Every partner route needs a written exit before launch. Ask compliance and legal to confirm each item.

- What happens to customer funds and records if the partner ends the arrangement, and how long the transfer takes.
- Who tells customers, and in what time.
- What the partner may change about the product, and how much notice you get.
- What it costs to move to another partner or to your own permission.

## 7. Domain anti-patterns

| Anti-pattern | Example | Fix |
|---|---|---|
| Copying home-market thresholds | Using the home approval rule or loss rate in a new market | Calibrate with the market's own data and the risk owner |
| Claims written before the check | A safety claim on a landing page before compliance has reviewed it | Compliance reviews every claim before the page goes live |
| Partner chosen on launch speed only | A partner that can launch in weeks but can freeze your product later | Score the exit and the partner's control, not only the launch date |
| Wedge that moves money | A first product that asks for an account link on day one | Start with a no-account wedge, then ask for money movement later |
