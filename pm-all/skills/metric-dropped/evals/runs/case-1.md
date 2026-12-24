# Run: case 1 (first pass, current SKILL.md)

Questions: every item is answered (metric, size, dates, active definition and 30 day dormancy; pasted table; baseline defaults to the earlier month; funnel steps and events; activated and retained events; splits; release 5.4 and cancel reasons; owner). No batch needed. Run style: Straight through (PM said so).

Step 1 growth-accounting (Analytics), Standard. Three periods supplied, Standard wants four: Aug components are missing, so the table has Sep, Oct, Nov and the Aug row is listed as a gap (only Aug active, 52,000, is implied by Sep retained plus churned).
| Month | Active | New | Resurrected | Retained | Churned | Retained share of prior | Quick ratio |
| Sep | 53,000 | 7,900 | 2,000 | 43,100 | 8,900 | 82.9% | 1.11 |
| Oct | 54,000 | 8,100 | 2,100 | 43,800 | 9,200 | 82.6% | 1.11 |
| Nov | 49,300 | 8,600 | 2,200 | 38,500 | 15,500 | 71.3% | 0.70 |
Diagnosis: net change -4,700 = (8,600 + 2,200) - 15,500. New and resurrected rose slightly; churn rose 6,300. Retention moved. Hands on: churned and retained users.
Does not state whether -8.7% is larger than normal swing: only two earlier monthly changes exist (+1.9%, +1.9%).

Step 2 funnel-analysis (Analytics), Quick. SKILL.md says "Takes: the part that moved and the funnel steps". Two funnels given; retention moved, so the returning loop (not signup). 
| Step | Oct to Nov | Prior month | Loss now | Loss prior |
| Opened | 46,800 of 54,000 | 47,700 of 53,000 | 13.3% | 10.0% |
| Started a lesson | 41,900 | 44,500 | 10.5% | 6.7% |
| Completed a lesson | 38,500 | 43,800 | 8.1% | 1.6% |
Highest relative and absolute worsening: complete step, 700 lost to 3,400 lost (+2,700). Fix list: check lesson completion errors after 5.4; then start step.

Step 3 cohort-analysis (Analytics), Standard. Takes the complete step, activation (first lesson completed), retention (lesson next month), splits.
Retained November: version 5.4 65.5% (20,300 of 31,000) versus older 79.1% (18,200 of 23,000); free 66.2% (22,500 of 34,000, was 80.0%) paid 80.0% (16,000 of 20,000, was 87.0%). Prior month overall 82.6%. Channel and signup month splits were not pulled: listed as gaps, no figures invented. Hands on: 5.4 users and free users differ from baseline.

Step 4 retention-diagnostics (Analytics), Standard diagnosis. Churn split: only paid churners have a reason: crashes or lessons will not finish 1,720 of 4,000 (43%), not using 1,000 (25%), too expensive 800 (20%), other 480 (12%). Free churn has no reason recorded: gap.
Hypotheses ranked on evidence, reach, cost: 1. Release 5.4 breaks lesson completion (evidence: complete step loss 8.1%, 5.4 users 13.6 points below older, 43% of paid reasons; reach 31,000 users; cost: a fix and a hotfix release). 2. Free users lost value (66.2% retained; reach 34,000; less direct evidence). 3. Price (20% of paid reasons; reach small). Test plan for the top one: roll back or hotfix for a share of 5.4 users and compare completion.
PM decides: pauses here despite Straight through. PM chooses cause 1, owner role: head of growth with the engineering lead, date recorded.

Step 5 recommendation: engineering lead ships a completion fix to a held-back half of 5.4 users; measure lesson complete step loss back toward 1.6% and November retained share toward 82%.

Pack: summary paragraph, five sections, decisions (cause, owner role, date), gaps (Aug components, channel and signup month splits, free churn reasons).
