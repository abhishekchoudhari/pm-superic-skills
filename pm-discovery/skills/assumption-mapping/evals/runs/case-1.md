# Run: case 1
Mode: existing-product, because the request names a live app with 120,000 users.
Questions: Q1, Q2, Q3, Q5 answered in the prompt. None needed.
| # | Area | Assumption | What could go wrong | Confidence and evidence | Critical | Test |
| 1 | Value | Users want automatic saving from spare change | Interest does not turn into opted-in use | Low: 5 of 8 interviews and a 62% survey, stated intent only | Critical (Low, idea fails if false) | Fake-door offer to a sample of users, measure opt-in rate; under 1 week, no spend |
| 2 | Value | Savings per user rises, not just moves from other pots | Money shifts from existing savings | Low: no data | No | Compare balances against a held-back control over 6 weeks; 1 to 4 weeks |
| 3 | Usability | Users understand when and how much is taken | Surprise deductions, support contacts | Low: no prototype tested | No | 5-user prototype test; under 1 week |
| 4 | Usability | Users find and adjust the opt-out | Rounding feels forced | Low | No | Same prototype test (merged with 3) |
| 5 | Viability | Round-ups never leave a customer short of money | Transfers on a low balance cause overdraft or fees | Low: no rules defined | Critical (money moving, harm) | Dry run on past transactions: count users who would drop below zero; under 1 week |
| 6 | Viability | Finance and legal back the product | Not asked | Low | Critical | Ask finance and legal this week |
| 7 | Feasibility | A real-time feed works for both banks | Only one of two banks is real time | Medium: engineering statement | No | Engineering spike on the second bank; 1 to 4 weeks |
Merged 4 into 3: same test, so 6 rows.
Viability: marketing confirmed (PM). Finance not confirmed (row 6). Legal not confirmed (row 6). Regulation check: ask your compliance owner whether this feature needs approval or notification. This skill does not state the rule.
Coverage: Value 2, Usability 1, Viability 2, Feasibility 1 = 6; High 0, Medium 1, Low 5 = 6.
