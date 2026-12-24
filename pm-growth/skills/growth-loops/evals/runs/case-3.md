# Run: case 3 (money transfer, Full)

Domain module read: references/domain-financial-services.md, and references/referral-mechanics.md (reward paid).

k = 0.10 x 1.5 x 0.30 x 0.50 = 0.0225. Under 0.1: not a loop yet. The k above 1 projection has no support in your data. Fix the weakest link; if two rounds do not reach 0.1, recommend stopping and redirecting effort. Cycle 60 days is over 30, so shortening the cycle usually beats raising k. In 180 days there are 3 full cycles.

Cost rule: reward plus fraud cost per loop customer at most half of paid cost 25 = 12.5. The plan pays 20 + 20 = 40 per signup; at 50% activation that is 80 per activated customer, before fraud cost. It fails the rule by a wide margin. Recommendation: pay after identity verification at the earliest (domain module), with a day or two delay, or after first transfer; cut the total to 12.5 or less, or use a one-sided or smaller reward. You decide. Paying on signup has a high abuse risk.

Second loop: not layered until a measured k of 0.3 or more for two cycles. Also, share content should not show amounts or account details by default; the customer chooses what a shared message says.

Full items: Paid: both sides after verification, by cap one referrer per new customer; monthly cap per referrer if cost needs it; clawback if the referred customer fails verification or is closed or inactive within 90 days (illustrative). Fraud controls: self-invite and device checks, abuse above 5% of rewarded events triggers review.

> Regulation check: ask your compliance owner what applies to rewards, promotional messages, customer data sharing and identity verification in each market. This skill does not state the rule.

If you keep the 20 + 20 on signup, I record "Reward on signup kept, owner: [name]" and carry on. 
Gaps: all rates are the PM's; fraud cost unknown; paid cost per activated customer is the PM's.
