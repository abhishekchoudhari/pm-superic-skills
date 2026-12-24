# Expected coverage: Growth / engagement / retention

Load after Q5 is answered. Use this list as the starting point and extend it with your reasoning for this feature (SKILL.md, Mode A, Step 2).


**Targeting**
- [ ] Segment definition is behavioural, not demographic
- [ ] Entry criteria into the cohort are specific and testable
- [ ] Exit criteria (when does a user leave this segment) are defined
- [ ] Overlap with other active campaigns or nudges is addressed
- [ ] Every user-state combination used for targeting has an outcome and a fallback (no state left without a message or a deliberate suppression)
- [ ] Partner or contract display limits on offers or cross-sell (placement, frequency, eligible users) are named

**Message and channel**
- [ ] Channel selection rationale is stated
- [ ] Frequency caps are defined (per user, per campaign, per day)
- [ ] Opt-out handling: what happens to a user who opts out

**Failure and edge states**
- [ ] User takes the desired action before receiving the nudge: suppression logic defined
- [ ] User is in a restricted state (no app access, account frozen): nudge behaviour defined
- [ ] Message delivery fails: retry logic, fallback channel

**Measurement**
- [ ] Attribution model is defined (last touch, first touch, assisted)
- [ ] Holdout group or control group is specified
- [ ] Measurement window is defined per metric
