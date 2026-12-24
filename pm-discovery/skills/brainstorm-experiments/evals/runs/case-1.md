# Run: case 1
Mode: existing-product (live app, named feature, current users). Questions: Q1 answered, Q5 answered (5% of traffic yes). Defaults: assumptions given.
| # | Assumption | Experiment | Metric | Threshold (illustrative) |
| 1 | Buyers will set up a recurring basket | Fake door "repeat this basket weekly" on 5% of traffic, held-out 5% control | Set-up taps per 100 order-complete screens | 4 or more per 100 (break-even adoption, illustrative) |
| 2 | They keep it after the first automatic delivery | Wizard of Oz: ops place the weekly order by hand for 200 volunteers, no control possible so compare with the 31% baseline | Share with a second delivery within 14 days | 50% or more vs 31% baseline (illustrative) |
| 3 | Prices hold a week | Spike on margin over the last 8 weeks of basket data | Margin per basket after a 7-day hold | At least 0 (break-even), illustrative |
Actions set before: pass at or above threshold: build; narrow miss (within 1 point/10% of threshold): extend 2 weeks; clear miss: drop or redesign.
Window: row 2 read only after 14 days from the last volunteer's first delivery.
Mitigation: 5% cap, stop switch needs no deployment, owner of the app stops it. The fake door says "coming soon" so users are not misled.
Regulation check: ask your compliance owner whether a production test that uses personal data needs approval or notice. This skill does not state the rule.
Principles: all metrics behaviour. PM decides which to run.
