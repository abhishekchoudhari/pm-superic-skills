# Financial services module

Use this file when the product moves money, holds balances, or asks users for sensitive checks before a money feature. SKILL.md section 10 points here. Every threshold below is an illustrative default. Replace it with the team's own baseline.

Money and identity risks sit on top of the generic method. Keep the generic steps in SKILL.md. Add the rules below where they apply.

## 1. Milestone by product kind

| Product kind | Typical milestone | Rule |
|---|---|---|
| Account or wallet | First transfer in or out, of any amount the user chooses | The user moved their own money, not only viewed a balance |
| Lending | First amount received, not the approval | An approval is a step. Receipt of funds is the outcome. |
| Business payments | First payment processed for a real customer | Test payments do not count |
| Savings | First deposit into a goal, or the first recurring transfer | A goal set up without money in it is not activation |
| Investing | First completed purchase that the user keeps | A watchlist entry is not activation |
| Insurance | First policy in force with the first premium paid | A quote is not activation |

## 2. Required checks: friction against conversion

Each check costs conversion. Place it at the moment the user needs the gated feature, and make sure the check buys something that feature needs.

| Check | Where to place it | What to measure |
|---|---|---|
| Identity check | Before the first money movement above the lightest limit, not at signup | Completion by method and by provider, fallback rate, drop at the check |
| Account link | At the step where the feature reads the account, with the reason shown on screen | Link completion by provider (bank or institution), and users who leave at the link |
| Card issuing | When the user first needs a card, not at signup | Card ordered to card active, failures split by issuing or processing provider |
| Consent and disclosures | At first use of the feature, in plain words, with a link to the full text | Consent rate, and questions asked at that step |

Rules:
- Offer the fastest method first. Offer a slower fallback only when the fast method fails.
- Track completion for each method and each provider. A method with low completion costs more than it saves, even when it is cheap. A few providers often cause most failures: rank them by users lost (SKILL.md Step 2).
- If a check fails, tell the user the next step in one sentence, and offer a route to support.

## 3. Staged trust ladder

Ask for little first. Unlock the next product after the user has shown use. Staged trust reduces the early ask and gives the team evidence before it extends limits.

| Stage | Example unlock | Condition (illustrative default) |
|---|---|---|
| 1 | Low-limit account | Completed basic checks |
| 2 | Higher limits | Regular use for 30 days, with no disputes |
| 3 | Credit or a larger product | Stage 2 for 90 days, a clean record, and an income signal from the team's own data |

Rules:
- Write each unlock condition as an objective test before launch.
- Show the nudge only to users who have just become eligible.
- Make the unlock a short path, with one confirmation.
- Each stage carries its own checks. Passing stage 1 does not pass stage 3.

## 4. Trust and hesitation drivers

Use these in Step 3 of SKILL.md when the cause is trust or timing.

- Recommend stating who holds the money, and how the user can stop sharing data, in one line before the ask.
- Show fees and costs before the commitment, not after it.
- Do not use alarm language to push a money action.
- Do not nudge a user into a financial commitment they did not ask for. A first-transfer nudge may suggest a small amount, and the user chooses it.

> Regulation check: ask your compliance owner which disclosures apply before the ask, including who holds the money and how data sharing can stop. This skill does not state the rule.

## 5. Money at risk in the first transaction

If the milestone moves money, a wrong first transaction is a cost to the user and a risk to the team. Add these measures to the side effects family in the measures table:

| Measure | Why it matters |
|---|---|
| Failed or reversed first transactions | A wrong first experience often ends the relationship |
| Support contacts about money in the first seven days | Shows confusion or a fault that the funnel does not show |
| Disputes or complaints about an activation nudge | Shows that a nudge reads as pressure |

Name the correction process for a wrong transaction before the first nudge goes out. Its owner is named in the playbook. For the rollout of any change to money flows, hand off to `release-management` (Launch plugin).

> Regulation check: ask your compliance owner which identity, consent and disclosure steps are required before the first money movement in each market where the product is live, and whether the checks and nudges in this playbook need review. This skill does not state the rule.

> Privacy check: ask your privacy owner whether the checks and nudges collect or use personal data in a new way.
