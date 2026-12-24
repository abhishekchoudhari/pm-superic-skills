# Regulatory claims touched by a price or packaging change

Use this file for SKILL.md step 12. The same check runs in `pricing-strategy` (Strategy plugin). It states no rule. It lists what the firm has already said about the product and shows whether the change keeps each statement true.

## 1. Find the statements

Ask the PM for the firm's current fair value assessment, product governance assessment, target market statement, or the equivalent document for this product. If none exists, say so, list it under Gaps, and hand the evidence table in section 3 to whoever will write one.

Read the document and list each statement the change touches. Typical ones (illustrative):

| Statement type | Example wording | Changes that often touch it |
|---|---|---|
| Same price for all | "No differential pricing" | Segment or market prices, personalised trial length or rate, targeted discounts |
| Charges are clear | "Charges are clearly communicated" | New trial, auto-renewal, new fee, a new plan name on the bill |
| Price stability | "No price rises" | Any rise, or a feature moved to a higher tier |
| Value for the target market | "The product gives fair value to its target market" | A new tier, a steering (anchor or decoy) tier, a cut in what a tier includes |
| Bias and steering | "The design does not exploit behavioural bias" | Anchor or decoy tiers, defaults, pre-ticked upgrades |
| Monitoring | "We monitor customers who pay but do not use" | Any change to who pays or what they get |

## 2. Mark each one

| Mark | Use when |
|---|---|
| Still true | The evidence from this output supports the statement after the change |
| No longer true | The change contradicts the statement as written |
| Unknown | The evidence is missing or not yet measured. Name what would settle it |

Read the statements across documents, not one at a time. A trial spec, a deep dive or a proposal can already contradict the assessment before this change.

## 3. Point to the evidence

Use evidence the skill already produced. Do not create new evidence for this table.

| Evidence | Where it comes from |
|---|---|
| Net benefit by segment, and for any steering tier | Step 4 bundle economics |
| Cost to provide and margin | Step 4 net margin per paying user |
| Competitor prices | `pricing-strategy` (Strategy plugin) step 4 band, if the PM has it. Otherwise a gap |
| Trial-to-paid and early churn by tier | Steps 7, 10 and 11 |
| Share paying without using a paid feature | Billing and usage data, if the PM has it. Otherwise a gap |

## 4. Who decides

The owner of the assessment decides whether each statement still holds and what to change: the product, the communication or the assessment. In many firms the product team writes the assessment and compliance reviews it. Ask the PM who owns it and name them in the output.

> Regulation check: ask the owner of your value assessment, and your compliance owner, whether this change needs the assessment to be updated before launch. This skill does not state the rule.
