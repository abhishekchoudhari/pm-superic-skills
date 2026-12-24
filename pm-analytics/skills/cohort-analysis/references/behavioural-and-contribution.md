# Behavioural cohorts and cohort contribution

Load this file for Part 6, Part 7 and Part 9 of the cohort analysis method. The figures in the example are illustrative.

## Part 6: Cohort segmentation dimensions

The ranges are illustrative. Measure your own cuts before you act on a gap.

| Dimension | Why it matters | What to look for |
|---|---|---|
| Acquisition channel | Different channels bring users with different intent | Gap between organic and paid retention, and each channel's share of the cohort |
| Device / platform | Mobile operating system, mobile vs desktop | Whether one platform loses users earlier, and whether its onboarding differs |
| Feature adoption depth | Users who adopted the core feature vs those who did not | The retention gap, read as a lead on the activation signal, not proof of cause |
| Plan tier | Free vs paid, basic vs premium | Retention by tier, and whether tiers differ in intent to begin with |
| Geography | Regional behaviour differences | Useful for localisation and go-to-market decisions |
| Signup source | Direct, referral, app store search | Retention and value per user by source |

## Part 7: Behavioural Cohorts vs Time Cohorts

These are different analytical tools for different questions.

**Time cohorts**: group users by when they joined. Use to measure:
- Whether product improvements are lifting retention over time
- Seasonal patterns in cohort quality
- Impact of a specific product launch

**Behavioural cohorts**: group users by an action they took. Use to measure:
- Whether a specific feature drives long-term retention
- Whether completing onboarding predicts D30 retention
- The value of a specific user behaviour

**Example of behavioural cohort question:** "Do users who use the search feature in their first session retain 2x better than those who don't?"
- Build two cohorts: used search in session 1 vs did not
- Compare D30 retention
- If the difference is large and consistent across time cohorts, search is a candidate retention lever. Motivated users may search more, so confirm with a test that prompts a random group to search

## Part 9: Cohort Contribution to Current MAU

For any given month, decompose MAU by the cohort vintage that generated it.

**Example table (illustrative):**

| Cohort vintage | Users in MAU | % of MAU |
|---|---|---|
| Last 30 days (new users) | 45,000 | 18% |
| 1-3 months ago | 62,000 | 25% |
| 3-6 months ago | 48,000 | 19% |
| 6-12 months ago | 55,000 | 22% |
| 12+ months ago | 40,000 | 16% |

**What this tells you:**
- Buckets differ in width (1 month, 2 months, 3 months, 6 months, open-ended), so compare users per month of sign-up, not raw shares. Here: 45,000 per month for the newest bucket against 31,000 per month for 1 to 3 months ago.
- If new users dominate MAU, check sign-up volume first: heavy acquisition explains a large new share without weak retention.
- If older cohorts dominate MAU, retention is probably strong and growth depends on existing users' engagement.
- If the 1 to 3 month cohorts hold more users per month than the 3 to 6 month cohorts, early retention may be improving. Check it against each cohort's original size.
