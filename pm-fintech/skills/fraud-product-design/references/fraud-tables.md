# Fraud product design tables

Illustrative tables for fraud product design: fraud types and responses, score factors, step-up methods, user controls and product measures. Every point value, threshold and target is illustrative. The risk lead sets them from the team's own loss log. Sum the score factors first, then cap the total at 100. At maximum the factors sum to 120, so the cap applies after the sum, not to each factor.

## Fraud types and product responses

| Fraud type | How it usually happens | Product responses to consider | Friction |
|---|---|---|---|
| Card not present | Stolen card details are used online | Single-use or merchant-bound virtual card, a spend cap per virtual card, an approval for a high-risk online payment | Low to medium |
| Account takeover | An attacker gets into the account through phishing, reused passwords or a swapped phone number | A new-device check with an approval prompt, a log-in notice, a biometric check for high-value changes | Medium |
| Customer-authorised scam | The customer is persuaded to pay the attacker | A confirmation screen showing the recipient's name and whether it matches, a first-payment delay to a new recipient, a warning that names the scam pattern, a call from a person on a large first payment | Medium to high on new payees |
| Identity fraud | An account is opened with someone else's identity | Document and selfie match with a liveness check, a video identity check for high-value accounts | High, at onboarding only |

## Score factors (illustrative points)

| # | Factor | Points when observed (illustrative) | Points when normal |
|---|---|---|---|
| 1 | Amount relative to the customer's usual amount: 10 times usual or more | 20 | 0 |
| 2 | Merchant or recipient category | 10 for a high-risk category | 0 |
| 3 | Location compared with the customer's usual location: unusual | 10 | 0 |
| 4 | Time of day compared with the customer's usual pattern: unusual | 5 | 0 |
| 5a | Device: a new device | 17 | 0 |
| 5b | Network: an anonymising network | 15 | 0 |
| 6 | Velocity: transactions in the last hour above usual | 8 | 0 |
| 7 | Account age: under 90 days | 10 | 0 |
| 8 | Recipient risk: a new recipient, compared with a stored favourite | 25 | 0 |

## Score tiers (illustrative thresholds)

| Score | Tier | Decision |
|---|---|---|
| 0 to 20 | Low | Process normally. No friction. |
| 21 to 50 | Medium | Process. Log for model learning. Do not decline. |
| 51 to 75 | High | Step-up check. Process if the customer approves. |
| 76 to 90 | Very high | Decline. Tell the customer why. Offer a review path. |
| 91 and above | Extreme | Decline. Restrict the account pending an identity check. Notify the customer. |

## Step-up methods

| Method | When to use (illustrative) | Customer friction (illustrative) | Notes |
|---|---|---|---|
| One-time code by text message | High risk, where no app is installed | About 30 seconds | Weakest. Phone interception and number swaps apply. |
| Approval in the app on a registered device | High risk. The default step-up. | About 5 seconds | Needs the device to be registered. |
| Biometric on the registered device | High risk, for a high-value payment to a new recipient (illustrative: above 5,000 units) | About 5 to 10 seconds | Strongest. Needs a fallback for failed scans. |

## User controls

| Control | Where it sits | Customer friction | Measure |
|---|---|---|---|
| Freeze and unfreeze the card | One tap on the main card screen | None | Freeze rate. Share unfrozen within 24 hours. |
| Spending limits (daily, monthly, by channel) | Card screen and settings | None once set | Share of customers with a custom limit |
| Category restrictions (for example gambling or crypto) | Settings | None once set | Share restricting at least one category |
| Single-use or merchant-bound virtual cards | Card screen | None | Share creating one. Loss per virtual card against the physical card. |
| Trusted and declined merchant list | Transaction screen | One time | Share using the list |

## Product measures

| Measure | Definition | Baseline | Illustrative target |
|---|---|---|---|
| Fraud loss rate | Fraud loss divided by total payment volume | Record before launch | Set by the owner from the baseline |
| Legitimate transactions stopped | Legitimate transactions stopped divided by all transactions | Record before launch | Below 1% |
| Card dispute rate | Card disputes divided by transaction count | Record before launch | Below 0.3% |
| Control adoption | Share of customers with at least one custom control | Zero at launch | At least 20% |
| Virtual card adoption | Share of customers who create one | Zero at launch | At least 15%, if offered |
| Dispute resolution time | Median, and share within 24 hours | Record before launch | 70% within 24 hours |

## Alert-to-report rate diagnostics

- Below the range, alerts are too broad (mostly legitimate). Diagnostic: count the alerts answered "yes, that was me" by trigger, and narrow the trigger that fires most often on legitimate transactions.
- Above the range, check for missed fraud outside the alert triggers. Diagnostic: take last month's disputes and step-up cases that no alert covered, and count the confirmed fraud among them.

## Review queue

Review queue (for the Very high tier, and for disputes that need a person):
- A person reviews each case in the queue, and the customer hears the outcome. Illustrative target: a decision within one working day.
- Watch the queue size each week. A queue that grows means the tier edges or the rules need a look, so bring this to the risk lead.
- Record the share of queue cases confirmed as fraud. A low share means the Very high tier is catching too many legitimate customers.

## Dispute measures

Used in Step 6.

Measures:
- Median and 70th-percentile resolution time (illustrative target: 70% within 24 hours).
- Refund rate on reported fraud (illustrative reference range: 85 to 95%, from your own history). Treat it as a check, not a goal. A low rate can mean valid claims are being turned down, so review a sample of declined claims.
- Refund abuse rate: refunds later found to be false claims. Keep it low, and treat some as a cost of a fast process.
- Likelihood-to-recommend score after the dispute.

## Roadmap order

Used in Step 8.

Recommended order (the PM sets the dates):
1. Scoring and alerts, after a baseline loss figure is set.
2. User controls: freeze, limits, category restrictions.
3. Virtual cards, and model retraining once there are enough confirmed reports.
4. Step-up in the High tier, with the biometric for high-value new-recipient payments.
5. Identity and account takeover extras, such as device and behaviour monitoring.
