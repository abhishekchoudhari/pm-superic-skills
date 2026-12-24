# Domain module: financial services

Use this file only when the product sells or holds money: payments, cards, lending, savings, currency exchange, investments or insurance. The method in the other files applies to these products. This file adds the streams that exist only in financial products, the guardrails they need, and where a regulation check is required.

This file does not state any rule. Every regulation point below is a call-out for the compliance owner.

## Revenue streams and their levers

| Stream | What earns it | Lever | Guardrail (illustrative) |
|---|---|---|---|
| Payment fees on card spend | A share of each card transaction that the card network pays the issuer | More transactions per customer, category rewards funded from the fee | Rewards cost as a share of the fee earned |
| Lending spread | The gap between the yield on loans and the cost of funds, less losses | Pre-approved offers from the customer's own data, repeat borrowing | Balances 90 or more days past due: alert above 3.5%, critical above 5% |
| Savings spread | The gap between the return earned on deposited balances and the return paid | Automated savings, balance growth | Deposit balance per customer, month on month |
| Currency margin | A margin on each exchange, sometimes plus a fee | Rate transparency, loyalty rate for regular users | Blended margin: alert below 1.2%, critical below 0.9% |
| Investment fee | A percentage of assets under management per year | Recurring contributions, which grow the base | Assets under management per customer |
| Insurance commission | A share of premium from a partner insurer | Attach at a moment of need (travel, a new purchase) | Claims ratio, from the partner |

The alert and critical figures are illustrative defaults. Replace them with the team's own baseline before use.

## Interchange-funded rewards

Card rewards are funded from the payment fee the issuer keeps after the network's share. The design rules are the ones in `rewards-and-loyalty.md`, with these facts:

1. The cap is the fee earned on the transaction. A reward above it is a loss on that transaction.
2. Where the network or a rule sets the fee on a category at zero, the reward on that category is zero unless a partner funds it in full.
3. Partner top-ups let the merchant fund part of the reward. The merchant is paying for a sale, so the top-up is a marketing cost, not a fee the issuer earns.

> Regulation check: ask your compliance owner and value-assessment owner whether card fees, the rules on how they are set or shown, and the disclosure of cashback or points on payments apply in each market where the rewards run. This skill does not state the rule.

## Lending offers

Pre-approved offers, instant disbursement and repeat borrowing raise the lending spread. They also raise loss exposure.

Rules:
- Set limits from your own repayment history and the data you are allowed to use. Do not set limits from a published figure.
- Suppress any credit offer for a customer in collections, with a dispute open, or with a recent missed payment.
- Offer savings or budgeting tools, not credit, to a customer whose balance is falling.
- Read lending lift on loss-adjusted margin, not on the volume of loans.

> Regulation check: ask your compliance owner whether credit offers, pre-approvals, rate changes and the way they are shown need any approval, disclosure or affordability check in each market. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the data used to pre-approve a loan, or to target an offer, is permitted for that use in each market. This skill does not state the rule.

## Savings and interest

- Automated savings (a set amount on each salary credit, or a round-up) lifts deposit balances. Test the default: an automatic default or a one-tap opt-in.
- Recommendation: check that interest shown to the customer matches the interest paid, with the finance owner before any campaign.

> Regulation check: ask your compliance owner whether interest and yield on savings must be disclosed in a set form, and whether a campaign that promotes a rate has any rules to meet. This skill does not state the rule.

## Currency and transfers

- Rate transparency: show the rate and the margin before the customer confirms. Some customers leave when they find a hidden margin, so transparency can protect the lever.
- Bypass check: if regular users are moving money through another product, find out why before you cut the margin. A loyalty rate for regular users can hold them.

> Regulation check: ask your compliance owner whether exchange rates, margins and fees must be shown in a set form, and whether any transfer limit or reporting rule applies. This skill does not state the rule.

## Investments

- Recurring contributions (a standing order on each salary credit) raise assets and fees more than one-off purchases do.
- Recommendation: keep a promoted product from reading as personal advice. Whether the team can give any advice is a question for the compliance owner (see the call-out below).

> Regulation check: ask your compliance owner whether promoting an investment product, or offering a standing contribution, needs any approval, risk warning or suitability step in each market. This skill does not state the rule.

## Insurance attach

- Attach at a moment of need (a trip booked, a new purchase), not in a general banner.
- Check the partner's claims ratio before you promote the product. A high claims ratio can make the offer a loss for the customer.

> Regulation check: ask your compliance owner whether selling or promoting insurance, and taking a commission on it, needs a licence or disclosure in each market. This skill does not state the rule.

## Unclaimed balances and breakage

Points or credit that customers never use are a P&L line (see `rewards-and-loyalty.md`). Balances that stay unused for a long time can have their own handling rules.

> Regulation check: ask your compliance owner whether unclaimed balances have any reporting, handling or return rules in each market, and whether breakage should be booked in a particular way. This skill does not state the rule.

## Summary of call-outs in this file

| Topic | Who to ask |
|---|---|
| Card fees and the disclosure of rewards | Compliance owner |
| Credit offers, pre-approvals, rate changes | Compliance owner, and privacy owner for data use |
| Savings interest disclosure | Compliance owner |
| Currency margins and transfer limits | Compliance owner |
| Investment promotion | Compliance owner |
| Insurance attach and commission | Compliance owner |
| Unclaimed balances | Compliance owner |
