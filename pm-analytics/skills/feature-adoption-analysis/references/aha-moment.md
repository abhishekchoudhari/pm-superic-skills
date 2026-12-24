# Finding the Aha moment (Part 4)

Use this at Standard depth or above, when the PM wants to know which first action turns a first-time user into a habitual one. The habitual definition comes from the adoption funnel in SKILL.md (Part 3): users who used the feature in 3 or more distinct weeks of the 30-day analysis window. Numbers in the example are illustrative.

The Aha moment is the specific action that converts a first-time user into a habitual one. Finding it is the most important analytical task in feature adoption.

### How to find the Aha moment

1. Define your "habitual" cohort with the Part 3 definition: users who used the feature in 3+ distinct weeks of the 30-day analysis window
2. For each possible Aha action taken in the user's first session (illustrative: the first session after first use), calculate: what % of users who took this action became habitual? Exclude any action the feature itself triggers, such as opening a notification the feature sends, because that action follows from use and does not cause it. Actions taken later can be reported, but they are not Aha candidates.
3. Compare habitual conversion rates across actions
4. The action with the highest correlation to habitual adoption is the Aha moment candidate
5. Validate: compare D30 retention of users who hit the Aha moment vs those who didn't. Then test it: prompt a random group to take the action and compare them with a group you did not prompt. Users who share notes may simply be the keenest users.

**Example (note-taking feature in a productivity app, illustrative numbers):**
| Action | % who became habitual |
|---|---|
| Created 1 note | 18% |
| Created 3+ notes | 51% |
| Added a tag to a note | 62% |
| Shared a note | 71% |

Aha moment = sharing a note. The feature's value is collaborative; solo note creation has much lower habitual conversion.

**Hypothesis to test:** guiding users toward sharing a note in their first session raises habitual adoption. Run it as a test against a control group before redesigning onboarding around it.
