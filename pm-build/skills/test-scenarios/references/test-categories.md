# Test scenarios: test categories

Generate cases across all applicable categories. If a category does not apply, state why rather than silently skipping it.

#### 1. Happy path
The feature works as designed for the primary user journey. Cover all distinct entry points and user types; if there are 3 ways to reach this feature, test all 3.

#### 2. Input and boundary checks
For every user input:
- Left blank when required
- Below the minimum allowed value or length
- Above the maximum allowed value or length
- Wrong format (email without @, ID with letters where digits are expected)
- Valid edge case: exactly at the maximum allowed value

Expected result for each: the exact error message shown to the user, or `[SPEC GAP]` if not defined in the PRD or design file.

#### 3. Error recovery
What happens when something goes wrong and the user tries to continue:
- Action fails: can the user retry from where they stopped, or do they lose progress?
- Session expires mid-flow: are they redirected correctly? Is their progress saved?
- User taps the button twice quickly: does it submit twice, or is it handled safely?
- User goes back and comes forward again: does the screen reflect the correct state?
- User fixes a validation error and resubmits: does the error message clear?

#### 4. Partner and integration failures
Every call to an external system can fail. For each integration point in the feature:
- The partner takes too long to respond: what does the user see?
- The partner returns an error: is the message user-friendly, or does it expose technical details?
- The partner is completely unavailable: is there a fallback, or is the feature blocked entirely?

This is a PM check because the answer determines whether a partner outage creates a user-visible incident.

#### 5. State and flow sequencing
Users do not always follow the intended path:
- User navigates back mid-flow: does the previous screen show the right state?
- User opens the same flow in two tabs or sessions: what happens?
- User leaves and returns after 30 minutes: where does the flow resume?
- User tries to do step 2 before step 1 is complete: are they blocked with a clear message?
- User submits the same action twice (same payment, same form): is the duplicate caught?

#### 6. Financial and data accuracy
Apply to any feature involving money, amounts, fees, limits, or records:
- The amount shown to the user matches what is charged or credited
- Fees, taxes, and charges are calculated correctly at the boundaries (just under the limit, at the limit, just over)
- A refund or reversal restores exactly the right amount
- Limits are enforced at the time of the action, not just at setup
- What the user sees in the app matches what is recorded in the backend: check for discrepancies, not just success

#### 7. Access and permissions
- A user who is not logged in cannot access protected screens
- A user without the required status (verification incomplete, account restricted) is declined with a clear reason and a next step
- A user cannot view or act on another user's data
- A logged-out session cannot be reused

#### 8. Cross-platform checks (apply if the feature has a UI)
- The feature works on both primary platforms (for example web and mobile)
- Key interactions work on smaller screen sizes
- The feature does not break in dark mode if the product supports it
